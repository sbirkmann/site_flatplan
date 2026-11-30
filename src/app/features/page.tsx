import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { StageHero } from "@/components/site/StageHero";
import { BrowserShot, ButtonLink, IconCard, PanelHead, Section, ServiceCard, SplitImage } from "@/components/site/blocks";
import { CtaSection } from "@/components/site/CtaSection";
import {
  IconChart,
  IconCode,
  IconExpose,
  IconFacade,
  IconGlobe,
  IconKey,
  IconLayers,
  IconLeads,
  IconQr,
  IconShield,
  IconSun,
  IconOrbit,
} from "@/components/icons";

export const metadata: Metadata = pageMetadata({
  title: "Funktionen des Wohnungsfinders",
  description:
    "Alle Funktionen im Überblick: Wohnungen auf der Fassade, Live-Status, 3D-Grundriss, 360°-Rundgang, Sonnenstand, Anfragen mit Wohnungsnummer, Exposé-Gate, QR-Codes, Dashboard und CRM-Anbindung.",
  path: "/features",
});

const t = trail([{ name: "Funktionen", path: "/features" }]);

const buyer = [
  { icon: <IconFacade size={20} />, title: "Wohnung auf der Fassade", text: "Jede Einheit als Fläche auf dem Rendering. Wechsel zwischen Ansichten wie Straße, Hof oder Vogelperspektive." },
  { icon: <IconLayers size={20} />, title: "Etagenplan und Grundriss", text: "Für Wohnungen, die man von außen nicht sieht: Geschoss wählen, Wohnung öffnen, Grundriss und Kennzahlen lesen." },
  { icon: <IconOrbit size={20} />, title: "360°-Rundgang", text: "Verbundene Panoramen aus dem 3D-Modell. Im Bestand aus Fotografie vor Ort." },
  { icon: <IconSun size={20} />, title: "Sonnenstand", text: "Tageszeit und Jahreszeit einstellen, der Schattenwurf erscheint auf Fassade und Loggia." },
  { icon: <IconChart size={20} />, title: "Filter und Merkliste", text: "Nach Preis, Fläche, Zimmern und Verfügbarkeit filtern, Favoriten sammeln und vergleichen." },
  { icon: <IconGlobe size={20} />, title: "Auf jedem Gerät", text: "Im Browser auf Desktop, Tablet und Smartphone, ohne App. Optional als Web-App im Verkaufsbüro." },
];

const team = [
  { icon: <IconLeads size={20} />, title: "Anfragen mit Wohnungsnummer", text: "Jede Anfrage nennt die Wohnung, aus der sie kam, und die Merkliste des Interessenten." },
  { icon: <IconExpose size={20} />, title: "Exposé-Gate", text: "Download erst nach bestätigter E-Mail-Adresse. Pflichtfelder legen Sie fest." },
  { icon: <IconQr size={20} />, title: "QR-Codes und UTM", text: "Ein Code je Projekt und je Wohnung, druckfähig als SVG. Der Kanal steht an der Anfrage." },
  { icon: <IconChart size={20} />, title: "Auswertung ohne Cookie", text: "Aufrufe, geöffnete Wohnungen und Anfragen je Kanal. Ohne Banner und ohne IP-Speicherung." },
  { icon: <IconKey size={20} />, title: "Rollen und Protokoll", text: "Wer darf was ändern. Jede Änderung wird protokolliert, Anmeldung mit zweitem Faktor." },
  { icon: <IconCode size={20} />, title: "Schnittstellen", text: "onOffice, Propstack, Flowfact. Dazu Webhook, lesende REST-API und OpenImmo-Export." },
];

export default function FeaturesPage() {
  return (
    <main>
      <JsonLd data={t.schema} />
      <StageHero
        id="features-title"
        crumbs={t.visible}
        eyebrow="Funktionen"
        title="Alles, was Käufer fragen und Ihr Vertrieb braucht."
        lead={
          <p>
            Für Interessenten eine Ansicht, in der jede Wohnung Grundriss, Preis und aktuellen Status hat. Für Ihr Team ein Dashboard, in dem Wohnungen, Anfragen und
            Zahlen zusammenlaufen.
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
        sceneAlt="Wohnungsfinder mit 3D-Ansicht eines Wohnprojekts"
        cards={[
          { title: "Für Käufer", text: "Fassade, Etage, Grundriss, 360°, Sonnenstand.", icon: <IconFacade size={28} /> },
          { title: "Für den Vertrieb", text: "Anfragen mit WE-Nummer, Exposé-Gate, Suchagent.", icon: <IconLeads size={28} /> },
          { title: "Für die Leitung", text: "Auswertung, Rollen, Schnittstellen.", icon: <IconShield size={28} /> },
        ]}
      />

      <Section labelledBy="buyer-title">
        <PanelHead
          id="buyer-title"
          eyebrow="Für Interessenten"
          title="Die Wohnung finden, verstehen und vergleichen."
          aside={<p>Alles läuft im Browser und gehört zu genau einem Bauvorhaben: eingebettet in Ihre Website oder unter eigener Projektdomain.</p>}
        />
        <div className="panel-body grid grid-3">
          {buyer.map((c) => (
            <IconCard key={c.title} {...c} />
          ))}
        </div>
      </Section>

      <Section tone="page" labelledBy="shot-title">
        <div className="split center">
          <div>
            <p className="eyebrow">Im Einsatz</p>
            <h2 id="shot-title" className="type-section">
              So sieht der Finder für Ihre Käufer aus.
            </h2>
            <p className="type-lead" style={{ marginTop: "1.25rem" }}>
              Links Projektdaten und Filter, rechts das Modell. Zwischen 3D-Ansicht und Etagenansicht wechseln Interessenten mit einem Klick, Tag und Nacht lassen sich
              umschalten.
            </p>
          </div>
          <BrowserShot src="/images/finder-3d-oberflaeche.webp" alt="Oberfläche des Wohnungsfinders mit Projektübersicht, Filtern und 3D-Ansicht des Gebäudes" />
        </div>
      </Section>

      <Section labelledBy="team-title">
        <PanelHead
          id="team-title"
          eyebrow="Für Ihr Team"
          title="Anfragen, Pflege und Zahlen an einer Stelle."
          aside={<p>Das Dashboard reicht für den Alltag. Ein CRM ist willkommen, aber keine Voraussetzung.</p>}
        />
        <div className="panel-body grid grid-3">
          {team.map((c) => (
            <IconCard key={c.title} {...c} />
          ))}
        </div>
      </Section>

      <SplitImage
        id="status-title"
        tone="page"
        eyebrow="Live-Status"
        title="Frei, reserviert, verkauft. Ein Klick im Dashboard."
        image="/images/neubau-fassade-sued.webp"
        imageAlt="Südfassade eines fünfgeschossigen Neubaus mit Loggien"
        objectPosition="center 30%"
      >
        <p>
          Sie setzen den Status einmal. Farbe und Schraffur auf der Fassade, Etagenplan, Preisliste, Exposé und QR-Seite zeigen sofort denselben Stand. Preise lassen
          sich offen anzeigen, als Aktion markieren oder auf Anfrage stellen.
        </p>
      </SplitImage>

      <Section labelledBy="details-title">
        <PanelHead id="details-title" eyebrow="Im Detail" title="Die Funktionen einzeln erklärt." />
        <div className="panel-body grid grid-4">
          <ServiceCard
            title="Wohnungsfinder"
            text="Fassade, Etage, Grundriss und Sonnenstand."
            image="/images/neubau-fassade-sued.webp"
            href="/funktionen/3d-grundrisse"
          />
          <ServiceCard title="Anfragen" text="Wohnungsnummer, Exposé-Gate, Suchagent." image="/images/neubau-kueche.webp" href="/funktionen/lead-generierung" />
          <ServiceCard title="Exposé, Preisliste, QR" text="Aus denselben Live-Daten erzeugt." image="/images/neubau-bauzaun.webp" href="/funktionen/pdf-expose" />
          <ServiceCard
            title="Dashboard und CRM"
            text="Pflege, Auswertung und Schnittstellen."
            image="/images/verkaufsgespraech-tablet.webp"
            href="/funktionen/integrationen"
          />
        </div>
      </Section>

      <CtaSection />
    </main>
  );
}
