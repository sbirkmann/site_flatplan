import Image from "next/image";
import { site } from "@/lib/site";
import { ButtonLink, CheckList, ExternalButton } from "./blocks";

const defaultPoints = [
  "ein laufender Wohnungsfinder an einem echten Projekt",
  "eine ehrliche Einschätzung, ob er für Ihr Bauvorhaben passt",
  "ein Angebot, sobald Einheiten und Ansichten klar sind",
];

/** Abschluss: helle Kontaktfläche, Text links, Bild rechts diagonal angeschnitten. */
export function CtaSection({
  id = "cta-title",
  title = "Sehen Sie den Wohnungsfinder an einem echten Projekt.",
  text = "Etwa dreißig Minuten, per Video oder bei uns in Grünwald. Wir zeigen den Finder am Bildschirm statt auf Folien und besprechen Ihr Vorhaben.",
  points = defaultPoints,
  cta = "Demo anfragen",
}: {
  id?: string;
  title?: string;
  text?: string;
  points?: readonly string[];
  cta?: string;
}) {
  return (
    <section aria-labelledby={id} className="cta-section">
      <div className="cta-grid">
        <div className="cta-copy pl-edge">
          <p className="eyebrow">Demo</p>
          <h2 id={id} className="type-section">
            {title}
          </h2>
          <p>{text}</p>
          <CheckList items={points} />
          <div className="cta-row">
            <ButtonLink href="/demo">{cta}</ButtonLink>
            <ExternalButton href={site.demoUrl}>Demo-Projekt selbst ausprobieren</ExternalButton>
            <p className="hint">kostenfrei · unverbindlich · Antwort meist am nächsten Werktag</p>
          </div>
        </div>
        <div className="cta-media">
          <Image
            src="/images/verkaufsgespraech-tablet.webp"
            alt=""
            fill
            sizes="(min-width:1024px) 45vw, 100vw"
            style={{ objectPosition: "60% center" }}
          />
        </div>
      </div>
    </section>
  );
}
