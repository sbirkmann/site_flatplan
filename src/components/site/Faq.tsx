"use client";

import { useId, useState } from "react";

import type { FaqItem } from "@/lib/faq";

/** Barrierearmes Accordion. Antworten bleiben im DOM (SEO). */
export function Faq({ items, initiallyOpen = null }: { items: readonly FaqItem[]; initiallyOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(initiallyOpen);
  const baseId = useId();
  return (
    <div className="faq">
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${baseId}-b${i}`;
        const panelId = `${baseId}-p${i}`;
        return (
          <div key={item.q} className="faq-item">
            <h3>
              <button
                id={btnId}
                type="button"
                className="faq-q"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{item.q}</span>
                <span aria-hidden="true" className="faq-icon" />
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={btnId} inert={!isOpen} className={`faq-a${isOpen ? " is-open" : ""}`}>
              <div>
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
