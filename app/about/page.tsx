import Link from "next/link";
import { AboutPortrait } from "@/components/sections/AboutPortrait";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { domains } from "@/content/domains";
import { siteConfig as profile } from "@/content/site";
import { timelineEntries } from "@/content/timeline";
import "@/styles/home-previews.css";

const preview = process.env.NODE_ENV === "development";
const entries = timelineEntries.filter(
  ({ status }) => status === "confirmed" || (preview && status === "draft"),
);

import { pageMetadata } from "@/lib/discovery";

export const metadata = pageMetadata(
  "/about",
  `About ${profile.displayName}`,
  profile.introduction,
);

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-16 px-gutter py-10 md:py-16">
      <header className="grid items-center gap-8 text-center md:grid-cols-[2fr_3fr] md:gap-12 md:text-left">
        <AboutPortrait />
        <div className="space-y-5">
          <h1 className="text-hero">About {profile.displayName}</h1>
          <p className="font-display text-xl text-accent-soft md:text-2xl">
            {profile.tagline}
          </p>
          <p className="mx-auto max-w-prose text-muted md:mx-0">
            {profile.introduction}
          </p>
          {profile.resumePath ? (
            <ButtonLink href={profile.resumePath} download>
              Download résumé (PDF) <span aria-hidden="true">↓</span>
            </ButtonLink>
          ) : preview ? (
            <p className="text-sm text-muted">Preview · Résumé PDF missing</p>
          ) : null}
        </div>
      </header>

      {(entries.length > 0 || preview) && (
        <section className="grid gap-8 border-t border-glow pt-10 md:grid-cols-[2fr_3fr]">
          <SectionHeading title="Education and experience" />
          {entries.length > 0 ? (
            <ol className="mission-log">
              {entries.map(
                ({
                  id,
                  domain,
                  title,
                  organization,
                  period,
                  status,
                  summary,
                }) => (
                  <li key={id} data-domain={domain ?? undefined}>
                    <p className="font-mono text-sm text-accent-soft">
                      {organization}
                      {period && ` · ${period}`}
                      {status === "draft" && " · Draft"}
                    </p>
                    <h3 className="mt-2 text-xl">{title}</h3>
                    <p className="mt-2 text-base text-muted">{summary}</p>
                  </li>
                ),
              )}
            </ol>
          ) : (
            <p className="text-muted">No timeline entries yet.</p>
          )}
        </section>
      )}

      <section className="space-y-6">
        <SectionHeading title="Skills by domain" />
        <div className="grid gap-5 lg:grid-cols-3">
          {domains.map(({ slug, title, href, skills }) => (
            <Card key={slug} accent={slug}>
              <h3 className="text-2xl">
                <Link href={href} className="hover:underline">
                  {title}{" "}
                  <span aria-hidden="true" className="text-accent-soft">
                    ↗
                  </span>
                </Link>
              </h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <li key={skill}>
                    <Tag>{skill}</Tag>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </section>

      <section className="grid gap-8 border-t border-glow pt-10 md:grid-cols-[2fr_3fr]">
        <SectionHeading title="Languages" />
        <ul className="flex flex-wrap gap-2">
          {profile.languages.map((language) => (
            <li key={language}>
              <Tag>{language}</Tag>
            </li>
          ))}
        </ul>
      </section>

      {(profile.interests.length > 0 || preview) && (
        <section className="grid gap-8 border-t border-glow pt-10 md:grid-cols-[2fr_3fr]">
          <SectionHeading title="Outside work" />
          {profile.interests.length > 0 ? (
            <ul className="list-disc space-y-2 pl-5 text-muted">
              {profile.interests.map((interest) => (
                <li key={interest}>{interest}</li>
              ))}
            </ul>
          ) : (
            <p className="text-muted">
              Preview · Interests pending confirmation
            </p>
          )}
        </section>
      )}
    </div>
  );
}
