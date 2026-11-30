import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { StageHero } from "@/components/site/StageHero";
import { BrandCard, ButtonLink, IconCard, PanelHead, PointList, Section } from "@/components/site/blocks";
import { CtaSection } from "@/components/site/CtaSection";
import { IconChart, IconCode, IconCrm, IconDatabase, IconKey, IconLayers } from "@/components/icons";

export const metadata: Metadata = pageMetadata({
  title: "Dashboard und CRM-Anbindung",
  description:
    "Dashboard für Wohnungen, Preise, Anfragen und Auswertung. Rollen, Änderungsprotokoll, Zwei-Faktor-Anmeldung. CRM-Anbindung an onOffice, Propstack, Flowfact optional, dazu Webhook, REST-API und OpenImmo.",
  path: "/funktionen/integrationen",
});

const t = trail([
  { name: "Funktionen", path: "/features" },
  { name: "Dashboard und CRM", path: "/funktionen/integrationen" },
]);

const areas = [
  {
    icon: <IconLayers size={18} />,
    title: "Wohnungen und Inhalte",
    text: "Einheiten anlegen, Status und Preise setzen, Texte, Bilder und Dokumente pflegen.",
  },
  {
    icon: <IconKey size={18} />,
    title: "Finder einstellen",
    text: "Ansichten, Domain, Exposé-Gate und Texte. Je Bauvorhaben ein Finder mit eigenen Einstellungen.",
  },
  {
    icon: <IconChart size={18} />,
    title: "Statistiken und Berichte",
    text: "Aufrufe, geöffnete Wohnungen und UTM-Kanäle bis zur Anfrage. Ohne Cookie und ohne IP-Speicherung. Der Wochenbericht lässt sich als Link an die Geschäftsführung geben.",
  },
];

const interfaces = [
  { icon: <IconCrm size={20} />, title: "CRM-Anbindung", text: "onOffice, Propstack oder Flowfact: Anfragen landen dort mit allen Angaben." },
  { icon: <IconCode size={20} />, title: "Webhook und REST", text: "Ereignisse an eigene Systeme senden, Wohnungsdaten lesend abrufen." },
  { icon: <IconDatabase size={20} />, title: "OpenImmo-Export", text: "Dieselben Daten wie im Finder als XML für die Immobilienportale." },
];

export default function DashboardPage() {
  return (
    <main>
      <JsonLd data={t.schema} />
      <StageHero
        id="dashboard-title"
        crumbs={t.visible}
        eyebrow="Dashboard und CRM"
        title="Ein Dashboard für Wohnungen, Anfragen und Zahlen."
        lead={<p>Pflegen, einstellen, auswerten: an einer Stelle und ohne Schulungsmarathon. Ein CRM binden wir an, wenn Sie eines nutzen. Pflicht ist es nicht.</p>}
        actions={<ButtonLink href="/kontakt">Demo anfragen</ButtonLink>}
        scene="/images/verkaufsgespraech-tablet.webp"
        sceneAlt="Zwei Personen betrachten im Verkaufsbüro ein Neubauprojekt auf dem Tablet"
        scenePosition="60% center"
        cards={[
          { title: "Status setzen", text: "Überall sofort sichtbar.", icon: <IconLayers size={28} /> },
          { title: "Anfragen bearbeiten", text: "Board mit neu, in Arbeit, erledigt.", icon: <IconCrm size={28} /> },
          { title: "Zahlen lesen", text: "Aufrufe, Kanäle, Anfragen.", icon: <IconChart size={28} /> },
        ]}
      />

      <Section labelledBy="bereiche-title">
        <div className="split">
          <div>
            <p className="eyebrow">Im Alltag</p>
            <h2 id="bereiche-title" className="type-section">
              Was Ihr Team im Dashboard erledigt.
            </h2>
            <p className="type-lead" style={{ marginTop: "1.25rem" }}>
              Über Rollen legen Sie fest, wer Preise ändern, Anfragen sehen oder Einstellungen anpassen darf.
            </p>
          </div>
          <PointList items={areas} />
        </div>
      </Section>

      <Section tone="page" labelledBy="schnittstellen-title">
        <PanelHead
          id="schnittstellen-title"
          eyebrow="Schnittstellen"
          title="Anschluss an Ihre bestehenden Systeme."
          aside={<p>Welche Anbindung sinnvoll ist, klären wir in der Demo. Die Einrichtung ist je nach Tarif enthalten oder wird gesondert angeboten.</p>}
        />
        <div className="panel-body grid grid-3">
          {interfaces.map((i) => (
            <IconCard key={i.title} {...i} />
          ))}
        </div>
      </Section>

      <BrandCard
        id="sicherheit-title"
        eyebrow="Betrieb"
        title="Gehostet in Deutschland, gesichert im Alltag."
        items={["Server in Deutschland", "Rollen und Rechte", "Anmeldung mit zweitem Faktor", "Änderungsprotokoll", "Tägliche Sicherung"]}
      >
        Software, Sicherheit und Updates sind Teil der Lizenz. Sie kümmern sich um Wohnungen und Käufer, nicht um Server.
      </BrandCard>

      <CtaSection />
    </main>
  );
}
