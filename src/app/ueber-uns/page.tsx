import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { pageMetadata, site } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { StageHero } from "@/components/site/StageHero";
import { BrandCard, ButtonLink, IconCard, PanelHead, Section, SplitImage } from "@/components/site/blocks";
import { CtaSection } from "@/components/site/CtaSection";
import { IconBuilding, IconChart, IconCode, IconShield } from "@/components/icons";

export const metadata: Metadata = pageMetadata({
  title: "Über uns: Immowoo Group GmbH, Grünwald",
  description:
    "Die Immowoo Group GmbH in Grünwald baut den Wohnungsfinder für den Neubau-Vorverkauf: 3D-Modelle, Renderings, Grundrisse, Software und Betrieb, mit Hosting in Deutschland.",
  path: "/ueber-uns",
});

const t = trail([{ name: "Über uns", path: "/ueber-uns" }]);

const trades = [
  { icon: <IconBuilding size={20} />, title: "Modell und Rendering", text: "Wir erstellen 3D-Modelle und Bilder selbst. Vorhandenes Material bereiten wir auf, Grundrisse zeichnen wir bei Bedarf." },
  { icon: <IconCode size={20} />, title: "Eigene Software", text: "Finder und Dashboard sind selbst entwickelt, kein zugekauftes White-Label-Produkt." },
  { icon: <IconChart size={20} />, title: "Dashboard und Daten", text: "Pflege, Auswertung und Schnittstellen: CRM, Webhook, REST und OpenImmo." },
  { icon: <IconShield size={20} />, title: "Betrieb in Deutschland", text: "Hosting in Deutschland, Rollen, zweiter Faktor, Änderungsprotokoll, tägliche Sicherung." },
];

export default function UeberUnsPage() {
  return (
    <main>
      <JsonLd
        data={[
          { "@context": "https://schema.org", "@type": "AboutPage", name: "Über uns | flatplan.de", url: `${site.url}/ueber-uns`, about: { "@id": `${site.url}/#organization` } },
          t.schema,
        ]}
      />
      <StageHero
        id="ueber-title"
        crumbs={t.visible}
        eyebrow={`${site.company.legalName} · ${site.company.city}`}
        title="Wir kommen aus dem Rendering und haben die Software dazu gebaut."
        lead={
          <p>
            Die Immowoo Group in Grünwald bei München erstellt 3D-Modelle und Renderings für Neubauprojekte und entwickelt den Wohnungsfinder, der aus diesen Bildern eine
            Verkaufsansicht macht.
          </p>
        }
        actions={<ButtonLink href="/kontakt">Kontakt aufnehmen</ButtonLink>}
        scene="/images/neubau-loggien.webp"
        sceneAlt="Fassadendetail eines Neubaus mit Loggien im warmen Licht"
      />

      <Section labelledBy="gewerke-title">
        <PanelHead
          id="gewerke-title"
          eyebrow="Aus einer Hand"
          title="Bilder, Software und Betrieb vom selben Team."
          aside={<p>Sie haben einen Ansprechpartner für das, was Käufer sehen, und für das, was im Hintergrund läuft.</p>}
        />
        <div className="panel-body grid grid-4">
          {trades.map((c) => (
            <IconCard key={c.title} {...c} />
          ))}
        </div>
      </Section>

      <SplitImage
        id="warum-title"
        tone="page"
        eyebrow="Warum flatplan"
        title="Weil Vorverkauf zu oft an einer PDF hängt."
        image="/images/neubau-bauzaun.webp"
        imageAlt="Neubau im Rohbau hinter einem Bauzaun"
        reverse
      >
        <p>
          Wir haben erlebt, wie Vertriebe mit Preislisten und Exposés arbeiten, während das Haus noch Zeichnung ist. Die Renderings waren längst da, nur zeigten sie keine
          Wohnungen. Der Finder hängt jede Wohnung in die Ansicht.
        </p>
        <p>
          <ButtonLink href="/referenzen" variant="text">
            Projekte ansehen
          </ButtonLink>
        </p>
      </SplitImage>

      <BrandCard
        id="kontaktdaten-title"
        eyebrow="Unternehmen"
        title={site.company.legalName}
        items={[`${site.company.street}`, `${site.company.zip} ${site.company.city}`, site.company.phone, site.company.email]}
      >
        Anbieter von flatplan.de. Rechtliche Angaben finden Sie im Impressum.
      </BrandCard>

      <CtaSection />
    </main>
  );
}
