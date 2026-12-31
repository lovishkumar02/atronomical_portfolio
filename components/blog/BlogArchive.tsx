"use client";

import Link from "next/link";
import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import type { DomainSlug } from "@/lib/types";

type Post = {
  slug: string;
  title: string;
  summary: string;
  domain: DomainSlug;
  minutes: number;
  date: string | null;
};

export function BlogArchive({
  posts,
  domains,
}: {
  posts: Post[];
  domains: { slug: DomainSlug; title: string }[];
}) {
  const [filter, setFilter] = useState("all");
  const visible = posts.filter(
    (post) => filter === "all" || post.domain === filter,
  );

  return (
    <>
      <fieldset className="blog-filters">
        <legend className="sr-only">Filter posts by domain</legend>
        {[{ slug: "all", title: "All posts" }, ...domains].map(
          ({ slug, title }) => (
            <label key={slug} data-domain={slug}>
              <input
                className="sr-only"
                type="radio"
                name="domain"
                checked={filter === slug}
                onChange={() => setFilter(slug)}
              />
              <span>{title}</span>
            </label>
          ),
        )}
      </fieldset>
      <div className="blog-grid" aria-live="polite">
        {visible.length === 0 && (
          <p className="text-muted">No posts in this domain yet.</p>
        )}
        {visible.map((post, index) => (
          <article
            key={post.slug}
            className={index === 0 ? "blog-feature" : ""}
          >
            <Card
              accent={post.domain}
              className="relative flex h-full flex-col gap-4"
            >
              <div className="flex flex-wrap items-center gap-3">
                <Tag>
                  {domains.find(({ slug }) => slug === post.domain)?.title}
                </Tag>
                {index === 0 && (
                  <span className="text-sm text-accent-soft">Featured</span>
                )}
              </div>
              <h2 className={index === 0 ? "text-section" : "text-2xl"}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="after:absolute after:inset-0"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="max-w-prose text-muted">{post.summary}</p>
              <p className="mt-auto font-mono text-xs text-muted">
                {post.date} · {post.minutes} min read
              </p>
            </Card>
          </article>
        ))}
      </div>
    </>
  );
}
