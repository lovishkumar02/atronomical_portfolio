import { BlogArchive } from "@/components/blog/BlogArchive";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { domains } from "@/content/domains";
import { readingTime } from "@/lib/article";
import { getPosts } from "@/lib/content";
import "@/styles/blog.css";

import { siteConfig } from "@/content/site";
import { pageMetadata } from "@/lib/discovery";

export const metadata = pageMetadata(
  "/blog",
  "Blog",
  `Notes from ${siteConfig.displayName} on engineering, data and public speaking.`,
);

export default async function BlogPage() {
  const posts = await getPosts();
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-gutter py-10 md:py-16">
      <SectionHeading title="Blog" level="h1" />
      {posts.length > 0 ? (
        <BlogArchive
          domains={domains.map(({ slug, title }) => ({ slug, title }))}
          posts={posts.map(
            ({ slug, domain, title, summary, date, draft, body }) => ({
              slug,
              domain,
              title,
              summary,
              date: draft ? "Draft" : date,
              minutes: readingTime(body),
            }),
          )}
        />
      ) : (
        <p className="text-muted">No posts published yet.</p>
      )}
    </div>
  );
}
