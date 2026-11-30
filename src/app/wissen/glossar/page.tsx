import type { Metadata } from "next";
import Link from "next/link";
import JsonLd, { breadcrumbs } from "@/components/JsonLd";
import { pageMetadata, site } from "@/lib/site";
import { PageHead } from "@/components/site/blocks";
import { CtaSection } from "@/components/site/CtaSection";

export const metadata: Metadata = pageMetadata({
  title: "Glossar: WE, Gate, OpenImmo",
  description:
    "Glossar zum Vorverkauf: WE, Gate, OpenImmo, Vorverkaufsquote, Wohnungsfinder, Dashboard. Kurz, wie am Tisch.",
  path: "/wissen/glossar",
});

type Term = { term: string; def: string };
type Group = { letter: string; terms: Term[] };

const groups: Group[] = [
  {
    letter: "0–9",
    terms: [
      {
        term: "360°-Rundgang",
        def: "Standpunkt in der Wohnung. Panorama, nächster Raum, Blick zur Loggia. Browser, ohne App. Neubau oft aus unserem Modell, Bestand aus der Fotografie.",
      },
    ],
  },
  {
    letter: "A",
    terms: [
      {
        term: "Aufteilerprojekt",
        def: "Bestand, wohnungsweise verkauft. Dieselbe Arbeit wie im Neubau: Liste, Status, Exposé, Anfrage je WE.",
      },
    ],
  },
  {
    letter: "D",
    terms: [
      {
        term: "Double-Opt-in",
        def: "Nach der Anfrage bestätigt die Mail. Nachweis für die DSGVO. Tippfehler und Wegwerf-Adressen fallen raus.",
      },
      {
        term: "Dashboard",
        def: "Die Verwaltung zum Finder: Editor für Wohnungen und Inhalte, Einstellungen, Statistiken und Berichte. CRM ist optional.",
      },
    ],
  },
  {
    letter: "E",
    terms: [
      {
        term: "Exposé-Gate",
        def: "PDF erst nach der Mail. Aus dem anonymen Download wird eine Anfrage mit WE.",
      },
    ],
  },
  {
    letter: "I",
    terms: [
      {
        term: "Isochrone",
        def: "Was in zehn Gehminuten liegt. Kita, S-Bahn, Park — als POI an der WE, nicht als Lage-Floskel.",
      },
    ],
  },
  {
    letter: "L",
    terms: [
      {
        term: "Lead-Bewertung (A/B/C)",
        def: "A will die WE sehen. B Wiedervorlage. C Suchagent. Reihenfolge im Board.",
      },
    ],
  },
  {
    letter: "M",
    terms: [
      {
        term: "MCP",
        def: "Schnittstelle, über die ein Assistent Status setzen, Anfragen lesen, Exposé-Sätze schreiben kann. Über die Projektdaten.",
      },
      {
        term: "Merkliste",
        def: "Die WE, die jemand vergleicht. Kommt mit der Anfrage. Magic-Link, ohne Konto.",
      },
    ],
  },
  {
    letter: "O",
    terms: [
      {
        term: "OpenImmo",
        def: "XML-Standard der Branche. Export aus dem Finder, dieselben WE wie in der Ansicht.",
      },
    ],
  },
  {
    letter: "P",
    terms: [
      {
        term: "Polygon-Hotspot",
        def: "Die Fläche der WE auf dem Rendering. Klick öffnet die Einheit. Farbe: frei, reserviert, verkauft.",
      },
      {
        term: "PWA",
        def: "Die Seite auf dem Homescreen. Ohne Store. Verkaufsbüro, Messe, Tablet am Tisch.",
      },
    ],
  },
  {
    letter: "Q",
    terms: [
      {
        term: "QR am Brett",
        def: "Scan vom Zaun, Flyer, Inserat. In die Ansicht, bei Bedarf in die WE. SVG, UTM daran.",
      },
    ],
  },
  {
    letter: "S",
    terms: [
      {
        term: "Sonnenstand",
        def: "Regler über den Tag, Nordwinkel. Schatten auf der Loggia. Für die Frage nach Süd, solange draußen Baugrube ist.",
      },
      {
        term: "Suchagent",
        def: "3 Zimmer, Süd, Budget. Mail, wenn eine WE passt oder der Preis fällt.",
      },
    ],
  },
  {
    letter: "U",
    terms: [
      {
        term: "Umgebungs-POI",
        def: "Kita, Markt, S-Bahn, Park. Mit Gehminuten, optional Karte.",
      },
      {
        term: "UTM",
        def: "Quelle am Link. Bauzaun, Anzeige, Newsletter — welche Anfrage von wo, mit welcher WE. Ohne Cookie.",
      },
    ],
  },
  {
    letter: "V",
    terms: [
      {
        term: "Vorverkaufsquote",
        def: "Anteil reserviert oder verkauft vor dem Baustart. Oft 30–50 Prozent für die Bank. Deshalb der Finder, sobald Modell und Bilder stehen — die machen wir, oder wir bereiten Ihr Material auf.",
      },
    ],
  },
  {
    letter: "W",
    terms: [
      {
        term: "Warteliste",
        def: "Seite mit Countdown vor dem Launch. Double-Opt-in. Am Starttag die bestätigte Liste, nicht null.",
      },
      {
        term: "Webhook",
        def: "HTTP an eure URL, wenn eine Anfrage oder ein Status kommt. Slack-kompatibel.",
      },
      {
        term: "Widget",
        def: "Kleine Einbettung in die bestehende Seite, etwa „x von y frei“, ohne Preise. Link in den Wohnungsfinder. Jedes Bauvorhaben hat seinen eigenen Finder.",
      },
      {
        term: "Wohnungsfinder",
        def: "Fassade, Etage, 360°, Anfrage mit Wohnungsnummer. Ein Finder pro Projekt, plus Dashboard. CRM-Anbindung optional. Auch Flatfinder genannt.",
      },
    ],
  },
];

const definedTermSet = {
  "@context": "https://schema.org",
  "@type": "DefinedTermSet",
  name: "Glossar Vorverkauf",
  url: `${site.url}/wissen/glossar`,
  hasDefinedTerm: groups.flatMap((g) =>
    g.terms.map((t) => ({
      "@type": "DefinedTerm",
      name: t.term,
      description: t.def,
      inDefinedTermSet: `${site.url}/wissen/glossar`,
    })),
  ),
};

export default function GlossarPage() {
  return (
    <main>
      <JsonLd
        data={[
          definedTermSet,
          breadcrumbs([
            { name: "Start", path: "/" },
            { name: "Glossar", path: "/wissen/glossar" },
          ]),
        ]}
      />

      <PageHead
        crumbs={[{ name: "Start", href: "/" }, { name: "Glossar" }]}
        title="Begriffe aus dem Neubau-Vorverkauf."
        lead="Von WE über Exposé-Gate bis OpenImmo: die Fachbegriffe, die im Vertrieb und rund um den Wohnungsfinder fallen, kurz erklärt."
      >
        <nav aria-label="Buchstaben" className="filter-row" style={{ marginTop: "2rem" }}>
          {groups.map((g) => (
            <a key={g.letter} href={`#${g.letter}`} className="filter-chip">
              {g.letter}
            </a>
          ))}
        </nav>
      </PageHead>

      <section className="section" style={{ borderTop: 0, paddingTop: "2.5rem" }}>
        <div className="container">
          {groups.map((group, i) => (
            <div key={group.letter} id={group.letter} className="split split-4-8" style={{ marginTop: i ? "3rem" : 0 }}>
              <h2 className="type-section">{group.letter}</h2>
              <dl className="glossary">
                {group.terms.map((t) => (
                  <div key={t.term}>
                    <dt>{t.term}</dt>
                    <dd>{t.def}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
          <p className="note-box" style={{ marginTop: "4rem" }}>
            Weiter mit den <Link href="/faq" className="inline-link">häufigen Fragen</Link>, der{" "}
            <Link href="/features" className="inline-link">Funktionsübersicht</Link> oder dem{" "}
            <Link href="/blog" className="inline-link">Blog</Link>.
          </p>
        </div>
      </section>

      <CtaSection />
    </main>
  );
}
