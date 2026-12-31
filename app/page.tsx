import { ButtonLink } from "@/components/ui/Button";
import { Astra } from "@/components/visual/Astra";
import { Orbit } from "@/components/visual/SpaceIllustrations";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { ExpertiseTicker } from "@/components/sections/ExpertiseTicker";
import { PlanetMap } from "@/components/sections/PlanetMap";
import { HomePreviews } from "@/components/sections/HomePreviews";
import { siteConfig } from "@/content/site";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, person } from "@/lib/discovery";

export const metadata = pageMetadata(
  "/",
  siteConfig.displayName,
  `${siteConfig.tagline} ${siteConfig.introduction}`,
);

export default function Home() {
  return (
    <>
      <JsonLd data={person} />
      <section id="home" className="hero">
        <div className="hero-grid mx-auto max-w-7xl px-gutter">
          <div className="text-center md:text-left">
            <h1 className="hero-name">{siteConfig.displayName}</h1>
            <p className="mt-3 font-display text-xl font-medium text-balance text-accent-soft lg:text-3xl">
              {siteConfig.tagline}
            </p>
            <p className="mx-auto mt-5 max-w-md text-pretty text-muted md:mx-0">
              {siteConfig.introduction}
            </p>
            <div className="hero-actions mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
              <ButtonLink href="#domains">
                Begin Mission <span aria-hidden="true">↓</span>
              </ButtonLink>
              <ButtonLink href="/projects" variant="secondary">
                View Projects <span aria-hidden="true">↗</span>
              </ButtonLink>
            </div>
          </div>
          <div className="hero-astra">
            <Orbit className="absolute top-[31%] left-[-19%] h-[38%] w-[138%]" />
            <span className="hero-star" aria-hidden="true" />
            <Astra
              pose="floating"
              eager
              sizes="(max-width: 767px) min(68vw, 18rem), min(36vw, 26rem)"
            />
          </div>
        </div>
      </section>
      <ExpertiseTicker topics={siteConfig.expertise} />
      <div className="mx-auto max-w-7xl space-y-16 px-gutter py-10 md:py-16">
        <AboutPreview />
        <PlanetMap />
        <HomePreviews />
      </div>
    </>
  );
}
