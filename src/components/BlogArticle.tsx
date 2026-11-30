import Image from "next/image";
import { ButtonLink, Crumbs, PanelHead, Section } from "@/components/site/blocks";
import { CtaSection } from "@/components/site/CtaSection";
import { PostCard } from "@/components/BlogIndex";
import JsonLd, { breadcrumbs } from "@/components/JsonLd";
import { blogPosts, formatDate, type BlogPost } from "@/lib/blog";
import { site } from "@/lib/site";

export default function BlogArticle({
  post,
  children,
}: {
  post: BlogPost;
  children: React.ReactNode;
}) {
  const related = blogPosts.filter((p) => p.slug !== post.slug && p.tag === post.tag).slice(0, 3);
  const fallback = blogPosts.filter((p) => p.slug !== post.slug && !related.includes(p)).slice(0, 3 - related.length);
  const relatedPosts = [...related, ...fallback];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    image: `${site.url}${post.image}`,
    datePublished: post.date,
    inLanguage: "de-DE",
    author: { "@type": "Organization", name: site.company.brand, url: site.url },
    publisher: { "@id": `${site.url}/#organization` },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
  };

  return (
    <main>
      <JsonLd
        data={[
          articleSchema,
          breadcrumbs([
            { name: "Start", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        ]}
      />

      <header className="article-head">
        <div className="container narrow">
          <Crumbs items={[{ name: "Start", href: "/" }, { name: "Blog", href: "/blog" }, { name: post.title }]} />
          <p className="post-meta">
            {post.tag} · {formatDate(post.date)} · {post.readingMinutes} Min. Lesezeit
          </p>
          <h1 className="type-hero-md" style={{ marginTop: "0.75rem" }}>
            {post.title}
          </h1>
          <p className="type-lead">{post.description}</p>
          <div className="article-hero-img">
            <Image src={post.image} alt={post.imageAlt} fill priority sizes="(min-width:900px) 52rem, 100vw" />
          </div>
        </div>
      </header>

      <article className="section" style={{ borderTop: 0, paddingTop: "3rem" }}>
        <div className="container narrow">
          <div className="prose">{children}</div>
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <Section tone="page" labelledBy="related-title">
          <PanelHead
            id="related-title"
            eyebrow="Weiterlesen"
            title="Passende Artikel"
            aside={
              <ButtonLink href="/blog" variant="text">
                Alle Artikel
              </ButtonLink>
            }
          />
          <div className="panel-body grid grid-3">
            {relatedPosts.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </Section>
      )}

      <CtaSection />
    </main>
  );
}
