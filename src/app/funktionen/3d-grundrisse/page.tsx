import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { faqSchema } from "@/lib/faq";
import { StageHero } from "@/components/site/StageHero";
import { BrowserShot, ButtonLink, CheckList, PanelHead, PointList, Section, SplitImage } from "@/components/site/blocks";
import { Faq } from "@/components/site/Faq";
import { CtaSection } from "@/components/site/CtaSection";
import { IconFacade, IconLayers, IconOrbit, IconSun } from "@/components/icons";

export const metadata: Metadata = pageMetadata({
  title: "Wohnungsfinder: Fassade, 3D-Grundriss, 360°",
  description:
    "3D-Wohnungsfinder für den Neubau-Vorverkauf: Wohnungen auf der Fassade wählen, Etagengrundriss, 360°-Rundgang, Sonnenstands-Simulation. Modelle und Renderings von Immowoo. Im Browser, ohne App.",
  path: "/funktionen/3d-grundrisse",
});

const faqs = [
  {
    q: "Welche Unterlagen braucht die Einrichtung?",
    a: "Zum Start reicht die Wohnungsliste mit Fläche, Zimmer und Preis. Modelle und Renderings erstellen wir, Grundrisse machen wir bei Bedarf. Haben Sie schon Pläne oder Bilder, schicken Sie sie uns, oft müssen wir sie aufbereiten.",
  },
  {
    q: "Geht es ohne Rendering?",
    a: "Für die Fassadenansicht brauchen wir Bilder, die machen wir, oder wir bereiten Ihre auf. Etage, Details, Merkliste und Anfragen laufen auch mit Grundrissen; den Rundgang hängen wir an, sobald die Bilder da sind.",
  },
  {
    q: "Wie lange dauert die Einrichtung?",
    a: "Sobald Modell, Bilder, Grundrisse und Liste stehen: wenige Tage, abhängig von Zahl der Einheiten und Ansichten. Preise und Status pflegen Sie danach selbst.",
  },
  {
    q: "Läuft der Finder auf dem Handy?",
    a: "Im Browser, ohne App. Bilder liegen in Desktop- und Mobilvariante vor. Optional als PWA auf dem Homescreen, etwa im Verkaufsbüro.",
  },
  {
    q: "Mehrere Ansichten desselben Hauses?",
    a: "Ja: Vogelperspektive, Straße, Hof, Bauabschnitte, Wechsel per Klick, die Wohnungen bleiben dieselben. Es bleibt ein Finder für das Bauvorhaben.",
  },
  {
    q: "Wie aktuell sind Status und Preis?",
    a: "Sofort. Reserviert oder verkauft ändert Farbe und Schraffur in Fassade und Etage. Preis, Aktion und „auf Anfrage“ steuern Sie zentral im Dashboard.",
  },
  {
    q: "Woher kommen die 360°-Panoramen?",
    a: "Im Neubau aus unserem Modell, im Bestand aus Fotografie vor Ort. Standpunkte sind verbunden, der Sprung zur Wohnung oder Galerie eingebaut.",
  },
  {
    q: "Einbindung in die eigene Seite?",
    a: "Einbettung per iframe, Link oder eigene Domain. QR-Codes je Projekt und je Wohnung. Auf Ihrer Projektseite kann auch nur die Zahl der freien Einheiten stehen, ganz ohne Preise.",
  },
];

const t = trail([
  { name: "Funktionen", path: "/features" },
  { name: "Wohnungsfinder", path: "/funktionen/3d-grundrisse" },
]);

const layers = [
  {
    icon: <IconFacade size={18} />,
    title: "Die Wohnung auf dem Rendering",
    text: "Jede Einheit ist eine anklickbare Fläche. Farbe und Schraffur zeigen frei, reserviert oder verkauft. Zoom in die Ansicht, Wechsel zwischen Straße, Hof und Vogelperspektive.",
  },
  {
    icon: <IconLayers size={18} />,
    title: "Grundriss je Geschoss",
    text: "Für Wohnungen, die man von außen nicht sieht: Etage wählen, Wohnung öffnen. Fläche, Balkonanrechnung, Energieklasse und Fertigstellung auf einen Blick.",
  },
  {
    icon: <IconOrbit size={18} />,
    title: "Standpunkt in der Wohnung",
    text: "Verbundene 360°-Panoramen vom Wohnen bis auf die Loggia. Auf Wunsch mit Blickstatistik, damit Sie wissen, was Interessenten ansehen.",
  },
  {
    icon: <IconSun size={18} />,
    title: "Sonnenstand mit Nordwinkel",
    text: "Regler über Tag und Jahr. Der Schatten liegt auf Fassade und Loggia, bevor der erste Stein gesetzt ist.",
  },
];

export default function WohnungsfinderPage() {
  return (
    <main>
      <JsonLd data={[t.schema, faqSchema(faqs)]} />
      <StageHero
        id="finder-title"
        crumbs={t.visible}
        eyebrow="Wohnungsfinder"
        title="Von der Fassade in die Wohnung, mit zwei Klicks."
        lead={
          <p>
            Ein Klick auf die Loggia öffnet die Wohnung: Grundriss, Fläche, Preis und ob sie noch frei ist. Modelle und Renderings erstellen wir, fehlende Grundrisse
            ebenfalls.
          </p>
        }
        actions={
          <>
            <ButtonLink href="/kontakt">Demo anfragen</ButtonLink>
            <ButtonLink href="/#live-demo" variant="secondary">
              Live-Demo ansehen
            </ButtonLink>
          </>
        }
        scene="/images/finder-3d-fassade.webp"
        sceneAlt="3D-Ansicht eines Wohnprojekts im Wohnungsfinder"
        cards={[
          { title: "Fassade", text: "Wohnung auf dem Rendering wählen.", icon: <IconFacade size={28} /> },
          { title: "Etage und Grundriss", text: "Auch Einheiten, die man nicht sieht.", icon: <IconLayers size={28} /> },
          { title: "360° und Sonnenstand", text: "Raum und Licht vor dem Bau erleben.", icon: <IconOrbit size={28} /> },
        ]}
      />

      <Section labelledBy="ebenen-title">
        <div className="split">
          <div>
            <p className="eyebrow">Vier Ebenen</p>
            <h2 id="ebenen-title" className="type-section">
              Vom Haus bis zum Blick aus dem Fenster.
            </h2>
            <p className="type-lead" style={{ marginTop: "1.25rem" }}>
              Alle Ebenen greifen auf dieselben Wohnungsdaten zu. Wer auf der Fassade eine Wohnung öffnet, sieht im Grundriss und im Rundgang dieselbe Einheit.
            </p>
          </div>
          <PointList items={layers} />
        </div>
      </Section>

      <Section tone="page" labelledBy="ui-title">
        <PanelHead
          id="ui-title"
          eyebrow="Oberfläche"
          title="Filter links, Modell rechts."
          aside={<p>Interessenten filtern nach Kaufpreis, Fläche und Verfügbarkeit und wechseln zwischen 3D-Finder und Etagenansicht.</p>}
        />
        <div className="panel-body">
          <BrowserShot src="/images/finder-3d-oberflaeche.webp" alt="Wohnungsfinder mit Projektübersicht, Preis- und Flächenfilter sowie 3D-Ansicht zweier Wohnhäuser" />
        </div>
      </Section>

      <SplitImage
        id="ansichten-title"
        eyebrow="Ansichten"
        title="Mehrere Blickwinkel, dieselben Wohnungen."
        image="/images/neubau-loggien.webp"
        imageAlt="Loggien eines Neubaus im Abendlicht"
        reverse
      >
        <p>Vogelperspektive, Straßenraum, Hofseite oder einzelne Bauabschnitte: Interessenten wechseln per Klick, die Wohnungen bleiben dieselben Datensätze.</p>
        <CheckList
          items={["Bilder in Desktop- und Mobilvariante", "Einbettung per iframe, Link oder eigene Domain", "Auf Wunsch nur „x von y frei“, ganz ohne Preise"]}
        />
      </SplitImage>

      <Section tone="page" labelledBy="faq-title">
        <div className="split split-4-8">
          <div>
            <p className="eyebrow">Fragen</p>
            <h2 id="faq-title" className="type-section">
              Einrichtung und Betrieb.
            </h2>
          </div>
          <Faq items={faqs} />
        </div>
      </Section>

      <CtaSection />
    </main>
  );
}
