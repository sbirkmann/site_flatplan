"use client";
import Image from "next/image";
import { useState } from "react";
import { site } from "@/lib/site";
import { track } from "@/lib/track";

/** Live-Demos im Browserrahmen. Umschalter zwischen den Demo-Projekten;
    Click-to-load: Der iframe lädt erst nach Klick, bis dahin zeigt ein
    Rendering des Projekts, was kommt. */
export default function DemoFrame() {
  const demos = site.demos;
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const demo = demos[active];
  const host = demo.url.replace("https://", "");

  return (
    <div className="demo-wrap">
      <div className="demo-tabs" role="tablist" aria-label="Demo-Projekt wählen">
        {demos.map((d, i) => (
          <button
            key={d.slug}
            type="button"
            role="tab"
            aria-selected={i === active}
            className="demo-tab"
            onClick={() => {
              setActive(i);
              setLoaded(false);
            }}
          >
            <strong>{d.name}</strong>
            <span>{d.kind}</span>
          </button>
        ))}
      </div>
      <p className="demo-text">{demo.text}</p>
      <div className="browser demo-frame">
        <div className="browser-bar">
          <span className="browser-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="browser-url">{host}</span>
          <a href={demo.url} target="_blank" rel="noopener noreferrer" className="inline-link" style={{ whiteSpace: "nowrap" }}>
            In neuem Tab <span aria-hidden="true">↗</span>
          </a>
        </div>
        {loaded ? (
          <iframe key={demo.slug} src={demo.url} title={`Live-Demo ${demo.name} im flatplan.de Wohnungsfinder`} allow="fullscreen" />
        ) : (
          <button type="button" onClick={() => {
              setLoaded(true);
              track("Demo-Projekt geöffnet", { seite: "/referenzen", quelle: "Einbettung", projekt: demo.slug });
            }} className="demo-start">
            <Image src={demo.poster} alt={demo.posterAlt} fill sizes="(min-width:1024px) 70rem, 100vw" />
            <span className="play">
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="12" r="9" />
                <path d="m10 8.5 5 3.5-5 3.5v-7Z" fill="currentColor" />
              </svg>
              Demo „{demo.name}“ hier laden
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
