import { siteConfig } from "@/content/site";
import { getPosts, type PostEntry } from "@/lib/content";
import { siteUrl } from "@/lib/discovery";

export const dynamic = "force-static";

function xml(value: string) {
  return value
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\uFFFE\uFFFF]/gu, "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export async function GET() {
  const posts = await getPosts();
  const items = posts
    .filter(
      (post): post is PostEntry & { date: string } =>
        !post.draft && post.date !== null,
    )
    .map(({ slug, title, summary, date }) => {
      const url = xml(new URL(`/blog/${slug}`, siteUrl).href);
      return `<item>
        <title>${xml(title)}</title>
        <link>${url}</link>
        <guid isPermaLink="true">${url}</guid>
        <description>${xml(summary)}</description>
        <pubDate>${new Date(date).toUTCString()}</pubDate>
      </item>`;
    });
  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xml(siteConfig.siteName)} Blog</title>
    <link>${xml(new URL("/blog", siteUrl).href)}</link>
    <description>${xml(siteConfig.introduction)}</description>
    <language>en</language>
    <atom:link href="${xml(new URL("/blog/rss.xml", siteUrl).href)}" rel="self" type="application/rss+xml"/>
    ${items.join("\n")}
  </channel>
</rss>`;
  return new Response(feed, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
