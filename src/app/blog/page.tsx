import type { Metadata } from "next";
import JsonLd, { breadcrumbs } from "@/components/JsonLd";
import { blogPosts } from "@/lib/blog";
import { pageMetadata, site } from "@/lib/site";
import { PageHead } from "@/components/site/blocks";
import { CtaSection } from "@/components/site/CtaSection";
import BlogIndex from "@/components/BlogIndex";

export const metadata: Metadata = pageMetadata({
  title: "Artikel zum Neubauvertrieb",
  description:
    "Vorverkaufsquote, Anfragen, CRM, DSGVO, Bauzaun, OpenImmo. Texte aus der Arbeit mit Bauträgern und Maklern.",
  path: "/blog",
});

export default function Blog() {
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "flatplan.de Blog",
    url: `${site.url}/blog`,
    inLanguage: "de-DE",
    publisher: { "@id": `${site.url}/#organization` },
    blogPost: blogPosts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: `${site.url}/blog/${p.slug}`,
      datePublished: p.date,
      image: `${site.url}${p.image}`,
    })),
  };

  return (
    <main>
      <JsonLd data={[blogSchema, breadcrumbs([{ name: "Start", path: "/" }, { name: "Blog", path: "/blog" }])]} />
      <PageHead
        crumbs={[{ name: "Start", href: "/" }, { name: "Blog" }]}
        title="Praxiswissen für den Neubauvertrieb."
        lead="Vorverkaufsquote, Anfragen, Bauzaun-Marketing, Datenschutz und Schnittstellen: Artikel aus der Arbeit mit Bauträgern, Projektentwicklern und Maklern."
      />

      <section className="section" style={{ borderTop: 0, paddingTop: "2.5rem" }}>
        <div className="container">
          <BlogIndex />
        </div>
      </section>

      <CtaSection
        title="Lieber direkt am eigenen Projekt sehen?"
        text="In der Demo zeigen wir den Wohnungsfinder an einem laufenden Projekt und beantworten Ihre Fragen zu Material, Ablauf und Schnittstellen."
      />
    </main>
  );
}
