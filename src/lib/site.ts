import type { Metadata } from "next";

export const site = {
  name: "flatplan.de",
  url: "https://flatplan.de",
  title: "flatplan.de | Wohnungsfinder für den Vorverkauf",
  description:
    "Wohnungsfinder für Bauträger und Makler im Vorverkauf. Wohnungen in der Fassade wählen, Status frei, reserviert oder verkauft, 3D-Grundriss und 360°. Anfragen mit Wohnungsnummer. Modelle und Renderings von Immowoo. Dashboard inklusive.",
  company: {
    brand: "Immowoo",
    legalName: "Immowoo Group GmbH",
    street: "Nördliche Münchner Str. 9 c",
    zip: "82031",
    city: "Grünwald",
    phone: "+49 931 30194458",
    phoneHref: "tel:+4993130194458",
    email: "info@flatplan.de",
  },
  demoUrl: "https://app2.flatplan.de/viewer/demo-hafentuerme",
  demos: [
    {
      slug: "hafentuerme",
      name: "Hafentürme",
      kind: "2 Wohntürme · Kauf",
      text: "Zwei Wohntürme am Hafenbecken. Rundumblick bei Tag und Nacht, Wohnung auf der Fassade wählen, Etagenpläne mit Penthouses.",
      url: "https://app2.flatplan.de/viewer/demo-hafentuerme",
      poster: "/images/demo-hafentuerme.webp",
      posterAlt: "3D-Ansicht zweier geschwungener Wohntürme am Wasser im Wohnungsfinder",
    },
    {
      slug: "wiesengrund",
      name: "Wiesengrund",
      kind: "Stadtquartier · Miete",
      text: "Ein ganzes Quartier mit vielen Mehrfamilienhäusern. Freie und geförderte Mietwohnungen filtern, Haus auswählen, Grundriss öffnen.",
      url: "https://app2.flatplan.de/viewer/demo-wiesengrund",
      poster: "/images/demo-wiesengrund.webp",
      posterAlt: "3D-Ansicht eines Wohnquartiers mit vielen Mehrfamilienhäusern im Wohnungsfinder",
    },
  ],
} as const;

/** Einheitliche Page-Metadata mit Canonical & Open Graph. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = `${site.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: "de_DE",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
