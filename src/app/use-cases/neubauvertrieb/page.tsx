import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { StageHero } from "@/components/site/StageHero";
import { ButtonLink, CheckList, PanelHead, PointList, Section, SplitImage, StepRail } from "@/components/site/blocks";
import { CtaSection } from "@/components/site/CtaSection";
import { IconBuilding, IconChart, IconLeads, IconQr, IconClock } from "@/components/icons";

export const metadata: Metadata = pageMetadata({
  title: "Ablauf im Neubauvertrieb mit Wohnungsfinder",
  description:
    "So läuft die Einführung: Unterlagen sichten, 3D-Modell und Renderings, Finder einrichten, Vertriebsstart mit Warteliste, Bauzaun-QR und Auswertung. CRM optional.",
  path: "/use-cases/neubauvertrieb",
});

const t = trail([{ name: "Ablauf", path: "/use-cases/neubauvertrieb" }]);

const steps = [
  { title: "Unterlagen sichten", text: "Pläne, CAD, Fotos, Wohnungsliste. Nach der ersten Sichtung sagen wir, was verwertbar ist." },
  { title: "Modell und Bilder", text: "3D-Modell, Renderings, fehlende Grundrisse, 360°-Panoramen." },
  { title: "Finder einrichten", text: "Wohnungen auf der Fassade, Etagen, Texte, Exposé-Gate, Domain." },
  { title: "Vertriebsstart", text: "Projektseite, Portale, Bauzaun-QR. Optional mit Warteliste vorab." },
  { title: "Laufender Betrieb", text: "Sie pflegen Status und Preise, wir Hosting und Updates." },
];

const sales = [
  {
    icon: <IconClock size={18} />,
    title: "Warteliste, wenn der Start später liegt",
    text: "Countdown und Double-Opt-in auf der Projektseite. Am Starttag geht die Nachricht an eine bestätigte Liste.",
  },
  {
    icon: <IconQr size={18} />,
    title: "Alle Kanäle führen zur Wohnung",
    text: "Bauzaun, Anzeige, Newsletter, Portal: Der Klick landet in derselben Wohnung, der Kanal steht an der Anfrage.",
  },
  {
    icon: <IconLeads size={18} />,
    title: "Anfragen mit Bezug",
    text: "Merkliste, Exposé-Gate und Board im Dashboard. Jede Anfrage trägt die Wohnungsnummer.",
  },
  {
    icon: <IconChart size={18} />,
    title: "Auswertung ohne Cookie",
    text: "Aufrufe, geöffnete Wohnungen und Anfragen je Kanal. Als Wochenbericht, ohne Banner und ohne IP-Speicherung.",
  },
];

export default function AblaufPage() {
  return (
    <main>
      <JsonLd data={t.schema} />
      <StageHero
        id="ablauf-title"
        crumbs={t.visible}
        eyebrow="Ablauf"
        title="Vom Plan zur ersten Anfrage."
        lead={
          <p>
            Sie liefern Pläne und Wohnungsliste. Wir erstellen Modell und Renderings und richten den Finder für Ihr Bauvorhaben ein, auf Ihrer Website oder unter eigener
            Domain.
          </p>
        }
        actions={<ButtonLink href="/kontakt">Projekt besprechen</ButtonLink>}
        scene="/images/neubau-fassade-sued.webp"
        sceneAlt="Fassade eines Neubaus mit regelmäßigen Loggien"
        scenePosition="center 35%"
        cards={[
          { title: "Material", text: "Von uns erstellt oder aufbereitet.", icon: <IconBuilding size={28} /> },
          { title: "Finder", text: "Ein Finder je Bauvorhaben.", icon: <IconChart size={28} /> },
          { title: "Vertrieb", text: "Anfragen mit Wohnungsnummer.", icon: <IconLeads size={28} /> },
        ]}
      />

      <Section labelledBy="schritte-title">
        <PanelHead
          id="schritte-title"
          eyebrow="Schritte"
          title="Fünf Schritte bis zum laufenden Finder."
          aside={<p>Wie lange es dauert, hängt von der Zahl der Einheiten und Ansichten und vom vorhandenen Material ab. Den Zeitplan legen wir nach der Sichtung fest.</p>}
        />
        <div className="panel-body" style={{ marginTop: "3rem" }}>
          <StepRail steps={steps} />
        </div>
      </Section>

      <Section tone="page" labelledBy="vertrieb-title">
        <div className="split">
          <div>
            <p className="eyebrow">Nach dem Start</p>
            <h2 id="vertrieb-title" className="type-section">
              Was im laufenden Vertrieb passiert.
            </h2>
            <p className="type-lead" style={{ marginTop: "1.25rem" }}>
              Der Finder wird zum Mittelpunkt der Vermarktung. Alle Wege führen zur konkreten Wohnung, alle Anfragen ins Dashboard.
            </p>
          </div>
          <PointList items={sales} />
        </div>
      </Section>

      <SplitImage
        id="material-title"
        eyebrow="Material"
        title="Keine Renderings vorhanden? Kein Problem."
        image="/images/neubau-loggien.webp"
        imageAlt="Detail einer Neubaufassade mit Loggien"
        reverse
      >
        <p>
          Die Immowoo Group erstellt 3D-Modelle und Renderings selbst. Vorhandene Bilder und Pläne bereiten wir auf, damit Fassade, Etagen und Grundrisse zueinander passen.
        </p>
        <CheckList items={["Fassadenrenderings in Desktop- und Mobilvariante", "Grundrisse in einheitlichem Strichbild", "360°-Panoramen aus dem Modell"]} />
      </SplitImage>

      <CtaSection />
    </main>
  );
}
