import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: "%s | flatplan.de",
  },
  description: site.description,
  keywords: [
    "Wohnungsfinder",
    "interaktive Fassade",
    "Neubau Vorverkauf Software",
    "Bauträger Vertriebssoftware",
    "digitaler Neubauvertrieb",
    "Vorverkaufsquote",
    "3D Grundriss online",
    "virtueller Rundgang Neubau",
    "Reservierungsmanagement Immobilien",
    "Exposé Generator",
    "OpenImmo Schnittstelle",
    "QR Code Bauzaun",
  ],
  applicationName: site.name,
  verification: {
    google: "bpJ2DiIH1PxIhuL_ZejfuBQMhhCfFQlal6QK9UD2ZQw",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.company.brand,
      legalName: site.company.legalName,
      url: site.url,
      email: site.company.email,
      telephone: site.company.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.company.street,
        postalCode: site.company.zip,
        addressLocality: site.company.city,
        addressCountry: "DE",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      inLanguage: "de-DE",
      publisher: { "@id": `${site.url}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <JsonLd data={organizationSchema} />
        <Header />
        <div id="main" tabIndex={-1}>
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
