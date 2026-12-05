import { getImageProps } from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { Crumbs } from "./blocks";

export type StageCard = { title: string; text?: string; icon?: ReactNode };

const EMPTY = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
const OFFSETS = ["3.5rem", "2.9rem", "0rem"];
const WIDTHS = ["17.9rem", "16.9rem", "16.2rem"];

/**
 * Seiten-Hero: Text links, rechts eine helle Bühne mit Szenenbild,
 * davor bis zu drei versetzte Karten, verbunden durch eine Linie.
 */
export function StageHero({
  id,
  eyebrow,
  title,
  lead,
  actions,
  scene,
  sceneAlt,
  cards = [],
  badge,
  crumbs,
  size = "md",
  scenePosition = "center",
}: {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  actions?: ReactNode;
  scene: string;
  sceneAlt: string;
  cards?: StageCard[];
  badge?: ReactNode;
  crumbs?: { name: string; href?: string }[];
  size?: "lg" | "md";
  scenePosition?: string;
}) {
  const shown = cards.slice(0, 3);
  // Zwei Bildplätze (Desktop/mobil): <picture> verhindert, dass das ausgeblendete Bild geladen wird.
  const desktop = getImageProps({ src: scene, alt: "", fill: true, sizes: "64vw", loading: "eager", fetchPriority: "high" }).props;
  const mobile = getImageProps({ src: scene, alt: sceneAlt, fill: true, sizes: "(min-width:768px) 48rem, 100vw", loading: "eager", fetchPriority: "high" }).props;
  return (
    <section aria-labelledby={id} className="stage-hero">
      <div className="stage-bg" aria-hidden="true">
        <picture>
          <source media="(max-width: 1279px)" srcSet={EMPTY} />
          <img {...desktop} alt="" className="stage-img" style={{ ...desktop.style, objectPosition: scenePosition }} />
        </picture>
      </div>
      <div className="container stage-grid">
        <div className="stage-copy">
          {crumbs ? <Crumbs items={crumbs} /> : null}
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h1 id={id} className={size === "lg" ? "type-hero" : "type-hero-md"}>
            {title}
          </h1>
          {lead ? <div className="stage-lead stack">{lead}</div> : null}
          {actions ? <div className="actions">{actions}</div> : null}
        </div>
        <div className="stage-media">
          <div className="stage-mobile-img">
            <picture>
              <source media="(min-width: 1280px)" srcSet={EMPTY} />
              <img {...mobile} alt={sceneAlt} style={{ ...mobile.style, objectPosition: scenePosition }} />
            </picture>
          </div>
          <span className="sr-only">{sceneAlt}</span>
          {shown.length ? (
            <ol className="stage-cards">
              {shown.map((c, i) => (
                <li key={c.title} style={{ "--off": OFFSETS[i], "--w": WIDTHS[i] } as CSSProperties}>
                  <div className="stage-card">
                    {c.icon ? (
                      <span className="ico" aria-hidden="true">
                        {c.icon}
                      </span>
                    ) : null}
                    <span>
                      <strong>{c.title}</strong>
                      {c.text ? <span className="t">{c.text}</span> : null}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          ) : null}
          {badge}
        </div>
      </div>
    </section>
  );
}

export function HeroStrip({ items }: { items: { title: string; text: string; icon: ReactNode }[] }) {
  return (
    <div className="hero-strip">
      <ul className="container">
        {items.map((s) => (
          <li key={s.title}>
            {s.icon}
            <span>
              <strong>{s.title}</strong>
              <span>{s.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
