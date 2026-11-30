import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { faqSchema, type FaqItem } from "@/lib/faq";
import { ButtonLink, CheckList, PageHead, Section, FactRow } from "@/components/site/blocks";
import { Faq } from "@/components/site/Faq";
import { CtaSection } from "@/components/site/CtaSection";

export const metadata: Metadata = pageMetadata({
  title: "Preise für den Wohnungsfinder",
  description:
    "Wohnungsfinder-Preise: einmaliges Setup für Modell, Renderings und Grundrisse, danach monatliche Lizenz nach Zahl der Wohneinheiten. Tarife für Haus, Quartier und Maklermandate. Konkretes Angebot nach der Demo.",
  path: "/preise",
});

const t = trail([{ name: "Preise", path: "/preise" }]);

const faqs: FaqItem[] = [
  {
    q: "Woraus setzen sich die Kosten zusammen?",
    a: "Aus zwei Teilen: dem einmaligen Setup mit 3D-Modell, Renderings und Grundrissen, von uns erstellt oder aus Ihrem Material aufbereitet, und einer monatlichen Lizenz für Hosting, Betrieb und Updates. Die Lizenz richtet sich nach Wohneinheiten, Häusern und Ansichten, nicht nach Besucherzahl.",
  },
  {
    q: "Was kostet ein Update extra?",
    a: "Software, Sicherheit und Betrieb sind in der Lizenz enthalten. Gesondert berechnet wird nur, was neu gezeichnet werden muss, etwa ein neues Rendering-Set nach einer Umplanung.",
  },
  {
    q: "Was braucht es zum Start?",
    a: "Ihre Wohnungsliste mit Flächen, Zimmern und Preisen. Modelle, Renderings und Grundrisse erstellen wir. Vorhandenes Material bereiten wir auf, das wird Teil des Setups.",
  },
  {
    q: "Wer pflegt Status und Preise?",
    a: "Ihr Team im Dashboard: Verfügbarkeit, Preise, Bilder und Dokumente. Über Rollen legen Sie fest, wer was ändern darf.",
  },
  {
    q: "Wie lange läuft der Vertrag?",
    a: "So lange das Projekt läuft. Ist die letzte Einheit verkauft, archivieren wir den Finder oder Sie behalten ihn als Dokumentation. Eine automatische Verlängerung über das Projekt hinaus gibt es nicht.",
  },
];

const plans = [
  {
    name: "Haus",
    meta: "ein Finder · bis 30 Wohneinheiten",
    desc: "Für Einzelprojekte und kleinere Bauvorhaben.",
    items: ["Fassade mit anklickbaren Wohnungen", "Etagenpläne mit Live-Status", "Dashboard mit Pflege und Auswertung", "Exposé-Gate, Suchagent, QR-Codes", "CRM-Anbindung optional"],
    cta: "Angebot für ein Haus",
  },
  {
    name: "Quartier",
    meta: "ein Finder · 30 bis über 500 Wohneinheiten",
    desc: "Für mehrere Häuser und Bauabschnitte.",
    featured: true,
    items: ["Alles aus Haus", "360°-Rundgänge und Sonnenstand", "Mehrere Häuser in einem Finder", "Eigene Domain, OpenImmo-Export", "CRM-Anbindung inklusive Einrichtung"],
    cta: "Angebot für ein Quartier",
  },
  {
    name: "Mandate",
    meta: "ein Finder je Mandat",
    desc: "Für Maklerbüros mit mehreren Neubauprojekten.",
    items: ["Hosting in Deutschland", "Ihre Marke oder die des Mandanten", "Lesende API für Ihre Systeme", "Rollen und Rechte über alle Projekte"],
    cta: "Gespräch zu Mandaten",
  },
];

export default function PreisePage() {
  return (
    <main>
      <JsonLd data={[t.schema, faqSchema(faqs)]} />
      <PageHead
        crumbs={t.visible}
        title="Einmal Setup, danach eine Lizenz nach Wohneinheiten."
        lead="Bezahlt wird nach Zahl der Wohnungen und Ansichten, nicht nach Klicks oder Anfragen. Modelle, Renderings und bei Bedarf Grundrisse gehören zum Setup, Updates zur Lizenz. Eine konkrete Zahl nennen wir nach der Demo."
      />

      <Section labelledBy="tarife-title" tight>
        <h2 id="tarife-title" className="sr-only">
          Tarife
        </h2>
        <div className="grid grid-3">
          {plans.map((p) => (
            <article key={p.name} className={`card plan-card reveal${p.featured ? " featured" : ""}`}>
              {p.featured ? <span className="tag">Für Quartiere</span> : null}
              <h3>{p.name}</h3>
              <p className="meta">{p.meta}</p>
              <p className="desc">{p.desc}</p>
              <CheckList items={p.items} />
              <ButtonLink href="/kontakt" variant={p.featured ? "primary" : "secondary"} className="btn-block">
                {p.cta}
              </ButtonLink>
            </article>
          ))}
        </div>
        <p className="small text-body" style={{ marginTop: "1.5rem" }}>
          Alle Tarife: Hosting in Deutschland, Messung ohne Cookie-Banner, Angebot nach der Demo.
        </p>
      </Section>

      <Section tone="page" labelledBy="bestandteile-title">
        <h2 id="bestandteile-title" className="type-section">
          Was im Preis steckt.
        </h2>
        <div className="panel-body">
          <FactRow
            items={[
              { value: "Setup", text: "einmalig: 3D-Modell, Renderings, Grundrisse und Einrichtung des Finders" },
              { value: "Lizenz", text: "monatlich nach Wohneinheiten, Häusern und Ansichten, inklusive Hosting und Updates" },
              { value: "Laufzeit", text: "so lange das Projekt läuft, ohne automatische Verlängerung darüber hinaus" },
            ]}
          />
        </div>
      </Section>

      <Section labelledBy="faq-title">
        <div className="split split-4-8">
          <div>
            <p className="eyebrow">Fragen zur Lizenz</p>
            <h2 id="faq-title" className="type-section">
              Woraus sich der Preis zusammensetzt.
            </h2>
          </div>
          <Faq items={faqs} />
        </div>
      </Section>

      <CtaSection
        title="Ihr Angebot nach der Demo."
        text="Wir sehen uns Einheiten und Ansichten an, klären die CRM-Frage und nennen Ihnen danach eine Zahl."
      />
    </main>
  );
}
