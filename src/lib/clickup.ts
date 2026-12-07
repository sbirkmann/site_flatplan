// ClickUp-Anbindung: legt zu jeder Formularanfrage eine Aufgabe in der Liste "Anfragen" an.
// Fehler duerfen den Mailversand nie beeinflussen; es wird nichts Personenbezogenes geloggt.

export type InquiryInput = {
  brand: string;
  domain: string;
  formName: string;
  pageUrl?: string;
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  subject?: string;
  message?: string;
  titleOverride?: string;
  fields?: Record<string, unknown>;
};

function normalizePhone(raw?: string): string | null {
  if (!raw) return null;
  let p = raw.trim().replace(/[\s()/.-]/g, "");
  if (p.startsWith("00")) p = "+" + p.slice(2);
  else if (p.startsWith("0")) p = "+49" + p.slice(1);
  return /^\+[1-9]\d{7,14}$/.test(p) ? p : null;
}

export async function createInquiryTask(input: InquiryInput): Promise<void> {
  const token = process.env.CLICKUP_TOKEN;
  if (!token) return;
  try {
    const listId = process.env.CLICKUP_INQUIRY_LIST_ID || "1500530000083141";
    const phone = normalizePhone(input.phone);
    const lines: string[] = [];
    if (input.message?.trim()) lines.push("## Nachricht", "", input.message.trim(), "");
    lines.push("## Formularfelder", "");
    const all: Record<string, unknown> = {
      Name: input.name,
      Firma: input.company,
      "E-Mail": input.email,
      Telefon: input.phone,
      ...(input.fields ?? {}),
    };
    for (const [k, v] of Object.entries(all)) {
      if (v === undefined || v === null || String(v).trim() === "") continue;
      lines.push(`- **${k}:** ${String(v).trim()}`);
    }
    lines.push(
      "",
      "## Quelle",
      "",
      `- **Marke:** ${input.brand}`,
      `- **Domain:** ${input.domain}`,
      `- **Seite:** ${input.pageUrl || "unbekannt"}`,
      `- **Formular:** ${input.formName}`,
      `- **Zeitpunkt:** ${new Date().toISOString()}`
    );

    const customFields: { id: string; value: unknown }[] = [
      { id: "d37285c5-4f79-4cef-b345-ae192aa7fd7a", value: "14ee7e14-6ab0-4bf2-abe9-42341e2edd61" },
      { id: "11aa2029-40a2-42b0-ab92-4ccecd1cafa4", value: "3378f1d7-2915-46aa-ad8b-1348d9e87bc7" },
    ];
    if (input.email?.trim()) customFields.push({ id: "e534b979-06e1-481d-aed9-fd89f54b0e2e", value: input.email.trim() });
    if (phone) customFields.push({ id: "66bb7b79-df01-458a-a7ad-08846e723fb2", value: phone });
    if (input.company?.trim()) customFields.push({ id: "2f7512d8-6c6c-4a6d-afa9-3a541d5c68f4", value: input.company.trim() });

    const title = (input.titleOverride?.trim() || input.name?.trim() || input.subject?.trim() || "Neue Anfrage").slice(0, 200);
    const res = await fetch(`https://api.clickup.com/api/v2/list/${listId}/task`, {
      method: "POST",
      headers: { Authorization: token, "Content-Type": "application/json" },
      body: JSON.stringify({
        name: `[${input.brand}] ${title}`,
        markdown_description: lines.join("\n"),
        assignees: [105728690],
        status: "new request",
        // Standard-Aufgabentyp: benutzerdefinierter Typ der Liste hat das Plan-Limit erreicht (ITEM_246)
        custom_item_id: 0,
        tags: [input.brand.toLowerCase()],
        custom_fields: customFields,
      }),
      signal: AbortSignal.timeout(5000),
    });
    let taskId: string | undefined;
    if (!res.ok) console.error(`ClickUp: Aufgabe nicht angelegt (HTTP ${res.status}).`);
    else taskId = ((await res.json().catch(() => null)) as { id?: string } | null)?.id;
    await sendToCrm(input, taskId);
  } catch (err) {
    console.error("ClickUp: Anlegen fehlgeschlagen.", err instanceof Error ? err.name : "Fehler");
    await sendToCrm(input);
  }
}

// Lead-CRM (fotoestate-mini-crm): zusaetzlich nach Mail und ClickUp, nie blockierend, Fehler nur loggen.
async function sendToCrm(input: InquiryInput, taskId?: string): Promise<void> {
  const key = process.env.CRM_INGEST_KEY;
  const base = process.env.CRM_INGEST_URL;
  if (!key || !base) return;
  try {
    const email = input.email?.trim();
    const validEmail = email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : undefined;
    const phone = input.phone?.trim() || undefined;
    if (!validEmail && !phone) return;
    const pageUrl = input.pageUrl && /^https?:\/\//.test(input.pageUrl) ? input.pageUrl : undefined;
    const res = await fetch(`${base.replace(/\/$/, "")}/api/v1/ingest/lead`, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        brand: input.brand.toLowerCase(),
        externalId: taskId || crypto.randomUUID(),
        name: input.name?.trim() || undefined,
        email: validEmail,
        phone,
        organization: input.company?.trim() || undefined,
        message: input.message?.trim() || input.subject?.trim() || undefined,
        pageUrl,
        form: input.formName,
        source: "website-formular",
        receivedAt: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) console.error(`CRM: Anfrage nicht uebergeben (HTTP ${res.status}).`);
  } catch (err) {
    console.error("CRM: Uebergabe fehlgeschlagen.", err instanceof Error ? err.name : "Fehler");
  }
}
