import { ButtonLink } from "@/components/ui/Button";
import { GlassPanel } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealSection } from "@/components/visual/RevealSection";
import { Satellite } from "@/components/visual/SpaceIllustrations";
import { getPosts, getProjects } from "@/lib/content";
import { siteConfig } from "@/content/site";
import { ContactLinks } from "./ContactLinks";
import { MissionLog } from "./MissionLog";
import { PreviewCard } from "./PreviewCard";
import { ProjectCarousel } from "./ProjectCarousel";

export async function HomePreviews() {
  const [projects, posts] = await Promise.all([getProjects(), getPosts()]);
  return (
    <>
      {projects.length > 0 && (
        <RevealSection id="projects" className="space-y-6">
          {projects.length === 1 ? (
            <>
              <SectionHeading title="Projects" />
              <PreviewCard
                entry={projects[0]}
                href={`/projects/${projects[0].slug}`}
              />
            </>
          ) : (
            <ProjectCarousel>
              {projects.map((entry) => (
                <li key={entry.slug}>
                  <PreviewCard entry={entry} href={`/projects/${entry.slug}`} />
                </li>
              ))}
            </ProjectCarousel>
          )}
          <ButtonLink href="/projects" variant="secondary">
            All projects
          </ButtonLink>
        </RevealSection>
      )}
      <RevealSection
        id="achievements"
        className="grid gap-8 md:grid-cols-[2fr_3fr]"
      >
        <div className="space-y-6">
          <SectionHeading title="Mission Log" />
          <ButtonLink href="/achievements" variant="secondary">
            View achievements
          </ButtonLink>
        </div>
        <MissionLog />
      </RevealSection>
      {posts.length > 0 && (
        <RevealSection id="blog" className="space-y-6">
          <SectionHeading title="Blog" />
          <div className="grid gap-5 md:grid-cols-3">
            {posts.slice(0, 3).map((entry) => (
              <PreviewCard
                key={entry.slug}
                entry={entry}
                href={`/blog/${entry.slug}`}
              />
            ))}
          </div>
          <ButtonLink href="/blog" variant="secondary">
            All posts
          </ButtonLink>
        </RevealSection>
      )}
      <RevealSection id="contact">
        <GlassPanel className="signal-panel">
          <div className="space-y-6">
            <SectionHeading
              title="Transmit a Signal"
              subtitle="Start a conversation about a project, data or a speaking invitation."
            />
            <ContactLinks />
            <ButtonLink href="/contact">
              Contact {siteConfig.displayName}
            </ButtonLink>
          </div>
          <div className="signal-art" aria-hidden="true">
            <Satellite className="flex" />
          </div>
        </GlassPanel>
      </RevealSection>
    </>
  );
}
