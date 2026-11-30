# Schreibregeln für Blogartikel (flatplan.de)

## Format

Jeder Artikel ist eine JSON-Datei `content/blog/posts/<slug>.json` nach dem Typ `Post` in `src/lib/posts.ts`.
Bild: `content/blog/images/<slug>.webp` (wird separat generiert). Im JSON steht `"image": "<slug>.webp"`.

Pflichtfelder: `slug`, `title` (H1, max. ~70 Zeichen, Hauptkeyword vorne), `seoTitle` (max. 60 Zeichen, ohne „| flatplan.de“, das hängt das Template an), `description` (140–155 Zeichen, Keyword + Nutzen + Anreiz), `date` (ISO, zwischen 2026-03-01 und 2026-11-28, über die Artikel verteilt), `category`, `keyword`, `keywords` (4–8 Nebenkeywords), `image`, `imageAlt` (beschreibend, deutsch), `intro` (2–3 Absätze, durch Leerzeile getrennt; der erste Absatz ist der Teaser unter der H1 und enthält das Hauptkeyword), `takeaways` (4–5 Punkte), `sections` (8–14 Blöcke), `faq` (4–6 Fragen), `related` (2–3 Slugs aus dem Blog-Plan), optional `cta` ({title, text}, auf das Thema zugeschnitten).

Kategorien (genau diese Schreibweise): Vorverkauf, Vertrieb, Marketing, Visualisierung, Technik, Recht, Finanzierung.

## Blocktypen in `sections`

- `{"type":"text","heading":"…","body":"…"}`: Fließtext. Absätze mit `\n\n` trennen. Listen als Zeilen mit `- `. Inline: `**fett**`, `*kursiv*`, `[Linktext](/pfad)`.
- `{"type":"list","heading":"…","intro":"…","items":["…"],"ordered":false}`
- `{"type":"checklist","heading":"…","items":["…"]}`
- `{"type":"steps","heading":"…","intro":"…","items":[{"title":"…","text":"…"}]}`
- `{"type":"table","heading":"…","intro":"…","columns":["…"],"rows":[["…"]]}`
- `{"type":"callout","tone":"info|tip|warning","title":"…","body":"…"}` (ohne heading)
- `{"type":"cards","heading":"…","items":[{"title":"…","text":"…"}]}`
- `{"type":"compare","heading":"…","left":{"title":"…","items":["…"]},"right":{"title":"…","items":["…"]}}` (links: alter Weg, rechts: besserer Weg)

Jeder Artikel nutzt mindestens 5 verschiedene Blocktypen, darunter mindestens eine Tabelle oder ein Vergleich, eine Schrittfolge oder Checkliste und eine Hinweisbox. Überschriften (`heading`) sind die H2 des Artikels und werden zum Inhaltsverzeichnis. Hauptkeyword in mindestens zwei H2 natürlich unterbringen, Nebenkeywords in weiteren.

## Länge und Tiefe

1.800–2.800 Wörter. Echte Fachtiefe für Bauträger, Projektentwickler, Vertriebsleiter und Makler im Neubau (DACH). Konkrete Abläufe, Entscheidungskriterien, typische Fehler, Checklisten. Kein Füllstoff, keine Wiederholungen.

## Inhaltliche Regeln (Pflicht)

- **Nichts erfinden.** Keine erfundenen Statistiken, Studien, Prozentwerte, Kundennamen, Zitate oder Erfolgsgeschichten. Allgemein bekannte Fakten (z. B. MaBV-Ratenplan nach § 3 Abs. 2 MaBV, DSGVO-Grundsätze, Double-Opt-in, OpenImmo als Standard) dürfen genannt werden, Rechtliches immer sachlich und mit Hinweis, dass es keine Rechtsberatung ist. Beispielrechnungen sind erlaubt, wenn sie klar als Beispiel gekennzeichnet sind („Beispiel: …“) und plausible runde Werte verwenden.
- Bankanforderungen an Vorverkaufsquoten nur qualitativ oder als „häufig genannte Spanne“ formulieren, nicht als feste Regel.
- flatplan.de nur mit belegten Funktionen erwähnen: Wohnungen auf der Fassade/3D-Ansicht anklicken, Live-Status frei/reserviert/verkauft, Etagenplan, Grundriss, 360°-Rundgang, Sonnenstand-Simulation, Filter und Merkliste, Anfragen mit Wohnungsnummer, Exposé nach Double-Opt-in, Suchagent und Preis-Alarm, Besichtigungstermine mit Kalenderdatei, QR-Code je Projekt und Wohnung, UTM-Auswertung, Messung ohne Cookie-Banner und ohne IP-Speicherung, Dashboard mit Rollen, Änderungsprotokoll, Zwei-Faktor-Anmeldung, tägliche Sicherung, Hosting in Deutschland, CRM-Anbindung optional (onOffice, Propstack, Flowfact), Webhook, lesende REST-API, OpenImmo-Export, Preisliste als CSV/Excel, Warteliste mit Countdown, Einbettung per iframe oder eigene Domain, 3D-Modelle und Renderings von der Immowoo Group. Nichts darüber hinaus.
- Produktbezug dezent: Der Artikel muss auch ohne flatplan.de nützlich sein. Höchstens 2–3 Erwähnungen, plus 3–5 interne Links auf passende Produktseiten (/funktionen/3d-grundrisse, /funktionen/lead-generierung, /funktionen/pdf-expose, /funktionen/integrationen, /branchen/bautraeger, /branchen/immobilienmakler, /branchen/projektentwicklung, /use-cases/neubauvertrieb, /use-cases/virtuelle-besichtigung, /preise, /features) und 1–3 Links auf andere Blogartikel (`/blog/<slug>`), nur auf Slugs aus dem Blog-Plan.
- Externe Links nur auf seriöse Primärquellen (z. B. gesetze-im-internet.de, openimmo.de, dsgvo-gesetz.de), sparsam und nur wenn sicher erreichbar.

## Sprache

Deutsch, Sie-Form, klar, sachlich, konkret, aktiv formuliert. Kurze Absätze (2–4 Sätze). Keine Marketing-Floskeln („revolutionär“, „im Handumdrehen“, „Game-Changer“), keine Gedankenstrich-Ketten (Halbgeviertstrich „–“ sparsam, nie „—“), keine Emojis, keine nummerierten Abschnittsmarker. Fachbegriffe beim ersten Auftreten kurz erklären. Korrekte deutsche Typografie („…“-Anführungszeichen, geschützte Leerzeichen sind nicht nötig).

## JSON

Gültiges JSON (UTF-8, doppelte Anführungszeichen, keine Kommentare, keine abschließenden Kommas). Innerhalb von Strings deutsche Anführungszeichen „…“ verwenden, keine unescaped `"`. Nach dem Schreiben jede Datei mit `python3 -c "import json,sys;json.load(open(sys.argv[1]))" datei` prüfen.
