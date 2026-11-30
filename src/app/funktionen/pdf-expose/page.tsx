import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { StageHero } from "@/components/site/StageHero";
import { ButtonLink, IconCard, PanelHead, Section, SplitImage, CheckList } from "@/components/site/blocks";
import { CtaSection } from "@/components/site/CtaSection";
import { IconChart, IconExpose, IconQr, IconShield } from "@/components/icons";

export const metadata: Metadata = pageMetadata({
  title: "Exposé, Preisliste und QR-Code am Bauzaun",
  description:
    "Exposé nach Double-Opt-in, Wohnungsblatt aus Live-Daten, Preisliste als CSV und Excel, QR-Code je Projekt und je Wohnung für den Bauzaun, mit Auswertung über UTM.",
  path: "/funktionen/pdf-expose",
});

const t = trail([
  { name: "Funktionen", path: "/features" },
  { name: "Exposé, Preisliste, QR", path: "/funktionen/pdf-expose" },
]);

const items = [
  {
    icon: <IconShield size={20} />,
    title: "Download nach Bestätigung",
    text: "Pflichtfelder, Double-Opt-in und Nachweis der Einwilligung. Jeder Download ist eine Anfrage mit Wohnungsnummer.",
  },
  {
    icon: <IconExpose size={20} />,
    title: "Wohnungsblatt aus Live-Daten",
    text: "Preis, Fläche, Energiedaten und Grundriss aus dem aktuellen Stand erzeugt. Oder Ihr gestaltetes PDF, unverändert hinterlegt.",
  },
  {
    icon: <IconChart size={20} />,
    title: "Preisliste als CSV und Excel",
    text: "Synchron mit dem Status im Finder. Wer die Liste druckt, druckt den Stand von heute.",
  },
  {
    icon: <IconQr size={20} />,
    title: "QR je Projekt und Wohnung",
    text: "Als SVG in jeder Größe druckfähig. Auf der Zielseite auf Wunsch nur „x von y frei“, ganz ohne Preise.",
  },
];

export default function ExposePage() {
  return (
    <main>
      <JsonLd data={t.schema} />
      <StageHero
        id="expose-title"
        crumbs={t.visible}
        eyebrow="Exposé, Preisliste, QR"
        title="Papier und Bauzaun mit demselben Stand wie der Finder."
        lead={
          <p>
            Exposé, Preisliste und QR-Code kommen aus denselben Daten wie die Fassade. Ändert sich ein Preis oder Status, stimmen alle Unterlagen ohne neuen Versand.
          </p>
        }
        actions={<ButtonLink href="/kontakt">Demo anfragen</ButtonLink>}
        scene="/images/neubau-bauzaun.webp"
        sceneAlt="Bauzaun vor einem Neubau im Rohbau mit großer Projekttafel"
        cards={[
          { title: "Exposé-Gate", text: "Download nach bestätigter E-Mail.", icon: <IconExpose size={28} /> },
          { title: "Preisliste", text: "Immer der aktuelle Stand.", icon: <IconChart size={28} /> },
          { title: "QR am Bauzaun", text: "Ein Code je Wohnung.", icon: <IconQr size={28} /> },
        ]}
      />

      <Section labelledBy="unterlagen-title">
        <PanelHead
          id="unterlagen-title"
          eyebrow="Unterlagen"
          title="Ein Datenstand für alles, was verschickt und gedruckt wird."
          aside={<p>Sie entscheiden, ob Exposés aus dem Finder erzeugt werden oder ob Ihr gestaltetes PDF hinterlegt bleibt.</p>}
        />
        <div className="panel-body grid grid-4">
          {items.map((i) => (
            <IconCard key={i.title} {...i} />
          ))}
        </div>
      </Section>

      <SplitImage
        id="bauzaun-title"
        tone="page"
        eyebrow="Bauzaun-Marketing"
        title="Wer vor dem Zaun steht, landet in der richtigen Wohnung."
        image="/images/neubau-bauzaun.webp"
        imageAlt="Projekttafel am Bauzaun einer Neubaustelle"
      >
        <p>
          Die Baustelle ist der Ort mit den interessiertesten Passanten. Ein QR-Code je Wohnung führt direkt zur Einheit auf der Fassade. Über UTM-Parameter sehen Sie im
          Dashboard, welche Anfragen von der Straße kamen.
        </p>
        <CheckList items={["Codes für Bauschild, Flyer, Anzeige und Newsletter", "Kanal steht an jeder Anfrage", "Auswertung ohne Cookie-Banner"]} />
      </SplitImage>

      <CtaSection />
    </main>
  );
}
