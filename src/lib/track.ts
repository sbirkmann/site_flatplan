/** Plausible-Custom-Events (cookielos). Ohne geladenes Script passiert nichts. */
type Plausible = ((event: string, options?: { props?: Record<string, string> }) => void) & { q?: unknown[] };

export type TrackEvent = "Demo angefragt" | "Kontakt gesendet" | "Demo-Projekt geöffnet" | "CTA Demo geklickt";

export function track(event: TrackEvent, props?: Record<string, string>) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { plausible?: Plausible };
  if (!w.plausible) {
    const queue: Plausible = function (...args: unknown[]) {
      (queue.q = queue.q || []).push(args);
    } as Plausible;
    w.plausible = queue;
  }
  w.plausible(event, props ? { props } : undefined);
}
