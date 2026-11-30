"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { blogPosts, formatDate, type BlogPost } from "@/lib/blog";

const tags = ["Alle", ...Array.from(new Set(blogPosts.map((p) => p.tag)))];

export default function BlogIndex() {
  const [tag, setTag] = useState("Alle");
  const posts = useMemo(() => (tag === "Alle" ? blogPosts : blogPosts.filter((p) => p.tag === tag)), [tag]);
  const [lead, ...rest] = posts;

  return (
    <>
      <div className="filter-row" role="group" aria-label="Artikel nach Thema filtern">
        {tags.map((t) => (
          <button key={t} type="button" className="filter-chip" aria-pressed={tag === t} onClick={() => setTag(t)}>
            {t}
          </button>
        ))}
      </div>

      {lead ? (
        <Link href={`/blog/${lead.slug}`} className="post-featured" style={{ marginTop: "2rem" }}>
          <div className="media">
            <Image src={lead.image} alt={lead.imageAlt} fill sizes="(min-width:1024px) 55vw, 100vw" priority />
          </div>
          <div className="body">
            <p className="post-meta">
              {lead.tag} · {formatDate(lead.date)} · {lead.readingMinutes} Min.
            </p>
            <h2>{lead.title}</h2>
            <p>{lead.description}</p>
            <span className="go">
              Artikel lesen <span aria-hidden="true" className="arrow-nudge">→</span>
            </span>
          </div>
        </Link>
      ) : null}

      <div className="grid grid-3" style={{ marginTop: "1.25rem" }}>
        {rest.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </>
  );
}

export function PostCard({ post }: { post: BlogPost }) {
  return (
    <Link href={`/blog/${post.slug}`} className="card post-card">
      <div className="media">
        <Image src={post.image} alt={post.imageAlt} fill sizes="(min-width:1024px) 24rem, (min-width:640px) 45vw, 100vw" />
      </div>
      <div className="body">
        <p className="post-meta">
          {post.tag} · {formatDate(post.date)} · {post.readingMinutes} Min.
        </p>
        <h3>{post.title}</h3>
        <p>{post.description}</p>
      </div>
    </Link>
  );
}
