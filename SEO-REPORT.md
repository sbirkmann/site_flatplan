# SEO-Report flatplan.de (05.12.2026)

Status-Kürzel: **[T]** implementiert und getestet · **[E]** empfohlen · **[N]** mangels Zugang nicht prüfbar.

## Ursprünglicher Zustand
Next.js 16.2.1, App Router, 60 indexierbare URLs (20 Seiten, 40 Ratgeber). Bereits gut: eigene Titles und Descriptions, Canonicals, Sitemap, robots.txt, JSON-LD, Server-Rendering, 63 interne Links ohne Fehler, Google-Verifizierung als Meta-Tag.

## Gefundene Probleme
1. Open-Graph-/Twitter-Bild fehlte auf allen 20 Nicht-Blog-Seiten.
2. Hero-Bild: auf Mobil wurde das ausgeblendete Desktop-Bild vorgeladen, das sichtbare LCP-Bild lazy geladen.
3. `www.flatplan.de` lieferte ein ungültiges Zertifikat (Traefik-Standardzertifikat).
4. 404-Seite war die englische Next.js-Standardseite.
5. Kontrast der Status-Chips auf der Startseite zu niedrig.
6. Startseiten-Karte „Sonnenstand“ verlinkte auf die 3D-Grundriss-Seite.
7. Titel von `/funktionen/sonnenstand` und dem Sonnenstand-Ratgeber fast identisch (Kannibalisierung).
8. Viele Titles durch das Marken-Suffix über 60 Zeichen.
9. Keine Sicherheits-Header, `x-powered-by` aktiv.
10. Ungenutzte Abhängigkeit `framer-motion`, veraltetes `package-lock.json`.

## Durchgeführt [T]
- Standard-Social-Bild (1200×630) plus `images` in Open Graph und Twitter über `pageMetadata`.
- Titel-Suffix nur noch, wenn der Titel in 60 Zeichen passt.
- Hero je Breakpoint per `<picture>`: nur das sichtbare Bild, eager mit hoher Priorität. AVIF/WebP aktiviert.
- Deutsche 404-Seite (Status 404, noindex).
- Kontrast korrigiert, interner Link und Blog-seoTitle korrigiert.
- `llms.txt` (experimentell, kein Rankingfaktor).
- Sicherheits-Header, Weiterleitung www → Apex (308), `www` als Domain in Coolify ergänzt.
- Organization-Logo, Breadcrumb-URLs aus zentraler Konfiguration, JSON-LD gegen `<` abgesichert, globale Meta-Keywords entfernt.
- Apple-Touch-Icon, `lastmod` für /blog.
- pnpm 11.11.0 (Standard), `framer-motion` und `package-lock.json` entfernt.

robots.txt unverändert: alle Crawler inklusive Such- und KI-Crawler erlaubt, `/api/` gesperrt. An Trainingsfreigaben wurde nichts geändert.

## Geänderte Dateien
`next.config.ts`, `package.json`, `pnpm-lock.yaml`, `package-lock.json` (entfernt), `src/lib/site.ts`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/sitemap.ts`, `src/app/globals.css`, `src/app/blog/[slug]/page.tsx`, `src/components/JsonLd.tsx`, `src/components/site/StageHero.tsx`, `src/app/not-found.tsx`, `src/app/llms.txt/route.ts`, `src/app/apple-icon.png`, `public/images/og-flatplan.jpg`, `content/blog/posts/sonnenstand-simulation-wohnung.json`.

## Keyword-Strategie
Zielgruppen: Bauträger, Projektentwickler, Neubau-Makler (DACH). Produktseiten decken kommerzielle Suchanfragen ab, der Ratgeber die informationellen. Marke: „flatplan“, „flatplan wohnungsfinder“. Kein lokaler Schwerpunkt, daher keine Stadtseiten. Keine Suchvolumina erhoben (kein Zugang). Details: `docs/seo/keyword-analyse.md`.

| Seite | Hauptkeyword | Sekundär | Intention |
|---|---|---|---|
| / | interaktiver wohnungsfinder (neubau) | wohnungsfinder software, wohnung auf fassade wählen | transaktional + Marke |
| /features | wohnungsfinder software funktionen | live-status immobilien | kommerziell |
| /funktionen/3d-grundrisse | 3d grundriss online neubau | interaktiver etagenplan | kommerziell |
| /funktionen/lead-generierung | leads bauträger wohnungsnummer | exposé-gate, suchagent | kommerziell |
| /funktionen/pdf-expose | exposé generator neubau | preisliste, qr-code bauzaun | kommerziell |
| /funktionen/integrationen | crm anbindung neubauvertrieb | onoffice, propstack, flowfact, openimmo | kommerziell |
| /funktionen/sonnenstand | sonnenstand simulation software neubau | schattenwurf wohnung | kommerziell |
| /branchen/bautraeger | vertriebssoftware bauträger | vorverkaufsquote | kommerziell |
| /branchen/immobilienmakler | neubauprojekt vermarkten makler | makler neubau software | kommerziell |
| /branchen/projektentwicklung | software projektentwickler vertrieb | quartier, bauabschnitte | kommerziell |
| /use-cases/neubauvertrieb | neubau vorverkauf digital | einführung, ablauf | kommerziell |
| /use-cases/virtuelle-besichtigung | virtueller rundgang neubau (Angebot) | 360° vor fertigstellung | kommerziell |
| /preise | wohnungsfinder kosten | preise, pakete | transaktional |
| /referenzen | wohnungsfinder beispiele | referenzen | Vertrauen |
| /vorteile | wohnungsfinder vorteile | dsgvo, hosting deutschland | kommerziell |
| /faq | wohnungsfinder fragen | technik, datenschutz | informationell |
| /wissen/glossar | begriffe neubauvertrieb | mabv, openimmo, we | informationell |
| /blog | ratgeber neubauvertrieb |  | informationell |
| /ueber-uns | immowoo group flatplan | grünwald | Marke |
| /kontakt | wohnungsfinder demo anfragen |  | transaktional |

### Ratgeber
| URL | Keyword |
|---|---|
| /blog/3d-grundriss-erstellen | 3d grundriss erstellen |
| /blog/3d-visualisierung-neubau-kosten | 3d visualisierung neubau |
| /blog/barrierefreiheit-immobilien-website | barrierefreiheit immobilien website |
| /blog/baubeschreibung-verstaendlich | baubeschreibung neubau |
| /blog/bautraegerfinanzierung-grundlagen | bauträgerfinanzierung |
| /blog/bautraegervertrag-ablauf-notar | bauträgervertrag ablauf |
| /blog/besichtigung-digital-organisieren | besichtigung neubau organisieren |
| /blog/cookie-banner-vermeiden-messung | webanalyse ohne cookie banner |
| /blog/crm-integration-neubauvertrieb | crm neubauvertrieb |
| /blog/digitaler-bauzaun-qr-marketing | bauzaun marketing |
| /blog/double-opt-in-expose | double opt in exposé |
| /blog/dsgvo-immobilienmarketing | dsgvo immobilienmarketing |
| /blog/etagenplan-online-darstellen | etagenplan wohnungen |
| /blog/expose-neubau-erstellen | exposé neubau |
| /blog/hosting-deutschland-immobilien-software | hosting deutschland dsgvo |
| /blog/immobilienportale-neubau-projektinsertion | neubauprojekt inserieren |
| /blog/interaktiver-wohnungsfinder-was-ist-das | interaktiver wohnungsfinder |
| /blog/kapitalanleger-neubau-ansprechen | neubau kapitalanlage vermarkten |
| /blog/ki-immobilienvertrieb-mcp | ki immobilienvertrieb |
| /blog/lead-qualitaet-verdoppeln | lead qualität immobilien |
| /blog/mabv-ratenplan-erklaert | mabv ratenplan |
| /blog/makler-neubauvertrieb-zusammenarbeit | makler neubauvertrieb |
| /blog/neubau-kampagnen-utm-tracking | utm tracking immobilien |
| /blog/neubau-restvermarktung | restvermarktung neubau |
| /blog/neubau-vermarkten-leitfaden | neubau vermarkten |
| /blog/neubau-vertriebskennzahlen | vertriebskennzahlen immobilien |
| /blog/openimmo-schnittstelle-erklaert | openimmo schnittstelle |
| /blog/pdf-preisliste-ersetzen | preisliste neubau |
| /blog/preisstrategie-neubau | preisstrategie neubau |
| /blog/projektentwicklung-vertriebsplanung | vertriebsplanung projektentwicklung |
| /blog/projektwebseite-neubau | projektwebseite neubau |
| /blog/reservierung-neubauwohnung-ablauf | reservierung neubauwohnung |
| /blog/sonnenstand-simulation-wohnung | sonnenstand simulation |
| /blog/suchagent-neubau-nachruecker | suchagent immobilien |
| /blog/vertriebsbuero-touchscreen-neubau | verkaufsbüro neubau |
| /blog/virtueller-rundgang-neubau | virtueller rundgang neubau |
| /blog/vorverkaufsquote-steigern | vorverkaufsquote steigern |
| /blog/warteliste-launch-strategie | warteliste neubau |
| /blog/wohnungsfinder-anbieter-vergleich | wohnungsfinder anbieter |
| /blog/wohnungsfinder-einbinden-website | wohnungsfinder einbinden |

## Metadaten und Schema je Seite
Alle Seiten zusätzlich: Organization, WebSite. Impressum und Datenschutz stehen bewusst auf noindex.

| URL | Title | Description | Schema |
|---|---|---|---|
| / | Interaktiver Wohnungsfinder für den Neubau \| flatplan.de | Interaktiver Wohnungsfinder: Wohnungen auf der Fassade wählen, Live-Status, Grundriss, 360° und Anfragen mit Wohnungsnummer. Für Bauträger und Makler. | SoftwareApplication, FAQPage |
| /features | Wohnungsfinder-Software: alle Funktionen \| flatplan.de | Fassade, Etagenplan, 3D-Grundriss, 360°-Rundgang, Sonnenstand, Exposé, Suchagent, QR je Wohnung, Dashboard. Alle Funktionen im Überblick. | BreadcrumbList, FAQPage |
| /funktionen/3d-grundrisse | 3D-Grundrisse online für Neubauwohnungen \| flatplan.de | 3D-Grundrisse und 360°-Rundgänge je Wohnung, direkt im Wohnungsfinder. Modelle und Renderings von Immowoo. Ideal, wenn noch nichts gebaut ist. | BreadcrumbList, FAQPage |
| /funktionen/lead-generierung | Leads mit Wohnungsnummer für Bauträger \| flatplan.de | Jede Anfrage trägt die Wohnungsnummer. QR-Code je Wohnung am Bauzaun, UTM-Auswertung, Suchagent für vergebene Einheiten. Messung ohne Cookie-Banner. | BreadcrumbList, FAQPage |
| /funktionen/pdf-expose | Exposé-Generator für Neubauwohnungen \| flatplan.de | Exposé je Wohnung mit aktuellem Preis und Status, Versand nach Double-Opt-in. Schluss mit veralteten PDF-Preislisten. | BreadcrumbList, FAQPage |
| /funktionen/integrationen | CRM-Anbindung: onOffice, Propstack, Flowfact \| flatplan.de | Anfragen und Status optional mit onOffice, Propstack oder Flowfact verbinden, OpenImmo-Export an Portale. So bleibt Ihr Bestand an einer Stelle. | BreadcrumbList, FAQPage |
| /funktionen/sonnenstand | Sonnenstand-Simulation für Neubauprojekte \| flatplan.de | Sonnenstand und Schattenwurf je Wohnung zeigen, bevor gebaut ist: Uhrzeit und Jahreszeit einstellen, Licht auf Fassade und Loggia sehen. Teil des Wohnungsfinders. | BreadcrumbList, FAQPage |
| /branchen/bautraeger | Vertriebssoftware für Bauträger: Wohnungsfinder | Schneller zur Vorverkaufsquote: Wohnungen live auf der Fassade, Anfragen mit WE-Nummer, Reporting für Geschäftsführung und Bank. Demo anfragen. | BreadcrumbList, FAQPage |
| /branchen/immobilienmakler | Neubauprojekte als Makler digital vermarkten \| flatplan.de | Für Makler im Neubau: ein Wohnungsfinder je Projekt, Status für alle Partner gleich, Anfragen direkt ins CRM. Kein Doppelreservieren mehr. | BreadcrumbList, FAQPage |
| /branchen/projektentwicklung | Software für Projektentwickler im Vertrieb \| flatplan.de | Vom Wohnungsmix bis zur letzten Einheit: Nachfrage je Wohnung messen, Status live, Dashboard für Steuerung und Finanzierer. | BreadcrumbList, FAQPage |
| /use-cases/neubauvertrieb | Neubau-Vorverkauf digital: Software für den Vertrieb | Vorverkauf ohne PDF-Preisliste: Status einmal pflegen, überall live. Warteliste, Reservierung, Exposé und Auswertung in einem Ablauf. | BreadcrumbList, FAQPage |
| /use-cases/virtuelle-besichtigung | Virtueller Rundgang im Neubau – vor Fertigstellung | Besichtigen, bevor gebaut ist: 360°-Rundgang, 3D-Grundriss und Sonnenstand je Wohnung. Eine Alternative zur teuren Musterwohnung. | BreadcrumbList, FAQPage |
| /preise | Wohnungsfinder Preise und Pakete \| flatplan.de | Was ein Wohnungsfinder je Bauvorhaben kostet und was enthalten ist: Modell, Funktionen, Hosting, Support. Angebot für Ihr Projekt anfragen. | BreadcrumbList, FAQPage |
| /referenzen | Wohnungsfinder Beispiele und Referenzen \| flatplan.de | Projekte mit dem flatplan-Wohnungsfinder ansehen und die Live-Demo selbst ausprobieren: Bauträger, Sparkassen-Vertrieb und Maklerbüro im Neubau-Vorverkauf. | BreadcrumbList |
| /vorteile | Vorteile: Live-Status, DSGVO, Hosting in Deutschland | Was flatplan von PDF-Preislisten und Portal-Inseraten unterscheidet: Live-Status, Anfragen mit WE-Nummer, Hosting in DE, Messung ohne Cookie-Banner. | BreadcrumbList, FAQPage |
| /faq | Häufige Fragen zum Wohnungsfinder \| flatplan.de | Antworten zu Einbindung, Datenpflege, CRM-Anbindung, Datenschutz, Hosting, Kosten und Ablauf des Wohnungsfinders für den Neubau-Vorverkauf. | FAQPage, BreadcrumbList |
| /blog | Blog Neubauvertrieb: Ratgeber für Bauträger \| flatplan.de | Ratgeber zum Neubau-Vorverkauf: Vorverkaufsquote, Reservierung, MaBV, Bauzaun-Marketing, CRM, OpenImmo und Datenschutz für Bauträger und Makler. | Blog, BreadcrumbList |
| /wissen/glossar | Glossar Neubauvertrieb: Begriffe erklärt \| flatplan.de | Vorverkaufsquote, MaBV, WE-Nummer, OpenImmo, Double-Opt-in und mehr: die wichtigsten Begriffe im Neubauvertrieb kurz erklärt. | DefinedTermSet, BreadcrumbList |
| /ueber-uns | Über uns: Immowoo Group GmbH, Grünwald \| flatplan.de | Die Immowoo Group GmbH in Grünwald baut den Wohnungsfinder für den Neubau-Vorverkauf: 3D-Modelle, Renderings, Grundrisse, Software und Betrieb, mit Hosting in Deutschland. | AboutPage, BreadcrumbList |
| /kontakt | Kontakt: Demo des Wohnungsfinders anfragen \| flatplan.de | Demo des Wohnungsfinders anfragen: etwa 30 Minuten per Video oder in Grünwald, an einem laufenden Projekt. Telefon, E-Mail oder Formular, Antwort meist am nächsten Werktag. | ContactPage, BreadcrumbList |
| /blog/barrierefreiheit-immobilien-website | Barrierefreiheit Immobilien-Website: BFSG im Vertrieb | Barrierefreiheit auf der Immobilien-Website: wen das BFSG betrifft, typische Barrieren bei Wohnungsfindern und wie Listen, Formulare, Kontraste gelingen. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/kapitalanleger-neubau-ansprechen | Neubau als Kapitalanlage vermarkten: Leitfaden \| flatplan.de | Neubau als Kapitalanlage vermarkten: welche Daten Anleger erwarten, wie Sie Mietansätze belegen, Filter nutzen und ohne Renditeversprechen kommunizieren. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/projektwebseite-neubau | Projektwebseite Neubau: Aufbau, Inhalte, Pflichten | Projektwebseite fürs Neubauprojekt: Fragen, die sie beantworten muss, Struktur, Wohnungsfinder, Pflichtangaben, Ladezeit, Mobilnutzung und Messung. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/3d-visualisierung-neubau-kosten | 3D-Visualisierung Neubau: Umfang, Einsatz, Kosten | 3D-Visualisierung im Neubau: Außen-, Innen- und Luftbild-Renderings, 3D-Modell für den Wohnungsfinder, Einsatzorte und was die Kosten treibt. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/digitaler-bauzaun-qr-marketing | Bauzaun-Marketing mit QR-Code für Neubauprojekte | Bauzaun-Marketing mit QR-Code: Gestaltung, Platzierung, QR-Code je Wohnung, Messung per UTM und Datenschutz. Mit Varianten und Checkliste für Bauträger. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/wohnungsfinder-einbinden-website | Wohnungsfinder einbinden: iframe, Subdomain oder Link | Wohnungsfinder einbinden: iframe, Subdomain oder Link im Vergleich, mit Folgen für SEO, Ladezeit, Tracking und Datenschutz. Inklusive Anleitung. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/bautraegerfinanzierung-grundlagen | Bauträgerfinanzierung: Eigenkapital, Vorverkauf, Bank | Bauträgerfinanzierung erklärt: Bausteine, Eigenkapital, Vorverkaufsquote, Auszahlung nach Baufortschritt und welche Nachweise Banken oft verlangen. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/neubau-vermarkten-leitfaden | Neubau vermarkten: Leitfaden für Bauträger \| flatplan.de | Neubau vermarkten in allen Phasen: Projektname, Projektwebseite, Kanäle, Warteliste, Vertrieb mit Live-Status und Restvermarktung. Leitfaden für Bauträger. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/sonnenstand-simulation-wohnung | Besonnung von Neubauwohnungen: was Käufer wissen wollen | Eine Sonnenstand-Simulation zeigt Besonnung und Schattenwurf jeder Wohnung vor Baubeginn. Was sie leistet, wo ihre Grenzen liegen und wie Sie sie nutzen. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/openimmo-schnittstelle-erklaert | OpenImmo-Schnittstelle: Neubau-Export auf Portale | OpenImmo-Schnittstelle verständlich erklärt: Aufbau der XML, Neubauprojekt und Einheiten, Bilder, Statusänderungen und typische Fehler beim Portal-Export. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/neubau-vertriebskennzahlen | Vertriebskennzahlen Immobilien: KPIs im Neubauvertrieb | Vertriebskennzahlen für Immobilien im Neubau: Trichter, KPIs je Wohnung und Kanal, Frühindikatoren und eine Vorlage für Ihr wöchentliches Dashboard. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/projektentwicklung-vertriebsplanung | Vertriebsplanung Projektentwicklung: Mix bis Abverkauf | Vertriebsplanung in der Projektentwicklung: Wohnungsmix, Phasen, Kennzahlen, Nachfragesignale und Restvermarktung, mit Reporting für Bank und GF. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/wohnungsfinder-anbieter-vergleich | Wohnungsfinder-Anbieter im Vergleich: Kriterien | Wohnungsfinder-Anbieter vergleichen: Agentur, Plattform oder CRM-Modul, Kosten, Statuspflege, Hosting und Schnittstellen. Mit Fragenkatalog zur Auswahl. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/crm-integration-neubauvertrieb | CRM im Neubauvertrieb: onOffice, Propstack, Flowfact | CRM im Neubauvertrieb richtig anbinden: Aufgabenteilung mit dem Wohnungsfinder, Datenfluss, Status-Führung, mehrere Partner und eine Checkliste. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/3d-grundriss-erstellen | 3D-Grundriss erstellen lassen: Ablauf und Daten | 3D-Grundriss erstellen lassen für den Neubau: welche Varianten es gibt, welche Pläne nötig sind und wie Sie Grundrisse in Exposé und Wohnungsfinder nutzen. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/neubau-restvermarktung | Restvermarktung im Neubau: die letzten Wohnungen verkaufen | Restvermarktung im Neubau: warum die letzten Wohnungen liegen bleiben, wie Daten die Ursache zeigen und wie Sie mit Preis und Zielgruppe nachsteuern. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/makler-neubauvertrieb-zusammenarbeit | Makler im Neubauvertrieb: Zusammenarbeit ohne Konflikte | Makler im Neubauvertrieb: Vertriebsmodelle, Reservierungsregeln, Provision und Reporting, damit Bauträger und Partner ohne Doppelvergabe arbeiten. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/besichtigung-digital-organisieren | Besichtigung Neubau organisieren: ohne Musterwohnung | Besichtigung im Neubau organisieren, wenn noch nichts steht: digitale Vorqualifizierung, Termine mit Wohnungsnummer, Verkaufsbüro und Nachbereitung. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/interaktiver-wohnungsfinder-was-ist-das | Interaktiver Wohnungsfinder: Funktionen und Auswahl | Was ist ein interaktiver Wohnungsfinder? Definition, Einstieg über Fassade oder Lageplan, Pflichtfunktionen, individuell oder SaaS und Fragen an Anbieter. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/baubeschreibung-verstaendlich | Baubeschreibung Neubau: verständlich und vollständig | Die Baubeschreibung im Neubau entscheidet über Vertrauen und Rückfragen. So erfüllen Sie die Pflichtangaben und machen die Ausstattung online verständlich. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/vertriebsbuero-touchscreen-neubau | Verkaufsbüro Neubau: Touchscreen, Modell, Musterwohnung | Verkaufsbüro im Neubau planen: Architekturmodell, Touchscreen und Wohnungsfinder kombinieren, Musterwohnung abwägen und die Ausstattung richtig wählen. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/ki-immobilienvertrieb-mcp | KI im Immobilienvertrieb: MCP und Assistenten im Neubau | KI im Immobilienvertrieb nüchtern betrachtet: sinnvolle Einsätze im Neubau, was MCP ist, warum strukturierte Projektdaten zählen, Grenzen und Datenschutz. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/etagenplan-online-darstellen | Etagenplan für Wohnungen online übersichtlich darstellen | Etagenplan für Wohnungen online: was ein guter Geschossplan zeigt, wie Status-Farben verständlich werden und wie es mobil und barrierearm gelingt. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/bautraegervertrag-ablauf-notar | Bauträgervertrag Ablauf: vom Erstkontakt zum Notar | Der Ablauf beim Bauträgervertrag Schritt für Schritt: Unterlagen, 14-Tage-Frist beim Notar, Finanzierung und die Rolle des Vertriebs in jeder Phase. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/virtueller-rundgang-neubau | Virtueller Rundgang Neubau: CGI-Tour vor Fertigstellung | Virtueller Rundgang im Neubau: Unterschied zwischen Foto- und CGI-Rundgang, nötige Unterlagen, Ablauf, Einbindung und Grenzen. Leitfaden für Bauträger. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/immobilienportale-neubau-projektinsertion | Neubauprojekt inserieren: Portale richtig nutzen | Neubauprojekt inserieren auf ImmoScout24 und immowelt: Stärken und Grenzen der Projektinsertion, Rolle der Projektseite und eine Kombinationsstrategie. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/lead-qualitaet-verdoppeln | Lead-Qualität Immobilien: bessere Anfragen im Neubau | Lead-Qualität bei Immobilien verbessern: Anfragen mit Wohnungsnummer, Vorqualifizierung durch Selbstauswahl, Suchagent und einfaches Lead-Scoring. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/mabv-ratenplan-erklaert | MaBV-Ratenplan erklärt: Raten, Sicherheiten, Praxis | Der MaBV-Ratenplan regelt, wann Käufer im Neubau zahlen. Hier sehen Sie alle Raten nach § 3 MaBV, die Sicherheiten und was der Vertrieb erklären sollte. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/double-opt-in-expose | Double-Opt-in beim Exposé: Ablauf, Nachweis, Fehler | Double-Opt-in beim Exposé: wie der Ablauf funktioniert, wie Sie die Bestätigungsquote verbessern und Einwilligungen sauber nachweisen. Mit Checkliste. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/preisstrategie-neubau | Preisstrategie Neubau: Preisliste richtig aufbauen | Preisstrategie im Neubau: Wie Bauträger Grundpreis, Etagenzuschlag und Lagefaktoren je Wohnung festlegen und Preise anpassen, ohne Vertrauen zu verlieren. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/dsgvo-immobilienmarketing | DSGVO im Immobilienmarketing: Praxisleitfaden Neubau | DSGVO im Immobilienmarketing: welche Daten im Neubauvertrieb anfallen, Double-Opt-in beim Exposé, Tracking ohne Cookie-Banner, AV-Verträge. Mit Checkliste. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/suchagent-neubau-nachruecker | Suchagent Immobilien im Neubau: Nachrücker gewinnen | Suchagent Immobilien im Neubau: So halten Sie Interessenten für reservierte Wohnungen, informieren Nachrücker bei Freigabe und bleiben DSGVO-konform. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/cookie-banner-vermeiden-messung | Webanalyse ohne Cookie-Banner im Immobilienmarketing | Webanalyse ohne Cookie-Banner: was rechtlich gilt, welche cookielosen Verfahren es gibt und wie Bauträger Anfragen und Kanäle trotzdem sauber messen. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/reservierung-neubauwohnung-ablauf | Reservierung Neubauwohnung: Ablauf, Fristen, Status | Reservierung einer Neubauwohnung: was die Vereinbarung rechtlich bedeutet, wann Gebühren heikel sind und wie Bauträger Fristen und Status sauber führen. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/warteliste-launch-strategie | Warteliste Neubau: Launch-Strategie für Bauträger | Warteliste im Neubau richtig aufbauen: Formular, Double-Opt-in, Wellenvergabe und Kommunikation bis zum Launch. Mit Ablaufplan und typischen Fehlern. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/neubau-kampagnen-utm-tracking | UTM-Tracking Immobilien: Kanäle im Neubau messen | UTM-Tracking für Immobilien: Namenskonvention für Bauzaun, Portale und Social, Auswertung bis zur Wohnungsnummer, Messung ohne Cookies. Mit Vorlage. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/pdf-preisliste-ersetzen | Preisliste Neubau: PDF ersetzen durch Live-Verfügbarkeit | Die Preisliste im Neubau als PDF erzeugt Versionschaos und Rückfragen. So ersetzen Sie sie durch eine Live-Verfügbarkeit, die Käufer und Makler entlastet. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/expose-neubau-erstellen | Exposé Neubau erstellen: Inhalte, Aufbau, Versand | Exposé Neubau richtig erstellen: Projekt- vs. Wohnungs-Exposé, Pflichtinhalte, aktuelle Preise, Versand nach Double-Opt-in und Abrufe als Kaufsignal. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/hosting-deutschland-immobilien-software | Hosting in Deutschland & DSGVO im Immobilienvertrieb | Hosting in Deutschland und DSGVO im Neubauvertrieb: welche Daten anfallen, was Drittlandtransfer bedeutet und welche Fragen Sie Software-Anbietern stellen. | BlogPosting, BreadcrumbList, FAQPage |
| /blog/vorverkaufsquote-steigern | Vorverkaufsquote steigern: Leitfaden für Bauträger | Vorverkaufsquote steigern: Wie Bauträger Engpässe im Vorverkauf lösen, Reservierungen schneller beurkunden und der Bank überzeugende Zahlen liefern. | BlogPosting, BreadcrumbList, FAQPage |

FAQPage erzeugt für diese Art Website in der Regel kein Rich Result bei Google. SoftwareApplication ohne Preis und Bewertung ebenfalls nicht; beides wurde nicht erfunden.

## Messwerte
Lighthouse 12, mobil, headless Chrome auf dem Entwicklungsrechner gegen die Live-Seite, Einzelläufe (Startseite zweimal mit gleichem Ergebnis). INP ist im Labor nicht messbar; TBT als Näherung.

| Seite | | Perf. | A11y | Best Pr. | SEO | LCP | CLS | TBT | FCP |
|---|---|---|---|---|---|---|---|---|---|
| / | vorher | 96 | 97 | 100 | 100 | 2,6 s | 0 | 100 ms | 1,1 s |
| / | nachher | 97 | 100 | 100 | 100 | 2,5 s | 0 | 0 ms | 1,1 s |
| /preise | vorher | 97 | 100 | 100 | 92 | 2,4 s | 0 | 140 ms | 1,3 s |
| /preise | nachher | 99 | 100 | 100 | 100 | 2,2 s | 0 | 0 ms | 1,0 s |
| /blog/neubau-vermarkten-leitfaden | vorher | 55 | 100 | 100 | 92 | 9,3 s | 0,006 | 20 ms | 9,3 s |
| /blog/neubau-vermarkten-leitfaden | nachher | 100 | 100 | 100 | 100 | 1,6 s | – | 0 ms | 1,0 s |

Die Vorher-Messung lief, während andere Builds den Rechner und die Leitung belasteten. Der Blog-Ausreißer (Antwortzeit des HTML 2,6 s und mehr) und die TBT-Unterschiede sind deshalb kein Effekt der Optimierung. Die SEO-Werte 92 kamen von einem fehlgeschlagenen robots.txt-Abruf.

## Live-Prüfung nach dem Deployment (Commit 26e78a1) [T]
60 Sitemap-URLs erreichbar, jede mit genau einer H1, Canonical und og:image; keine doppelten Titles oder Descriptions; 64 interne Link-Ziele ohne Fehler; 404 korrekt; www leitet mit gültigem Zertifikat per 308 weiter; Kontakt-API weist leere Anfragen mit 400 ab. TypeScript, ESLint und Production Build fehlerfrei. Automatisierte Tests gibt es im Projekt nicht. Mobil (390 px) und Desktop (1440 px) lokal per Screenshot geprüft, kein horizontales Scrollen.

## Verbleibende Probleme und manuelle Schritte
- **[E] Datenschutzerklärung prüfen:** Abschnitt 5 beschreibt ein eigenes cookiefreies Analyseverfahren. Im Code dieser Website ist keine Messung eingebaut. Text oder Technik anpassen.
- **[E] HTTP → HTTPS** antwortet mit 302 statt 301/308 (Proxy-Einstellung des Coolify-Servers, betrifft alle Apps, nicht geändert).
- **[E]** Ungenutzte große Dateien in `public/` (`showcase-*.png`, `flatfinder_features_expose.png`, je 5 MB) löschen, falls nirgends extern verlinkt.
- **[E]** Lange Descriptions (über 155 Zeichen) auf /ueber-uns, /kontakt, /funktionen/sonnenstand kürzen.
- **[N]** Kontaktformular: SMTP-Variablen sind in Coolify angelegt; es wurde keine Testmail gesendet.
- **[N]** Search Console, Bing, Rankings, CrUX-Felddaten (INP): kein Zugang in diesem Arbeitsschritt.
- GA4/Conversion-Tracking: nicht eingebaut (keine ID, kein Consent-Banner). Vor Einbau Einwilligung einrichten.

## Search Console und Bing
1. Search Console: Property `https://flatplan.de/` (Meta-Tag-Verifizierung ist im Layout vorhanden) → Sitemaps → `https://flatplan.de/sitemap.xml` einreichen.
2. URL-Prüfung für Startseite, /preise und /funktionen/sonnenstand → Indexierung beantragen.
3. Bing Webmaster Tools: „Import aus Google Search Console“, danach Sitemap prüfen.

## Content-Potenziale und Prioritäten
1. Echte Referenz-Fallbeispiele mit freigegebenen Zahlen.
2. Preisorientierung (Spannen) auf /preise, falls geschäftlich vertretbar.
3. Vergleichs- und Checklisten-Downloads zum Vertriebsstart.
4. Nach 6–8 Wochen Search-Console-Daten auswerten: Seiten mit Impressionen auf Position 5–20 nachschärfen.

## Langfristig
Ratgeber mit Datum und Quellen aktuell halten, jede neue Funktion mit eigener Seite nur bei genug Substanz, Verweise von Bauträger-Projekten und Fachmedien aufbauen, Core Web Vitals in der Search Console beobachten.
