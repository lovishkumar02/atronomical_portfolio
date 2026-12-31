import Image from "next/image";
import { siteConfig } from "@/content/site";
import { astraAssets } from "@/lib/assets";
import "@/styles/about-preview.css";

export function AboutPortrait() {
  return (
    <div className="porthole-ring about-portrait">
      <div className="about-glass">
        <Image
          src={astraAssets.upright.src}
          alt={`Portrait of ${siteConfig.displayName} in an astronaut helmet`}
          sizes="(max-width: 767px) min(78vw, 22rem), min(43vw, 30rem)"
        />
      </div>
    </div>
  );
}
