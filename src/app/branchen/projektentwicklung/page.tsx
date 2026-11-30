import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { StageHero } from "@/components/site/StageHero";
import { ButtonLink, CheckList, IconCard, PanelHead, Section, SplitImage } from "@/components/site/blocks";
import { CtaSection } from "@/components/site/CtaSection";
import { IconChart, IconKey, IconLayers, IconQuartier } from "@/components/icons";

export const metadata: Metadata = pageMetadata({
  title: "Wohnungsfinder für die Projektentwicklung",
  description:
    "Quartiere mit mehreren Häusern und Bauabschnitten in einem Wohnungsfinder: Ansichten je Haus, Status und Preise zentral gepflegt, Rollen je Abschnitt, OpenImmo-Export und Auswertung.",
  path: "/branchen/projektentwicklung",
});

const t = trail([{ name: "Projektentwicklung", path: "/branchen/projektentwicklung" }]);

const cards = [
  {
    icon: <IconQuartier size={20} />,
    title: "Häuser und Ansichten",
    text: "Jedes Haus bekommt eigene Ansichten: Vogelperspektive, Straßenraum, Hofseite. Die Wohnungen bleiben dieselben Datensätze.",
  },
  {
    icon: <IconLayers size={20} />,
    title: "Der nächste Abschnitt",
    text: "Struktur übernehmen, Preise und Status neu setzen. Getrennte Finder, wenn Abschnitte getrennt vermarktet werden, verwaltet an einer Stelle.",
  },
  {
    icon: <IconChart size={20} />,
    title: "Quote je Abschnitt",
    text: "Preisliste, Auswertung und OpenImmo-Export aus dem Dashboard. Den Verkaufsstand je Abschnitt lesen Sie ab, statt ihn zusammenzusuchen.",
  },
  {
    icon: <IconKey size={20} />,
    title: "Rollen je Haus",
    text: "Eigenvertrieb, Makler und Partner sehen und ändern nur, was zu ihnen gehört. Jede Änderung steht im Protokoll.",
  },
];

export default function ProjektentwicklungPage() {
  return (
    <main>
      <JsonLd data={t.schema} />
      <StageHero
        id="pe-title"
        crumbs={t.visible}
        eyebrow="Für Projektentwicklung"
        title="Ein Quartier, viele Häuser, ein Datenstand."
        lead={
          <p>
            Mehrere Häuser und Bauabschnitte, verschiedene Vertriebspartner: Status und Preise pflegen Sie trotzdem nur an einer Stelle, und jeder Abschnitt bekommt seine
            eigenen Ansichten.
          </p>
        }
        actions={<ButtonLink href="/kontakt">Demo anfragen</ButtonLink>}
        scene="/images/neubau-abendlicht.webp"
        sceneAlt="Wohnquartier mit mehrgeschossigen Neubauten im Abendlicht"
        cards={[
          { title: "Mehrere Häuser", text: "In einem Finder vereint.", icon: <IconQuartier size={28} /> },
          { title: "Bauabschnitte", text: "Getrennt vermarkten, zentral pflegen.", icon: <IconLayers size={28} /> },
          { title: "Rollen", text: "Je Haus und Partner.", icon: <IconKey size={28} /> },
        ]}
      />

      <Section labelledBy="quartier-title">
        <PanelHead
          id="quartier-title"
          eyebrow="Quartiere"
          title="Gebaut für Projekte mit mehr als einem Haus."
          aside={<p>Für Projekte mit vielen Einheiten gibt es den Tarif Quartier, inklusive 360°, Sonnenstand und CRM-Einrichtung.</p>}
        />
        <div className="panel-body grid grid-4">
          {cards.map((c) => (
            <IconCard key={c.title} {...c} />
          ))}
        </div>
      </Section>

      <SplitImage
        id="kamera-title"
        tone="page"
        eyebrow="Ansichten"
        title="Ein Quartier, mehrere Kamerapositionen."
        image="/images/finder-3d-fassade.webp"
        imageAlt="Zwei Wohnhäuser aus der Vogelperspektive im Wohnungsfinder"
      >
        <p>
          Interessenten wechseln zwischen Gesamtansicht und einzelnen Häusern. Wer eine Wohnung aus der Hofansicht öffnet, sieht dieselbe Einheit wie aus der Straße.
        </p>
        <CheckList items={["Gesamtansicht und Hausansichten", "Etagenpläne je Haus", "Eigene Domain je Projekt oder Abschnitt"]} />
      </SplitImage>

      <CtaSection />
    </main>
  );
}
