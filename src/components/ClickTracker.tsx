"use client";
import { useEffect } from "react";
import { track } from "@/lib/track";

/** Misst Klicks auf Demo-CTAs und das Demo-Projekt per Plausible-Event (ohne Cookies). */
export default function ClickTracker() {
  useEffect(() => {
    function onClick(ev: MouseEvent) {
      const a = (ev.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const seite = window.location.pathname;
      if (/^https:\/\/app2\.flatplan\.de\/viewer\/demo-/.test(href)) {
        track("Demo-Projekt geöffnet", { seite, quelle: "Link" });
      } else if (href === "/demo" || href.startsWith("/demo?") || (href === "/kontakt" && /Demo anfragen/.test(a.textContent ?? ""))) {
        track("CTA Demo geklickt", { seite });
      }
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
