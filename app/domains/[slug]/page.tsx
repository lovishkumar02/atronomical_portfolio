import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, GlassPanel } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { PlanetScene } from "@/components/visual/PlanetScene";
import { Planet } from "@/components/visual/SpaceIllustrations";
import { PreviewCard } from "@/components/sections/PreviewCard";
import { achievements } from "@/content/achievements";
import { domains, getDomain, nextDomain } from "@/content/domains";
import { getPosts, getProjects } from "@/lib/content";
import { pageMetadata } from "@/lib/discovery";
import "@/styles/domain-page.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return domains.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

async function resolveDomain(params: Props["params"]) {
  const domain = getDomain((await params).slug);
  if (!domain) notFound();
  return domain;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const domain = await resolveDomain(params);
  return pageMetadata(`/domains/${domain.slug}`, domain.title, domain.pitch);
}

export default async function DomainPage({ params }: Props) {
  const domain = await resolveDomain(params);
  const next = nextDomain(domain);
  const [allProjects, posts] = await Promise.all([getProjects(), getPosts()]);
  const projects = allProjects.filter((entry) => entry.domain === domain.slug);
  const articles = posts.filter((entry) => entry.domain === domain.slug);
  const certifications = achievements.filter(
    (entry) =>
      entry.domain === domain.slug &&
      entry.type === "certification" &&
      entry.status === "confirmed",
  );

  return (
    <div
      data-domain={domain.slug}
      className="domain-page mx-auto max-w-7xl space-y-14 px-gutter py-10 md:py-16"
    >
      <header className="domain-hero grid items-center gap-8 md:grid-cols-[3fr_2fr]">
        <div className="space-y-6">
          <Link
            href="/#domains"
            className="inline-flex min-h-11 items-center gap-2 text-sm text-accent-soft hover:underline"
          >
            <span aria-hidden="true">←</span> Planet map
          </Link>
          <SectionHeading
            level="h1"
            title={domain.title}
            subtitle={domain.pitch}
          />
        </div>
        <PlanetScene domain={domain} />
      </header>

      <section className="space-y-6">
        <SectionHeading title="Activities" />
        <div className="grid gap-5 md:grid-cols-3">
          {domain.activities.map(({ title, description }) => (
            <Card key={title} accent={domain.slug}>
              <h3 className="text-xl text-accent-soft">{title}</h3>
              <p className="mt-3 text-base text-muted">{description}</p>
            </Card>
          ))}
        </div>
      </section>

      <GlassPanel className="grid gap-8 p-panel md:grid-cols-3">
        <section>
          <h2 className="text-2xl">Skills</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {domain.skills.map((skill) => (
              <li key={skill}>
                <Tag>{skill}</Tag>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="text-2xl">Tools</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {domain.tools.map((tool) => (
              <li key={tool}>
                <Tag>{tool}</Tag>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="text-2xl">Certifications</h2>
          {certifications.length ? (
            <ul className="mt-4 space-y-3">
              {certifications.map(({ id, title, evidenceUrl, year }) => (
                <li key={id}>
                  {evidenceUrl ? (
                    <a
                      href={evidenceUrl}
                      className="text-accent-soft underline"
                    >
                      {title}
                    </a>
                  ) : (
                    title
                  )}
                  {year && <span className="ml-2 text-muted">{year}</span>}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-base text-muted">
              No certifications listed yet.
            </p>
          )}
        </section>
      </GlassPanel>

      <div className="grid gap-10 md:grid-cols-2">
        <section className="space-y-5">
          <SectionHeading title="Projects" />
          {!projects.length && (
            <p className="text-muted">No projects published yet.</p>
          )}
          {projects.map((entry) => (
            <div key={entry.slug}>
              <PreviewCard entry={entry} href={`/projects/${entry.slug}`} />
            </div>
          ))}
        </section>
        <section className="space-y-5">
          <SectionHeading title="Articles" />
          {!articles.length && (
            <p className="text-muted">No articles published yet.</p>
          )}
          {articles.map((entry) => (
            <div key={entry.slug}>
              <PreviewCard entry={entry} href={`/blog/${entry.slug}`} />
            </div>
          ))}
        </section>
      </div>

      <nav aria-label="Planet navigation" className="border-t border-glow pt-8">
        <Link href={next.href} data-domain={next.slug} className="next-planet">
          <Planet domain={next.slug} />
          <div>
            <span className="text-sm text-muted">Next planet</span>
            <p className="font-display text-2xl font-bold text-accent-soft">
              {next.title} <span aria-hidden="true">→</span>
            </p>
          </div>
        </Link>
      </nav>
    </div>
  );
}
