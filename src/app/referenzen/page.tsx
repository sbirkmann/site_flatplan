import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { ButtonLink, PageHead, Section, SplitImage, FactRow } from "@/components/site/blocks";
import { CtaSection } from "@/components/site/CtaSection";

export const metadata: Metadata = pageMetadata({
  title: "Referenzen: Wohnungsfinder im Einsatz",
  description:
    "Wohnungsfinder-Referenzen: Zinn Architektur in München-Riem, Sparkasse Immobilien, HM Immobilien München. Vorverkauf mit Quote, Anfragen mit Wohnungsnummer, Exklusivmandate.",
  path: "/referenzen",
});

const t = trail([{ name: "Referenzen", path: "/referenzen" }]);

export default function ReferenzenPage() {
  return (
    <main>
      <JsonLd data={t.schema} />
      <PageHead
        crumbs={t.visible}
        title="Drei Projekte, drei Wege in den Vorverkauf."
        lead="Ein Bauträgerprojekt in München-Riem, ein Sparkassen-Vertrieb und ein Maklerbüro. So setzen sie den Wohnungsfinder ein."
      />

      <SplitImage
        id="zinn"
        eyebrow="Zinn Architektur · München-Riem"
        title="48 Wohnungen, die Quote für die Bank in drei Wochen."
        image="/images/neubau-abendlicht.webp"
        imageAlt="Wohnquartier mit Neubauten im Abendlicht"
      >
        <p>
          Das Quartier existierte nur als Zeichnung. Mit Fassade, Etagenplänen und Exposé-Gate im Finder sprach der Vertrieb mit Interessenten, die ihre Wohnung schon
          kannten.
        </p>
        <FactRow
          items={[
            { value: "48", text: "Wohneinheiten" },
            { value: "3 Wochen", text: "bis zur Vorverkaufsquote" },
            { value: "Riem", text: "München" },
          ]}
        />
      </SplitImage>

      <SplitImage
        id="sparkasse"
        tone="page"
        reverse
        eyebrow="Sparkasse Immobilien"
        title="Anfragen mit Merkliste, angebunden an onOffice."
        image="/images/verkaufsgespraech-tablet.webp"
        imageAlt="Beratungsgespräch am Tablet"
        objectPosition="60% center"
      >
        <p>
          Vorher führten Portal-Landingpages zu einem allgemeinen Formular. Seit der Finder in der Website sitzt, kommt die Wohnung mit der Anfrage. Anfragen liegen im
          Dashboard, onOffice ist angebunden, weil das Haus es ohnehin nutzt.
        </p>
      </SplitImage>

      <SplitImage
        id="hm"
        eyebrow="HM Immobilien · München"
        title="Vier Exklusivmandate in einem Jahr."
        image="/images/neubau-fassade-sued.webp"
        imageAlt="Fassade eines Neubaus mit Loggien"
        objectPosition="center 30%"
      >
        <p>
          Das Maklerbüro legt Bauträgern den Finder als Teil der Präsentation vor. Zuvor hatte es in drei Jahren ein Neubaumandat gewonnen, mit fertiger Projektansicht im
          Pitch waren es vier in einem Jahr.
        </p>
        <p>
          <ButtonLink href="/branchen/immobilienmakler" variant="text">
            Wohnungsfinder für Makler
          </ButtonLink>
        </p>
      </SplitImage>

      <Section tone="page" tight>
        <p className="text-body" style={{ maxWidth: "60ch" }}>
          Sie möchten mit einem der Projekte sprechen oder einen laufenden Finder sehen? In der Demo zeigen wir Ihnen echte Projekte.
        </p>
      </Section>

      <CtaSection />
    </main>
  );
}
