import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealSection } from "@/components/visual/RevealSection";
import { PlanetScene } from "@/components/visual/PlanetScene";
import { domains } from "@/content/domains";
import "@/styles/planet-map.css";

export function PlanetMap() {
  return (
    <RevealSection id="domains" tabIndex={-1} className="space-y-8 text-center">
      <SectionHeading title="Choose Your Planet" />
      <div className="star-chart">
        {domains.map((domain) => (
          <Link
            key={domain.slug}
            href={domain.href}
            data-domain={domain.slug}
            className="planet-link"
            aria-label={`Explore ${domain.title}`}
          >
            <PlanetScene domain={domain} />
            <h3 className="text-xl lg:text-2xl">{domain.title}</h3>
            <p className="max-w-xs text-sm text-pretty text-muted">
              {domain.pitch}
            </p>
            <span className="explore-link">
              Explore <span aria-hidden="true">→</span>
            </span>
          </Link>
        ))}
      </div>
    </RevealSection>
  );
}
