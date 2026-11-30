import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { StageHero } from "@/components/site/StageHero";
import { ButtonLink, CheckList, PanelHead, PointList, Section, SplitImage, StepRail } from "@/components/site/blocks";
import { CtaSection } from "@/components/site/CtaSection";
import { IconChart, IconClock, IconDatabase, IconFacade, IconLayers, IconLeads } from "@/components/icons";

export const metadata: Metadata = pageMetadata({
  title: "Wohnungsfinder für Bauträger",
  description:
    "Vorverkauf mit interaktivem Wohnungsfinder: Status frei, reserviert, verkauft direkt auf der Fassade. Die Vorverkaufsquote für die Bank, bevor der Rohbau steht. Dashboard, OpenImmo, Modelle von Immowoo.",
  path: "/branchen/bautraeger",
});

const t = trail([{ name: "Bauträger", path: "/branchen/bautraeger" }]);

const gains = [
  {
    icon: <IconClock size={18} />,
    title: "Früher verkaufen",
    text: "Banken verlangen vor der Finanzierung meist einen Vorverkaufsanteil. Der Finder startet den Verkauf, sobald die Pläne stehen, nicht erst mit der Musterwohnung.",
  },
  {
    icon: <IconLayers size={18} />,
    title: "Status ohne Rückfrage",
    text: "Frei, reserviert, verkauft als Farbe und Schraffur auf Fassade und Etage. Käufer, Makler und Portale sehen denselben Stand.",
  },
  {
    icon: <IconLeads size={18} />,
    title: "Warteliste vor dem Start",
    text: "Projektseite mit Countdown und Double-Opt-in. Am Starttag schreiben Sie an eine bestätigte Liste von Menschen, die schon eine Wohnung gemerkt haben.",
  },
  {
    icon: <IconDatabase size={18} />,
    title: "Preisliste und Portale",
    text: "CSV, Excel und OpenImmo-XML aus denselben Daten wie der Finder. Ein CRM wie onOffice binden wir an, wenn Sie eines nutzen.",
  },
];

export default function BautraegerPage() {
  return (
    <main>
      <JsonLd data={t.schema} />
      <StageHero
        id="bautraeger-title"
        crumbs={t.visible}
        eyebrow="Für Bauträger"
        title="Vorverkaufsquote erreichen, bevor der Rohbau steht."
        lead={
          <p>
            Die Bank will eine Quote sehen, Käufer wollen ihre Wohnung sehen. Der Wohnungsfinder zeigt jede Einheit auf der Fassade, mit Grundriss, Preis und Live-Status,
            ab dem Tag, an dem die Pläne stehen.
          </p>
        }
        actions={<ButtonLink href="/kontakt">Demo anfragen</ButtonLink>}
        scene="/images/neubau-bauzaun.webp"
        sceneAlt="Neubau im Rohbau hinter einem Bauzaun mit Projekttafel"
        cards={[
          { title: "Verkauf ab Plan", text: "Keine Musterwohnung nötig.", icon: <IconFacade size={28} /> },
          { title: "Quote im Blick", text: "Status je Haus und Abschnitt.", icon: <IconChart size={28} /> },
          { title: "Anfragen mit WE", text: "Weniger Rückfragen im Vertrieb.", icon: <IconLeads size={28} /> },
        ]}
      />

      <Section labelledBy="nutzen-title">
        <div className="split">
          <div>
            <p className="eyebrow">Was sich ändert</p>
            <h2 id="nutzen-title" className="type-section">
              Der Vorverkauf beginnt mit dem Plan.
            </h2>
            <p className="type-lead" style={{ marginTop: "1.25rem" }}>
              Jede Woche, in der Käufer nichts sehen können, verlängert die Phase bis zur Finanzierung. Der Finder gibt dem Vertrieb vom ersten Tag an etwas Konkretes in
              die Hand.
            </p>
          </div>
          <PointList items={gains} />
        </div>
      </Section>

      <SplitImage
        id="marge-title"
        tone="page"
        eyebrow="Preisgestaltung"
        title="Sehen, welche Wohnungen gefragt sind."
        image="/images/neubau-abendlicht.webp"
        imageAlt="Mehrgeschossiger Neubau im Abendlicht"
        reverse
      >
        <p>
          Das Dashboard zeigt, welche Einheiten angesehen, gemerkt und angefragt werden. Das ist ein frühes Signal für die Preise der nächsten Abschnitte, lange bevor die
          letzte Wohnung verkauft ist.
        </p>
        <CheckList items={["Aufrufe und Anfragen je Wohnung", "Kanäle über UTM, auch vom Bauzaun", "Wochenbericht für die Geschäftsführung"]} />
      </SplitImage>

      <Section labelledBy="start-title">
        <PanelHead
          id="start-title"
          eyebrow="Start"
          title="Was Sie liefern, was wir übernehmen."
          aside={
            <ButtonLink href="/use-cases/neubauvertrieb" variant="text">
              Ablauf im Detail
            </ButtonLink>
          }
        />
        <div className="panel-body" style={{ marginTop: "3rem" }}>
          <StepRail
            steps={[
              { title: "Sie liefern", text: "Pläne und Wohnungsliste mit Flächen, Zimmern und Preisen." },
              { title: "Wir erstellen", text: "3D-Modell, Renderings und fehlende Grundrisse." },
              { title: "Wir richten ein", text: "Finder, Exposé-Gate, Domain oder Einbettung." },
              { title: "Sie verkaufen", text: "Status und Preise pflegen Sie im Dashboard." },
            ]}
          />
        </div>
      </Section>

      <CtaSection title="Zeigen Sie Ihr nächstes Projekt, bevor es gebaut ist." />
    </main>
  );
}
