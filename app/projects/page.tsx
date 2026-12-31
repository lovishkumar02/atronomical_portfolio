import { ProjectExplorer } from "@/components/projects/ProjectExplorer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { domains, getDomain } from "@/content/domains";
import { getProjects } from "@/lib/content";
import "@/styles/projects.css";

import { siteConfig } from "@/content/site";
import { pageMetadata } from "@/lib/discovery";

export const metadata = pageMetadata(
  "/projects",
  "Projects",
  `Explore ${siteConfig.displayName}’s projects, technical decisions and results.`,
);

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <div className="projects-page mx-auto max-w-7xl space-y-10 px-gutter py-10 md:py-16">
      <SectionHeading
        level="h1"
        eyebrow="Mission archive"
        title="Projects"
        subtitle="Search the build log, filter by planet and open a project for the full mission report."
      />
      {projects.length ? (
        <ProjectExplorer
          projects={projects.map((project) => ({
            title: project.title,
            slug: project.slug,
            summary: project.summary,
            domain: project.domain,
            domainLabel: getDomain(project.domain)?.label ?? project.domain,
            date: project.date,
            status: project.status,
            stack: project.stack,
          }))}
          filters={domains.map(({ slug, label }) => ({ value: slug, label }))}
        />
      ) : (
        <div className="project-empty glass-panel">
          <p className="font-display text-2xl font-bold text-primary">
            No projects published yet
          </p>
          <p className="mt-2 text-muted">
            Confirmed case studies will appear here when they are ready.
          </p>
        </div>
      )}
    </div>
  );
}
