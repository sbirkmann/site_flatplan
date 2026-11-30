import type { Metadata } from "next";
import Link from "next/link";
import JsonLd, { breadcrumbs } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { PageHead } from "@/components/site/blocks";
import { CtaSection } from "@/components/site/CtaSection";
import { Faq as FaqList } from "@/components/site/Faq";

export const metadata: Metadata = pageMetadata({
  title: "FAQ zum Wohnungsfinder",
  description:
    "Fragen zum Wohnungsfinder für den Neubau-Vorverkauf: Technik, Einrichtung, Anfragen, Dashboard, CRM-Anbindung, Datenschutz und Messung ohne Cookie-Banner.",
  path: "/faq",
});

type Faq = { q: string; a: string };
type FaqGroup = { title: string; items: Faq[] };

const groups: FaqGroup[] = [
  {
    title: "Technik und Betrieb",
    items: [
      {
        q: "Was ist der Wohnungsfinder?",
        a: "Die Ansicht für Ihr Bauvorhaben: Fassade, Grundriss, 360°-Rundgang, Preis und Status frei, reserviert oder verkauft — für jede Wohneinheit. Daneben das Dashboard mit Editor, Einstellungen und Auswertung. Läuft im Browser, ohne App. Jedes Projekt hat seinen eigenen Finder.",
      },
      {
        q: "Brauchen Besucher eine App?",
        a: "Nein. Desktop, Tablet, Handy — ein Link genügt. Optional lässt sich der Finder als PWA auf dem Homescreen ablegen, etwa auf dem Tablet im Verkaufsbüro.",
      },
      {
        q: "Was kann die Ansicht zeigen?",
        a: "Fassade mit anklickbaren Wohnungen, Etage mit Pins, 360° mit verbundenen Standpunkten, Sonnenstands-Simulation, Galerie, Umgebung mit Gehminuten, Baufortschritt und Video.",
      },
      {
        q: "Eigene Domain?",
        a: "Ja. Eigene Domain oder Subdomain, etwa wohnen-am-park.de — oder als Einbettung in Ihre bestehende Projektseite. Beides ist derselbe Finder, derselbe Datenstand.",
      },
      {
        q: "Mehrsprachig?",
        a: "Ja. Unter anderem Englisch, wenn Kapitalanleger oder internationale Käufer zur Zielgruppe gehören. Status und Fachbegriffe bleiben eindeutig, die Texte pflegen Sie je Sprache.",
      },
    ],
  },
  {
    title: "Einrichtung und Material",
    items: [
      {
        q: "Wie schnell ist ein Projekt online?",
        a: "Sobald Modell, Bilder, Grundrisse und Wohnungsliste stehen: wenige Tage. Modelle und Renderings erstellen wir von Immowoo selbst, fehlende Grundrisse ebenfalls. Vorhandenes Material — Pläne, CAD, Fotos — bereiten wir auf.",
      },
      {
        q: "Welche Unterlagen braucht es?",
        a: "Zum Start die Wohnungsliste: Fläche, Zimmer, Preis, Ausstattung, Energie. Den Rest erstellen wir oder Sie schicken vorhandenes Material. Exposé-PDF je Wohnung, wenn vorhanden.",
      },
      {
        q: "Wer pflegt den Finder danach?",
        a: "Sie, im Dashboard: Status, Preise, Bilder, Texte. Rollen je Projekt, Änderungsprotokoll, tägliche Sicherung. Wir bleiben erreichbar, aber Sie warten auf niemanden.",
      },
    ],
  },
  {
    title: "Anfragen und Dashboard",
    items: [
      {
        q: "Brauchen wir ein CRM?",
        a: "Nein. Anfragen liegen im Dashboard, jede mit Wohnungsnummer. onOffice, Propstack oder Flowfact schließen wir an, wenn Sie eines nutzen. Daneben gibt es Webhook, eine lesende REST-API und den OpenImmo-XML-Export.",
      },
      {
        q: "Woher kommt die Anfrage?",
        a: "Aus der Wohnung selbst: Formular mit Merkliste, Exposé-Gate, Suchagent, Preis-Alarm, Warteliste. Immer mit der Einheit, nie als generisches „Interesse am Projekt“.",
      },
      {
        q: "Was macht der Vertrieb danach?",
        a: "Das Board im Dashboard: neu, in Arbeit, erledigt — mit A/B/C-Klasse, Wiedervorlage und iCal-Export für Besichtigungen. Oder Ihr CRM, falls angebunden; die Anfrage landet dann dort mit allen Angaben.",
      },
    ],
  },
  {
    title: "Recht und Datenschutz",
    items: [
      {
        q: "Cookie-Banner?",
        a: "Die eingebaute Messung speichert weder Cookie noch IP-Adresse — dafür braucht es keinen Banner. UTM-Auswertung bis zur Anfrage bleibt trotzdem möglich.",
      },
      {
        q: "Einwilligung und Löschung?",
        a: "Double-Opt-in mit Nachweis, Löschfristen, Papierkorb statt sofortigem Entfernen, Export für Auskunftsanfragen. Server stehen in Deutschland.",
      },
      {
        q: "Wie ist der Zugang abgesichert?",
        a: "Zwei-Faktor-Anmeldung (TOTP), Einladung statt geteiltem Passwort, Rollen pro Projekt, Login-Protokoll. Jede Preis- und Statusänderung steht im Änderungsprotokoll.",
      },
    ],
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: groups.flatMap((g) =>
    g.items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  ),
};

export default function FaqPage() {
  return (
    <main>
      <JsonLd
        data={[
          faqSchema,
          breadcrumbs([
            { name: "Start", path: "/" },
            { name: "FAQ", path: "/faq" },
          ]),
        ]}
      />

      <PageHead
        crumbs={[{ name: "Start", href: "/" }, { name: "Häufige Fragen" }]}
        title="Häufige Fragen zum Wohnungsfinder."
        lead="Technik, Einrichtung, Anfragen und Datenschutz: die Fragen, die vor dem ersten Projekt meist gestellt werden. Was hier fehlt, klären wir gern in der Demo."
      />

      <section className="section" style={{ borderTop: 0, paddingTop: "2.5rem" }}>
        <div className="container">
          {groups.map((group, i) => (
            <div key={group.title} className="split split-4-8" style={{ marginTop: i ? "4rem" : 0 }}>
              <h2 className="type-section" style={{ fontSize: "clamp(1.4rem, 1.1rem + 1vw, 1.9rem)" }}>
                {group.title}
              </h2>
              <FaqList items={group.items} />
            </div>
          ))}
          <p className="note-box" style={{ marginTop: "4rem" }}>
            Begriffe wie WE, Exposé-Gate oder OpenImmo erklärt das{" "}
            <Link href="/wissen/glossar" className="inline-link">Glossar</Link>. Was die Lizenz umfasst, steht unter{" "}
            <Link href="/preise" className="inline-link">Preise</Link>.
          </p>
        </div>
      </section>

      <CtaSection title="Ihre Frage war nicht dabei?" text="Fragen Sie uns direkt oder sehen Sie sich den Wohnungsfinder in einer Demo an einem laufenden Projekt an." />
    </main>
  );
}
