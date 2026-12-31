import "server-only";
import type { Metadata } from "next";
import { siteConfig } from "@/content/site";

const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
export const siteUrl = new URL(configuredUrl || "http://localhost:3000");
if (
  !["http:", "https:"].includes(siteUrl.protocol) ||
  siteUrl.href !== siteUrl.origin + "/"
) {
  throw new Error("NEXT_PUBLIC_SITE_URL must be an HTTP(S) origin.");
}

export const indexable =
  Boolean(configuredUrl) &&
  process.env.NODE_ENV === "production" &&
  process.env.VERCEL_ENV !== "preview" &&
  !["localhost", "127.0.0.1", "[::1]"].includes(siteUrl.hostname);

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  article?: { date: string | null; draft: boolean },
): Metadata {
  const canonical = new URL(path, siteUrl).href;
  const fullTitle = `${title} | ${siteConfig.siteName}`;
  const preview = {
    url: new URL("/opengraph-image", siteUrl).href,
    alt: `${siteConfig.displayName} in a cream astronaut suit against a midnight sky`,
    width: 1200,
    height: 630,
    type: "image/png",
  };
  return {
    title: fullTitle,
    description,
    alternates: {
      canonical,
      types: { "application/rss+xml": "/blog/rss.xml" },
    },
    robots: { index: indexable && !article?.draft, follow: true },
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      siteName: siteConfig.siteName,
      images: [preview],
      ...(article
        ? {
            type: "article",
            publishedTime: article.date ?? undefined,
            authors: [new URL("/about", siteUrl).href],
          }
        : { type: "website" }),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [preview],
    },
  };
}

export const person = {
  "@type": "Person",
  "@id": new URL("/#person", siteUrl).href,
  name: siteConfig.displayName,
  url: siteUrl.href,
  description: siteConfig.introduction,
  sameAs: siteConfig.socials.flatMap(({ href }) => (href ? [href] : [])),
};
