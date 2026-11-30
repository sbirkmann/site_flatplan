import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { StageHero } from "@/components/site/StageHero";
import { ButtonLink, IconCard, PanelHead, Section } from "@/components/site/blocks";
import { CtaSection } from "@/components/site/CtaSection";
import { IconCalendar, IconChart, IconExpose, IconLeads, IconLayers, IconShield } from "@/components/icons";

export const metadata: Metadata = pageMetadata({
  title: "Wohnungsfinder im Neubauvertrieb: die Vorteile",
  description:
    "Was sich im Vertriebsalltag ändert: Live-Status statt veralteter PDF, Besichtigung ab dem Rendering, Anfragen mit Wohnungsnummer, Suchagent und Auswertung ohne Cookie-Banner.",
  path: "/vorteile",
});

const t = trail([{ name: "Vertriebsteams", path: "/vorteile" }]);

const compare = [
  { before: "Die PDF-Preisliste geht per Mail raus und ist nach der nächsten Reservierung veraltet.", after: "Fassade, Exposé und QR-Seite zeigen immer den aktuellen Status." },
  { before: "Besichtigt wird, wenn der Rohbau steht.", after: "Fassade, Grundriss und 360°-Rundgang rund um die Uhr im Browser." },
  { before: "Anfragen lauten „Interesse am Projekt“.", after: "Jede Anfrage nennt Wohnung und Merkliste." },
  { before: "Wiedervorlagen in Excel, wenn eine Wohnung frei wird.", after: "Suchagent und Preis-Alarm benachrichtigen automatisch." },
];

const benefits = [
  { icon: <IconLayers size={20} />, title: "Online ab dem Rendering", text: "Keine Musterwohnung nötig. Der Verkauf startet mit dem Plan." },
  { icon: <IconExpose size={20} />, title: "Saubere Kontakte", text: "Exposé nach Double-Opt-in, Pflichtfelder nach Ihrer Vorgabe." },
  { icon: <IconLeads size={20} />, title: "Weniger Rückfragen", text: "Status, Preis und Grundriss beantworten die häufigsten Fragen selbst." },
  { icon: <IconCalendar size={20} />, title: "Termine mit Bezug", text: "Besichtigungen direkt aus der Wohnungsansicht gebucht." },
  { icon: <IconChart size={20} />, title: "Zahlen für die Leitung", text: "Aufrufe, Kanäle und Anfragen als Wochenbericht." },
  { icon: <IconShield size={20} />, title: "Ohne Cookie-Banner", text: "Messung ohne Cookie und ohne IP-Speicherung. Nichts verdeckt die Fassade." },
];

export default function VorteilePage() {
  return (
    <main>
      <JsonLd data={t.schema} />
      <StageHero
        id="vorteile-title"
        crumbs={t.visible}
        eyebrow="Für Vertriebsteams"
        title="Live-Daten statt PDF im Postfach."
        lead={
          <p>
            Heute geht die Preisliste per Mail raus und ist eine Woche später veraltet. Mit dem Wohnungsfinder steht der aktuelle Stand auf der Projektseite, und Anfragen,
            Status und Zahlen liegen im Dashboard.
          </p>
        }
        actions={<ButtonLink href="/kontakt">Demo anfragen</ButtonLink>}
        scene="/images/verkaufsgespraech-tablet.webp"
        sceneAlt="Vertriebsgespräch am Tablet mit der Fassade eines Neubaus"
        scenePosition="60% center"
      />

      <Section labelledBy="vergleich-title">
        <PanelHead id="vergleich-title" eyebrow="Vorher und nachher" title="Was der Finder im Alltag ersetzt." />
        <div className="panel-body grid grid-2">
          {compare.map((c) => (
            <article key={c.before} className="card reveal" style={{ padding: "1.5rem" }}>
              <p className="small text-body">
                <strong style={{ color: "var(--verkauft)" }}>Heute:</strong> {c.before}
              </p>
              <p style={{ marginTop: "0.9rem", paddingTop: "0.9rem", borderTop: "1px solid var(--line)", fontWeight: 600 }}>
                <span className="text-brand">Mit Finder:</span> {c.after}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="page" labelledBy="nutzen-title">
        <PanelHead id="nutzen-title" eyebrow="Im Vertrieb" title="Mehr Zeit für Gespräche, die zu einem Kauf führen." />
        <div className="panel-body grid grid-3">
          {benefits.map((b) => (
            <IconCard key={b.title} {...b} />
          ))}
        </div>
      </Section>

      <CtaSection />
    </main>
  );
}
