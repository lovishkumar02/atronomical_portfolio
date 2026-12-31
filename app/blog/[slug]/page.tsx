import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ComponentPropsWithoutRef } from "react";
import hljs from "highlight.js/lib/common";
import { ReadingProgress, ShareArticle } from "@/components/blog/ReadingTools";
import { GlassPanel } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import { getDomain } from "@/content/domains";
import { pageMetadata, person, siteUrl } from "@/lib/discovery";
import { JsonLd } from "@/components/JsonLd";
import { readingTime, renderArticle } from "@/lib/article";
import { getPosts } from "@/lib/content";
import "highlight.js/styles/github-dark.css";
import "@/styles/blog.css";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getPosts()).map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

async function resolvePost(params: Props["params"]) {
  const { slug } = await params;
  const posts = await getPosts();
  const index = posts.findIndex((post) => post.slug === slug);
  if (index < 0) notFound();
  return {
    post: posts[index],
    previous: posts[index - 1],
    next: posts[index + 1],
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { post } = await resolvePost(params);
  return pageMetadata(`/blog/${post.slug}`, post.title, post.summary, post);
}

function Code({
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<"code">) {
  const language = className?.match(/\blanguage-([\w+-]+)/)?.[1];
  if (
    !language ||
    !hljs.getLanguage(language) ||
    typeof children !== "string"
  ) {
    return (
      <code className={className} {...props}>
        {children}
      </code>
    );
  }
  const { value } = hljs.highlight(children, { language });
  return (
    <code
      {...props}
      className={className}
      dangerouslySetInnerHTML={{ __html: value }}
    />
  );
}

export default async function ArticlePage({ params }: Props) {
  const { post, previous, next } = await resolvePost(params);
  const { Body, headings } = await renderArticle(post);
  return (
    <article
      data-domain={post.domain}
      className="mx-auto max-w-6xl space-y-10 px-gutter py-10 md:py-16"
    >
      {!post.draft && (
        <JsonLd
          data={{
            "@type": "Article",
            headline: post.title,
            description: post.summary,
            datePublished: post.date,
            mainEntityOfPage: new URL(`/blog/${post.slug}`, siteUrl).href,
            author: person,
          }}
        />
      )}
      <ReadingProgress />
      <header className="max-w-3xl space-y-5">
        <Link
          href="/blog"
          className="inline-flex min-h-11 items-center text-sm text-accent-soft hover:underline"
        >
          ← All posts
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <Tag>{getDomain(post.domain)?.title}</Tag>
          <span className="font-mono text-xs text-muted">
            {post.draft ? "Draft" : post.date} · {readingTime(post.body)} min
            read
          </span>
        </div>
        <h1 className="text-section">{post.title}</h1>
        <p className="text-muted">{post.summary}</p>
      </header>
      <div className="article-layout">
        {headings.length > 0 && (
          <nav aria-label="Table of contents" className="article-outline">
            <h2 className="text-lg">On this page</h2>
            <ul className="mt-3">
              {headings.map(({ id, title, depth }) => (
                <li
                  key={id}
                  style={{ paddingInlineStart: `${(depth - 2) * 0.75}rem` }}
                >
                  <a href={`#${id}`}>{title}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <div className="article-body">
          <Body
            components={{
              code: Code,
              pre: (props) => <pre {...props} tabIndex={0} />,
            }}
          />
        </div>
      </div>
      <ShareArticle title={post.title} />
      {(previous || next) && (
        <nav
          aria-label="Article navigation"
          className="grid gap-4 border-t border-glow pt-8 sm:grid-cols-2"
        >
          {[previous, next].map(
            (entry, index) =>
              entry && (
                <Link
                  key={entry.slug}
                  href={`/blog/${entry.slug}`}
                  className={index ? "sm:col-start-2 sm:text-right" : ""}
                >
                  <GlassPanel className="h-full p-panel">
                    <span className="text-sm text-muted">
                      {index ? "Next article →" : "← Previous article"}
                    </span>
                    <p className="mt-2 font-display text-xl font-bold text-accent-soft">
                      {entry.title}
                    </p>
                  </GlassPanel>
                </Link>
              ),
          )}
        </nav>
      )}
    </article>
  );
}
