import nodemailer from "nodemailer";
import { site } from "@/lib/site";

const esc = (v: string) =>
  v.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

/** Entfernt Zeilenumbrüche und Steuerzeichen (Header-Injection). */
const oneLine = (v: string, max = 200) => v.replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, " ").trim().slice(0, max);

export type ConfirmationKind = "kontakt" | "demo";

export type ConfirmationInput = {
  kind: ConfirmationKind;
  name: string;
  email: string;
  /** Eigene Angaben der Person (Bezeichnung, Wert). */
  rows: [string, string | undefined][];
  /** Terminwünsche (nur Demo). */
  slots?: string[];
};

const BRAND = "#0b6b70";
const INK = "#0f1a1c";
const BODY = "#4a5759";

/**
 * Sendet die automatische Eingangsbestätigung an die anfragende Person.
 * Wirft nie: Fehler werden ohne personenbezogene Daten geloggt.
 */
export async function sendConfirmation(input: ConfirmationInput): Promise<void> {
  try {
    const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, LEAD_TO, LEAD_FROM } = process.env;
    if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return;
    const to = oneLine(input.email);
    if (!/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(to)) return;

    const name = oneLine(input.name, 120);
    const rows = input.rows
      .map(([k, v]) => [oneLine(k, 60), (v ?? "").replace(/\r\n?/g, "\n").trim().slice(0, 1500)] as const)
      .filter(([, v]) => v);
    const slots = (input.slots ?? []).map((s) => oneLine(s, 80)).filter(Boolean);

    const privacy = `${site.url}/datenschutz`;
    const lead =
      input.kind === "demo"
        ? "vielen Dank für Ihre Demo-Anfrage. Ihre Angaben sind bei uns eingegangen."
        : "vielen Dank für Ihre Nachricht an flatplan.de. Ihre Anfrage ist bei uns eingegangen.";
    const next =
      input.kind === "demo"
        ? "Ihr Terminwunsch ist eingegangen. Wir bestätigen den Termin persönlich bei Ihnen. Bis dahin ist noch nichts verbindlich vereinbart."
        : "Wir lesen Ihre Anfrage und melden uns bei Ihnen.";
    const auto = "Diese E-Mail wurde automatisch versendet. Sie müssen nichts bestätigen.";
    const c = site.company;
    const footer = `${c.legalName}, ${c.street}, ${c.zip} ${c.city}`;

    const text = [
      `Guten Tag ${name},`,
      "",
      lead,
      "",
      "Ihre Angaben:",
      ...rows.map(([k, v]) => `${k}: ${v}`),
      ...(slots.length ? ["Terminwünsche:", ...slots.map((s) => `- ${s}`)] : []),
      "",
      next,
      "",
      "Freundliche Grüße",
      "Ihr flatplan.de-Team",
      "",
      auto,
      `Datenschutzerklärung: ${privacy}`,
      footer,
    ].join("\n");

    const td = `style="padding:8px 12px;border-bottom:1px solid #e2e8e7;font-size:14px;line-height:1.5;vertical-align:top;color:${BODY}"`;
    const rowsHtml = rows
      .map(
        ([k, v]) =>
          `<tr><td ${td.replace("color:" + BODY, "color:" + INK + ";font-weight:600;width:34%")}>${esc(k)}</td><td ${td}>${esc(v).replaceAll("\n", "<br>")}</td></tr>`
      )
      .join("");
    const slotsHtml = slots.length
      ? `<tr><td ${td.replace("color:" + BODY, "color:" + INK + ";font-weight:600;width:34%")}>Terminwünsche</td><td ${td}>${slots.map(esc).join("<br>")}</td></tr>`
      : "";

    const html = `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Eingangsbestätigung</title></head>
<body style="margin:0;background:#f4f6f5;font-family:Manrope,Helvetica,Arial,sans-serif;color:${BODY}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f6f5"><tr><td align="center" style="padding:20px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:14px;overflow:hidden">
<tr><td style="background:${BRAND};padding:20px 28px;font-family:Inter,Helvetica,Arial,sans-serif;font-size:22px;font-weight:700;color:#ffffff;letter-spacing:-0.01em">flatplan.de</td></tr>
<tr><td style="padding:28px">
<p style="margin:0 0 14px;font-size:16px;line-height:1.6;color:${INK}">Guten Tag ${esc(name)},</p>
<p style="margin:0 0 18px;font-size:15px;line-height:1.6">${esc(lead)}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e2e8e7;border-radius:10px;margin:0 0 18px">${rowsHtml}${slotsHtml}</table>
<p style="margin:0 0 18px;font-size:15px;line-height:1.6;color:${INK}">${esc(next)}</p>
<p style="margin:0;font-size:15px;line-height:1.6">Freundliche Grüße<br>Ihr flatplan.de-Team</p>
</td></tr>
<tr><td style="background:#e9f2f1;padding:18px 28px;font-size:12px;line-height:1.6;color:${BODY}">${esc(auto)}<br><a href="${privacy}" style="color:${BRAND}">Datenschutzerklärung</a><br>${esc(footer)}</td></tr>
</table></td></tr></table></body></html>`;

    const port = Number(SMTP_PORT ?? 587);
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
    await transporter.sendMail({
      from: LEAD_FROM ?? SMTP_USER,
      to,
      replyTo: LEAD_TO ? oneLine(LEAD_TO) : undefined,
      subject: input.kind === "demo" ? "Ihre Demo-Anfrage bei flatplan.de ist eingegangen" : "Ihre Anfrage bei flatplan.de ist eingegangen",
      text,
      html,
      headers: { "Auto-Submitted": "auto-replied" },
    });
  } catch (err) {
    console.error("Bestätigungsmail fehlgeschlagen.", err instanceof Error ? err.name : "Fehler");
  }
}
