import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { StageHero } from "@/components/site/StageHero";
import { ButtonLink, CheckList, PointList, Section, SplitImage } from "@/components/site/blocks";
import { CtaSection } from "@/components/site/CtaSection";
import { IconAward, IconFacade, IconGlobe, IconLeads, IconPalette } from "@/components/icons";

export const metadata: Metadata = pageMetadata({
  title: "Wohnungsfinder für Makler im Neubauvertrieb",
  description:
    "Für Makler im Neubau: Bauträgern im Pitch einen fertigen Wohnungsfinder zeigen, in der Marke des Bauträgers oder des Büros. Anfragen mit Wohnungsnummer, Dashboard, CRM-Anbindung optional.",
  path: "/branchen/immobilienmakler",
});

const t = trail([{ name: "Makler", path: "/branchen/immobilienmakler" }]);

const points = [
  {
    icon: <IconPalette size={18} />,
    title: "Ein Projekt, ein Finder",
    text: "In der Marke des Bauträgers oder Ihres Büros, auf Wunsch mit eigener Domain je Projekt. Der Finder zeigt, dass Sie Neubau können.",
  },
  {
    icon: <IconLeads size={18} />,
    title: "Die Wohnung in jeder Anfrage",
    text: "Merkliste, Exposé-Gate und Board im Dashboard. onOffice, Propstack oder Flowfact binden wir an, wenn Ihr Büro eines nutzt.",
  },
  {
    icon: <IconGlobe size={18} />,
    title: "Dieselbe Ansicht überall",
    text: "Am Besprechungstisch, am Bauzaun und auf dem Smartphone des Käufers. Kein Medienbruch zwischen Pitch, Vermarktung und Besichtigung.",
  },
];

export default function MaklerPage() {
  return (
    <main>
      <JsonLd data={t.schema} />
      <StageHero
        id="makler-title"
        crumbs={t.visible}
        eyebrow="Für Makler"
        title="Neubaumandate mit einer Ansicht gewinnen, nicht mit einem Versprechen."
        lead={
          <p>
            Bauträger vergleichen, wer den Vorverkauf führen kann. Sie bringen den Wohnungsfinder mit: eine fertige Projektansicht, in der jede Wohnung ihren Status hat.
          </p>
        }
        actions={<ButtonLink href="/kontakt">Demo anfragen</ButtonLink>}
        scene="/images/verkaufsgespraech-tablet.webp"
        sceneAlt="Beratungsgespräch am Tablet mit der Fassade eines Neubaus"
        scenePosition="60% center"
        cards={[
          { title: "Im Pitch zeigen", text: "Statt Konzept auf Papier.", icon: <IconAward size={28} /> },
          { title: "Ihre Marke", text: "Oder die des Bauträgers.", icon: <IconPalette size={28} /> },
          { title: "Anfragen mit WE", text: "Direkt im Dashboard.", icon: <IconFacade size={28} /> },
        ]}
      />

      <Section labelledBy="vorteil-title">
        <div className="split">
          <div>
            <p className="eyebrow">Im Mandat</p>
            <h2 id="vorteil-title" className="type-section">
              Vom Pitch bis zur letzten Wohnung mit demselben Werkzeug.
            </h2>
            <p className="type-lead" style={{ marginTop: "1.25rem" }}>
              Für Büros mit mehreren Neubauprojekten gibt es den Tarif Mandate: ein Finder je Mandat, Rollen über alle Projekte und eine lesende API für Ihre Systeme.
            </p>
            <div className="actions">
              <ButtonLink href="/preise" variant="text">
                Tarife ansehen
              </ButtonLink>
            </div>
          </div>
          <PointList items={points} />
        </div>
      </Section>

      <SplitImage
        id="praxis-title"
        tone="page"
        eyebrow="Aus der Praxis"
        title="Wie ein Maklerbüro damit Mandate gewinnt."
        image="/images/neubau-fassade-sued.webp"
        imageAlt="Fassade eines Neubaus mit Loggien"
        objectPosition="center 30%"
        reverse
      >
        <p>Auf der Referenzseite beschreiben wir, wie ein Münchner Maklerbüro den Finder Bauträgern vorlegt und welche Rolle er bei neuen Exklusivmandaten spielte.</p>
        <CheckList items={["Projektansicht als Teil der Präsentation", "Anfragen mit Merkliste im Dashboard"]} />
        <p>
          <ButtonLink href="/referenzen#hm" variant="text">
            Zur Referenz
          </ButtonLink>
        </p>
      </SplitImage>

      <CtaSection />
    </main>
  );
}
