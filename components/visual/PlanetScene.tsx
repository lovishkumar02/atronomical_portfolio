import type { Domain } from "@/lib/types";
import { illustrationAssets } from "@/lib/assets";
import { Orbit, Planet } from "./SpaceIllustrations";
import { DomainAstra } from "./DomainAstra";
import "@/styles/planet-scene.css";

export function PlanetScene({ domain }: { domain: Domain }) {
  return (
    <div className="planet-scene" aria-hidden="true">
      <Orbit />
      <Planet domain={domain.slug} />
      <DomainAstra
        pose={domain.pose}
        label={illustrationAssets[domain.pose].label}
      />
    </div>
  );
}
