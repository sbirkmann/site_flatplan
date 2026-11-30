import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

type Variant = "primary" | "secondary" | "text";

export function btnClass(variant: Variant = "primary", extra = "") {
  return `btn btn-${variant}${extra ? ` ${extra}` : ""}`;
}

/** Interner Link als Button. Primär- und Textvariante tragen einen Pfeil. */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link href={href} className={btnClass(variant, className)}>
      {children}
      {variant !== "secondary" ? (
        <span aria-hidden="true" className="arrow-nudge">
          →
        </span>
      ) : null}
    </Link>
  );
}

/** Externer Link (neuer Tab), mit ↗ als Hinweis. */
export function ExternalButton({
  href,
  children,
  variant = "secondary",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={btnClass(variant)}>
      {children}
      <span aria-hidden="true" className="arrow-up">
        ↗
      </span>
      <span className="sr-only"> (öffnet in neuem Tab)</span>
    </a>
  );
}

export function Section({
  children,
  tone = "white",
  id,
  labelledBy,
  tight = false,
}: {
  children: ReactNode;
  tone?: "white" | "page" | "soft";
  id?: string;
  labelledBy?: string;
  tight?: boolean;
}) {
  const cls = ["section", tone !== "white" ? `tone-${tone}` : "", tight ? "tight" : ""].filter(Boolean).join(" ");
  return (
    <section id={id} aria-labelledby={labelledBy} className={cls}>
      <div className="container">{children}</div>
    </section>
  );
}

/** Kopf einer Sektion: Eyebrow + Überschrift links, optional Text oder Link rechts. */
export function PanelHead({
  id,
  eyebrow,
  title,
  aside,
}: {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <div className="panel-head">
      <div>
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h2 id={id} className="type-section">
          {title}
        </h2>
      </div>
      {aside ? <div className="aside">{aside}</div> : null}
    </div>
  );
}

export function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3 8.5 3 3 7-7" />
    </svg>
  );
}

export function CheckList({ items, className = "" }: { items: readonly ReactNode[]; className?: string }) {
  return (
    <ul className={`check-list ${className}`}>
      {items.map((item, i) => (
        <li key={i}>
          <CheckIcon />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Bildkarte: Bild oben, Titel, Text, Pfeil. */
export function ServiceCard({
  title,
  text,
  image,
  imageAlt = "",
  href,
}: {
  title: string;
  text: string;
  image: string;
  imageAlt?: string;
  href: string;
}) {
  return (
    <Link href={href} className="card service-card reveal">
      <div className="media">
        <Image src={image} alt={imageAlt} fill sizes="(min-width:1024px) 24vw, (min-width:640px) 45vw, 100vw" />
      </div>
      <div className="body">
        <h3 className="type-card">{title}</h3>
        <p>{text}</p>
        <span aria-hidden="true" className="go arrow-nudge">
          →
        </span>
      </div>
    </Link>
  );
}

/** Karte mit Icon-Kreis, Titel und Text. */
export function IconCard({ icon, title, text, children }: { icon: ReactNode; title: string; text?: string; children?: ReactNode }) {
  return (
    <article className="card icon-card reveal">
      <span aria-hidden="true" className="icon-dot">
        {icon}
      </span>
      <h3 className="type-card">{title}</h3>
      {text ? <p>{text}</p> : null}
      {children}
    </article>
  );
}

/** Liste mit Icon-Kreis und Trennlinien. */
export function PointList({ items }: { items: readonly { icon: ReactNode; title: string; text: ReactNode }[] }) {
  return (
    <ul className="point-list">
      {items.map((p) => (
        <li key={p.title} className="reveal">
          <span aria-hidden="true" className="icon-dot">
            {p.icon}
          </span>
          <div>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Prozess: Kreise mit Schrittnummer, verbunden durch eine Linie. */
export function StepRail({ steps }: { steps: readonly { title: string; text: string }[] }) {
  return (
    <ol className="step-rail" style={{ "--n": steps.length } as CSSProperties}>
      {steps.map((s, i) => (
        <li key={s.title} className="reveal">
          <span className="step-dot" aria-hidden="true">
            <strong style={{ fontFamily: "var(--font-head)", fontSize: "0.95rem" }}>{i + 1}</strong>
          </span>
          <span className="step-text">
            <strong>{s.title}</strong>
            <span>{s.text}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

/** Vollbreite Text/Bild-Sektion mit diagonaler Bildkante. */
export function SplitImage({
  id,
  eyebrow,
  title,
  children,
  image,
  imageAlt = "",
  reverse = false,
  tone = "white",
  objectPosition = "center",
}: {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
  image: string;
  imageAlt?: string;
  reverse?: boolean;
  tone?: "white" | "page" | "soft";
  objectPosition?: string;
}) {
  return (
    <section aria-labelledby={id} className={`split-image${reverse ? " reverse" : ""}${tone !== "white" ? ` tone-${tone}` : ""}`}>
      <div className="split-image-grid">
        <div className={`split-image-copy ${reverse ? "pr-edge" : "pl-edge"}`}>
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h2 id={id} className="type-section">
            {title}
          </h2>
          <div className="copy">{children}</div>
        </div>
        <div className="split-image-media">
          <Image src={image} alt={imageAlt} fill sizes="(min-width:1024px) 48vw, 100vw" style={{ objectPosition }} />
        </div>
      </div>
    </section>
  );
}

/** Zeile mit Vorschaubild, Titel, Untertitel und Pfeil. */
export function ThumbRow({
  image,
  title,
  sub,
  text,
  href,
}: {
  image: string;
  title: string;
  sub?: string;
  text?: string;
  href: string;
}) {
  return (
    <Link href={href} className="card thumb-row reveal">
      <span className="thumb">
        <Image src={image} alt="" fill sizes="(min-width:640px) 12rem, 100vw" />
      </span>
      <span className="txt">
        <strong>{title}</strong>
        {sub ? <span className="sub">{sub}</span> : null}
        {text ? <p>{text}</p> : null}
      </span>
      <span aria-hidden="true" className="go arrow-nudge">
        →
      </span>
    </Link>
  );
}

/** Abgesetzte Markenkarte mit Häkchenliste. */
export function BrandCard({
  id,
  eyebrow,
  title,
  items,
  children,
}: {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  items: readonly string[];
  children?: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="section tight" style={{ borderTop: 0 }}>
      <div className="container">
        <div className="brand-card">
          <div>
            {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
            <h2 id={id} className="type-section">
              {title}
            </h2>
            {children ? <p>{children}</p> : null}
          </div>
          <CheckList items={items} />
        </div>
      </div>
    </section>
  );
}

/** Belegte Fakten statt erfundener Kennzahlen. */
export function FactRow({ items }: { items: readonly { value: string; text: string }[] }) {
  return (
    <dl className="fact-row">
      {items.map((f) => (
        <div key={f.value}>
          <dt>{f.value}</dt>
          <dd>{f.text}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Produktbild im Browserrahmen. */
export function BrowserShot({ src, alt, url = "ihr-projekt.de/wohnungen" }: { src: string; alt: string; url?: string }) {
  return (
    <div className="browser reveal">
      <div className="browser-bar" aria-hidden="true">
        <span className="browser-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="browser-url">{url}</span>
      </div>
      <div className="browser-body">
        <Image src={src} alt={alt} width={1600} height={900} sizes="(min-width:1024px) 60vw, 100vw" />
      </div>
    </div>
  );
}

export function Crumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Brotkrumen" className="crumbs">
      {items.map((c, i) => (
        <span key={c.name} style={{ display: "inline-flex", gap: "0.4rem", alignItems: "center" }}>
          {c.href ? <Link href={c.href}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
          {i < items.length - 1 ? <span aria-hidden="true">/</span> : null}
        </span>
      ))}
    </nav>
  );
}

/** Einfacher Seitenkopf für Text- und Rechtsseiten. */
export function PageHead({ title, lead, crumbs, children }: { title: string; lead?: ReactNode; crumbs?: { name: string; href?: string }[]; children?: ReactNode }) {
  return (
    <section className="page-head">
      <div className="container">
        {crumbs ? <Crumbs items={crumbs} /> : null}
        <h1 className="type-hero-md">{title}</h1>
        {lead ? <p className="type-lead">{lead}</p> : null}
        {children}
      </div>
    </section>
  );
}
