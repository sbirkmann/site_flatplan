"use client";
import Image from "next/image";
import { useState } from "react";
import { site } from "@/lib/site";

/** Live-Demo im Browserrahmen. Click-to-load: Der iframe lädt erst nach Klick,
    bis dahin zeigt ein Screenshot des Finders, was kommt. */
export default function DemoFrame() {
  const [loaded, setLoaded] = useState(false);
  const host = site.demoUrl.replace("https://", "");

  return (
    <div className="browser demo-frame">
      <div className="browser-bar">
        <span className="browser-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="browser-url">{host}</span>
        <a href={site.demoUrl} target="_blank" rel="noopener noreferrer" className="inline-link" style={{ whiteSpace: "nowrap" }}>
          In neuem Tab <span aria-hidden="true">↗</span>
        </a>
      </div>
      {loaded ? (
        <iframe src={site.demoUrl} title="Live-Demo des flatplan.de Wohnungsfinders" allow="fullscreen" />
      ) : (
        <button type="button" onClick={() => setLoaded(true)} className="demo-start">
          <Image
            src="/images/finder-3d-oberflaeche.webp"
            alt="Wohnungsfinder mit 3D-Ansicht eines Wohnprojekts, Filtern für Kaufpreis und Wohnfläche und Umschalter zwischen 3D-Finder und Etagenansicht"
            fill
            sizes="(min-width:1024px) 70rem, 100vw"
          />
          <span className="play">
            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="12" r="9" />
              <path d="m10 8.5 5 3.5-5 3.5v-7Z" fill="currentColor" />
            </svg>
            Live-Demo hier laden
          </span>
        </button>
      )}
    </div>
  );
}
