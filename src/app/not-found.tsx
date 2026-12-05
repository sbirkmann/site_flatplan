import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink, PageHead } from "@/components/site/blocks";

export const metadata: Metadata = { title: "Seite nicht gefunden" };

export default function NotFound() {
  return (
    <main>
      <PageHead title="Diese Seite gibt es nicht." lead="Die Adresse ist falsch geschrieben, oder die Seite ist umgezogen.">
        <div className="actions">
          <ButtonLink href="/">Zur Startseite</ButtonLink>
        </div>
        <ul style={{ marginTop: "2rem", display: "grid", gap: "0.6rem" }}>
          <li><Link href="/features" className="inline-link">Funktionen des Wohnungsfinders</Link></li>
          <li><Link href="/preise" className="inline-link">Preise und Pakete</Link></li>
          <li><Link href="/blog" className="inline-link">Ratgeber zum Neubauvertrieb</Link></li>
          <li><Link href="/kontakt" className="inline-link">Kontakt und Demo</Link></li>
        </ul>
      </PageHead>
    </main>
  );
}
