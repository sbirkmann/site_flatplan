import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { StageHero } from "@/components/site/StageHero";
import { ButtonLink, CheckList, IconCard, PanelHead, Section, SplitImage } from "@/components/site/blocks";
import { CtaSection } from "@/components/site/CtaSection";
import { IconCalendar, IconGlobe, IconOrbit, IconBuilding } from "@/components/icons";

export const metadata: Metadata = pageMetadata({
  title: "360°-Rundgang vor der Fertigstellung",
  description:
    "Virtuelle Besichtigung im Neubau: 360°-Panoramen aus dem 3D-Modell, verbunden mit der Wohnung auf der Fassade. Im Browser auf jedem Gerät, Besichtigungstermine direkt buchbar.",
  path: "/use-cases/virtuelle-besichtigung",
});

const t = trail([
  { name: "Funktionen", path: "/features" },
  { name: "360°-Rundgang", path: "/use-cases/virtuelle-besichtigung" },
]);

const cards = [
  {
    icon: <IconBuilding size={20} />,
    title: "Aus Modell oder Fotografie",
    text: "Im Neubau aus unserem 3D-Modell, in derselben Qualität wie die Fassadenrenderings. Im Bestand aus Fotografie vor Ort.",
  },
  {
    icon: <IconOrbit size={20} />,
    title: "Verbundene Räume",
    text: "Wohnen, Küche, Bad, Loggia sind verbunden, der Weg zurück zur Etage oder zur Wohnung ist eingebaut.",
  },
  {
    icon: <IconGlobe size={20} />,
    title: "Ohne App, ohne Plugin",
    text: "Der Rundgang läuft überall, wo der Finder läuft, auch auf dem Tablet im Verkaufsbüro.",
  },
];

export default function RundgangPage() {
  return (
    <main>
      <JsonLd data={t.schema} />
      <StageHero
        id="rundgang-title"
        crumbs={t.visible}
        eyebrow="360°-Rundgang"
        title="Die Wohnung begehen, bevor sie gebaut ist."
        lead={
          <p>
            Wer auf der Fassade eine Wohnung wählt, geht weiter in die Räume. Die Panoramen hängen an der Wohnungsnummer und sind kein Video, das irgendwo im Netz liegt.
          </p>
        }
        actions={<ButtonLink href="/kontakt">Demo anfragen</ButtonLink>}
        scene="/images/neubau-wohnen.webp"
        sceneAlt="Heller Wohnraum mit bodentiefen Fenstern zur Loggia"
        cards={[
          { title: "Fassade", text: "Wohnung wählen.", icon: <IconBuilding size={28} /> },
          { title: "Rundgang", text: "Raum für Raum umsehen.", icon: <IconOrbit size={28} /> },
          { title: "Termin", text: "Besichtigung direkt buchen.", icon: <IconCalendar size={28} /> },
        ]}
      />

      <Section labelledBy="panorama-title">
        <PanelHead
          id="panorama-title"
          eyebrow="Panoramen"
          title="Raum für Raum, dieselbe Wohnungsnummer."
          aside={<p>Solange es keine Musterwohnung gibt, ist der Rundgang die Besichtigung. Danach ergänzt er sie.</p>}
        />
        <div className="panel-body grid grid-3">
          {cards.map((c) => (
            <IconCard key={c.title} {...c} />
          ))}
        </div>
      </Section>

      <SplitImage
        id="termine-title"
        tone="page"
        eyebrow="Termine"
        title="Vom Rundgang zur echten Besichtigung."
        image="/images/neubau-kueche.webp"
        imageAlt="Neubauküche mit Zugang zur Loggia"
        reverse
      >
        <p>Interessenten buchen Termine direkt in der Wohnungsansicht. Sie legen Kapazitäten fest, die Bestätigung kommt mit Kalenderdatei.</p>
        <CheckList items={["Weniger Telefonate zur Terminabstimmung", "Kalenderdatei für Interessenten", "Termine im Dashboard je Wohnung"]} />
      </SplitImage>

      <CtaSection />
    </main>
  );
}
