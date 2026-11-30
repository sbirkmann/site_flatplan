import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/site";
import { trail } from "@/lib/crumbs";
import { StageHero } from "@/components/site/StageHero";
import { ButtonLink, IconCard, PanelHead, Section, SplitImage, CheckList } from "@/components/site/blocks";
import { CtaSection } from "@/components/site/CtaSection";
import { IconCalendar, IconExpose, IconLeads, IconStar } from "@/components/icons";

export const metadata: Metadata = pageMetadata({
  title: "Anfragen im Wohnungsfinder: Exposé-Gate, Suchagent, Board",
  description:
    "Anfragen mit Wohnungsnummer statt generischer Leads: Merkliste, Exposé nach Double-Opt-in, Suchagent und Preis-Alarm, Board und Besichtigungstermine im Dashboard. CRM-Anbindung optional.",
  path: "/funktionen/lead-generierung",
});

const t = trail([
  { name: "Funktionen", path: "/features" },
  { name: "Anfragen", path: "/funktionen/lead-generierung" },
]);

const blocks = [
  {
    icon: <IconStar size={20} />,
    title: "Merkliste vor der Anfrage",
    text: "Interessenten sammeln Favoriten mit vollem Status. Die Merkliste kommt mit der Anfrage, Sie sehen, welche Wohnungen verglichen werden.",
  },
  {
    icon: <IconExpose size={20} />,
    title: "Exposé gegen bestätigte E-Mail",
    text: "Das Exposé geht erst nach Double-Opt-in raus, mit sauber dokumentierter Einwilligung. Wer das PDF möchte, wird ein erreichbarer Kontakt.",
  },
  {
    icon: <IconLeads size={20} />,
    title: "Suchagent und Preis-Alarm",
    text: "Wird eine passende Wohnung frei oder ändert sich der Preis, bekommt der Interessent eine Nachricht. Aus „leider vergeben“ wird eine Warteliste.",
  },
  {
    icon: <IconCalendar size={20} />,
    title: "Board und Termine",
    text: "Anfragen als neu, in Arbeit oder erledigt. Besichtigungstermine mit Kapazität und Kalenderdatei, direkt aus der Wohnungsansicht buchbar.",
  },
];

export default function AnfragenPage() {
  return (
    <main>
      <JsonLd data={t.schema} />
      <StageHero
        id="anfragen-title"
        crumbs={t.visible}
        eyebrow="Anfragen"
        title="Die Anfrage kommt mit der Wohnungsnummer."
        lead={
          <p>
            Wer anfragt, hatte eine bestimmte Wohnung offen, und genau diese steht im Datensatz. Ihr Vertrieb ruft zurück und weiß, worüber er spricht.
          </p>
        }
        actions={<ButtonLink href="/kontakt">Demo anfragen</ButtonLink>}
        scene="/images/neubau-kueche.webp"
        sceneAlt="Helle Neubauküche mit Blick auf die Loggia"
        cards={[
          { title: "WE 2.03 angefragt", text: "3 Zimmer, 84,3 m², Status frei (Beispiel).", icon: <IconLeads size={28} /> },
          { title: "E-Mail bestätigt", text: "Exposé nach Double-Opt-in versendet.", icon: <IconExpose size={28} /> },
          { title: "Termin gebucht", text: "Besichtigung mit Kalenderdatei.", icon: <IconCalendar size={28} /> },
        ]}
      />

      <Section labelledBy="bausteine-title">
        <PanelHead
          id="bausteine-title"
          eyebrow="Bausteine"
          title="Weniger Rückfragen, bessere Gespräche."
          aside={<p>Alle Anfragen landen im Dashboard. Nutzen Sie onOffice, Propstack oder Flowfact, übergeben wir sie dorthin.</p>}
        />
        <div className="panel-body grid grid-4">
          {blocks.map((b) => (
            <IconCard key={b.title} {...b} />
          ))}
        </div>
      </Section>

      <Section tone="page" labelledBy="beispiel-title">
        <div className="split center">
          <div>
            <p className="eyebrow">Beispiel</p>
            <h2 id="beispiel-title" className="type-section">
              So sieht eine Anfrage aus.
            </h2>
            <p className="type-lead" style={{ marginTop: "1.25rem" }}>
              Wohnung, Kontaktdaten, Merkliste und Kanal in einem Datensatz. Kein Abgleich mit Excel, kein Nachfragen, welches Objekt gemeint war.
            </p>
          </div>
          <article className="card reveal" style={{ padding: "1.5rem" }} aria-label="Beispiel einer Anfrage">
            <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", alignItems: "center" }}>
              <p className="type-card">Anfrage zu WE 2.03</p>
              <span className="chip" data-status="frei">
                frei
              </span>
            </div>
            <dl className="glossary" style={{ marginTop: "1rem" }}>
              <div>
                <dt style={{ fontSize: "0.85rem" }}>Wohnung</dt>
                <dd>3 Zimmer · 84,3 m² · 2. OG · 689.000 €</dd>
              </div>
              <div>
                <dt style={{ fontSize: "0.85rem" }}>Merkliste</dt>
                <dd>WE 2.03, WE 3.01, WE 4.02</dd>
              </div>
              <div>
                <dt style={{ fontSize: "0.85rem" }}>Kanal</dt>
                <dd>QR-Code Bauzaun Nord</dd>
              </div>
              <div>
                <dt style={{ fontSize: "0.85rem" }}>Status</dt>
                <dd>E-Mail bestätigt · Exposé versendet · neu</dd>
              </div>
            </dl>
            <p className="small text-body" style={{ marginTop: "0.75rem" }}>
              Beispieldaten
            </p>
          </article>
        </div>
      </Section>

      <SplitImage
        id="crm-title"
        eyebrow="CRM optional"
        title="Das Dashboard reicht. Ihr CRM ist willkommen."
        image="/images/verkaufsgespraech-tablet.webp"
        imageAlt="Zwei Personen besprechen eine Wohnung am Tablet"
        objectPosition="60% center"
      >
        <p>Viele Teams arbeiten direkt im Dashboard. Wer bereits ein CRM nutzt, bekommt die Anfragen dort mit allen Angaben hinein.</p>
        <CheckList items={["onOffice, Propstack, Flowfact", "Webhook für eigene Systeme", "Pflichtfelder nach Ihrer Vorgabe"]} />
      </SplitImage>

      <CtaSection />
    </main>
  );
}
