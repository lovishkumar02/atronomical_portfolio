import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { Card, GlassPanel } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { Planet } from "@/components/visual/SpaceIllustrations";
import { getDomain } from "@/content/domains";
import { pageMetadata } from "@/lib/discovery";
import { getProject, getProjects, renderContent } from "@/lib/content";
import "@/styles/projects.css";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getProjects()).map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

async function resolveProject(params: Props["params"]) {
  const project = await getProject((await params).slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await resolveProject(params);
  return pageMetadata(
    `/projects/${project.slug}`,
    project.title,
    project.summary,
  );
}

export default async function ProjectPage({ params }: Props) {
  const project = await resolveProject(params);
  const projects = await getProjects();
  const index = projects.findIndex(({ slug }) => slug === project.slug);
  const nextProject = projects[(index + 1) % projects.length];
  const domain = getDomain(project.domain);
  const Body = await renderContent(project);

  return (
    <article
      data-domain={project.domain}
      className="mx-auto max-w-7xl space-y-14 px-gutter py-10 md:py-16"
    >
      <header className="project-case-hero border-b border-glow pb-12">
        <div className="space-y-6">
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center gap-2 text-sm text-accent-soft hover:underline"
          >
            <span aria-hidden="true">←</span> Project archive
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <Tag accent={project.domain}>{domain?.label}</Tag>
            <span className="font-mono text-xs text-muted">
              {project.status}
            </span>
          </div>
          <SectionHeading
            level="h1"
            title={project.title}
            subtitle={project.summary}
          />
        </div>
        <div className="project-cover" aria-hidden="true">
          <Planet domain={project.domain} />
        </div>
      </header>

      <section className="space-y-6">
        <SectionHeading title="Mission overview" eyebrow="Case study" />
        <div className="case-facts">
          {[
            ["Problem", project.problem],
            ["Solution", project.solution],
            ["Impact", project.impact],
          ].map(([title, description]) => (
            <Card key={title} accent={project.domain}>
              <h3 className="text-xl text-accent-soft">{title}</h3>
              <p className="mt-3 text-base text-muted">{description}</p>
            </Card>
          ))}
        </div>
      </section>

      <div className="grid gap-8 md:grid-cols-[2fr_1fr]">
        <GlassPanel className="p-panel">
          <h2 className="text-2xl">Architecture flight path</h2>
          <ol className="architecture-flow mt-6">
            {project.architecture.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </GlassPanel>

        <GlassPanel className="p-panel">
          <h2 className="text-2xl">Technology stack</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <li key={item}>
                <Tag accent={project.domain}>{item}</Tag>
              </li>
            ))}
          </ul>
          {(project.repositoryUrl || project.liveUrl) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.repositoryUrl && (
                <ButtonLink
                  href={project.repositoryUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Repository <span aria-hidden="true">↗</span>
                </ButtonLink>
              )}
              {project.liveUrl && (
                <ButtonLink
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live project <span aria-hidden="true">↗</span>
                </ButtonLink>
              )}
            </div>
          )}
        </GlassPanel>
      </div>

      <GlassPanel className="case-body p-panel text-muted">
        <Body />
      </GlassPanel>

      {nextProject && projects.length > 1 ? (
        <nav
          aria-label="Project navigation"
          className="border-t border-glow pt-8"
        >
          <Link
            href={`/projects/${nextProject.slug}`}
            data-domain={nextProject.domain}
            className="ml-auto block w-fit text-right"
          >
            <span className="text-sm text-muted">Next project</span>
            <p className="font-display text-2xl font-bold text-accent-soft hover:underline">
              {nextProject.title} <span aria-hidden="true">→</span>
            </p>
          </Link>
        </nav>
      ) : (
        <nav
          aria-label="Project navigation"
          className="border-t border-glow pt-8"
        >
          <Link
            href="/projects"
            className="ml-auto block w-fit font-display text-2xl font-bold text-accent-soft hover:underline"
          >
            Return to project archive <span aria-hidden="true">→</span>
          </Link>
        </nav>
      )}
    </article>
  );
}
