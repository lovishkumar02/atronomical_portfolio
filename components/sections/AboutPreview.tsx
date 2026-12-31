import { Introduction } from "@/components/layout/Introduction";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealSection } from "@/components/visual/RevealSection";
import { siteConfig } from "@/content/site";
import { AboutPortrait } from "./AboutPortrait";
import { CounterValue } from "./CounterValue";

export function AboutPreview() {
  return (
    <RevealSection
      id="about"
      tabIndex={-1}
      className="grid items-center gap-8 text-center md:grid-cols-[2fr_3fr] md:gap-12 md:text-left"
    >
      <AboutPortrait />
      <div className="space-y-6">
        <SectionHeading title="About me" />
        <Introduction />
        <dl className="flex flex-wrap justify-center gap-x-6 gap-y-4 md:justify-start lg:gap-x-12">
          {siteConfig.counters.map(({ id, label, value }) => (
            <div key={id} className="flex flex-col-reverse gap-1">
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="font-display text-2xl font-bold text-accent-soft tabular-nums">
                {value === null ? (
                  <span className="font-mono text-base text-muted">TODO</span>
                ) : (
                  <CounterValue value={value} />
                )}
              </dd>
            </div>
          ))}
        </dl>
        <ButtonLink href="/about" variant="secondary">
          More about me <span aria-hidden="true">→</span>
        </ButtonLink>
      </div>
    </RevealSection>
  );
}
