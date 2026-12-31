import type { StaticImageData } from "next/image";
import floatingAstra from "@/public/Avatar_2.png";
import uprightAstra from "@/public/Avatar_1.png";
import type { DomainSlug } from "@/lib/types";
import { siteConfig } from "@/content/site";

export type AstraPose = "floating" | "upright";
export type PlaceholderPose = "engineer" | "scientist" | "speaker" | "lost";
export type IllustrationKey =
  | PlaceholderPose
  | "devopsPlanet"
  | "dataPlanet"
  | "speakingPlanet"
  | "orbit"
  | "satellite"
  | "rocket"
  | "skyline";

type AstraAsset = {
  src: StaticImageData;
  alt: string;
};

export const astraAssets = {
  floating: {
    src: floatingAstra,
    alt: `${siteConfig.displayName} floating in a cream astronaut suit and reaching out a hand`,
  },
  upright: {
    src: uprightAstra,
    alt: `${siteConfig.displayName} standing in a cream astronaut suit and waving`,
  },
} satisfies Record<AstraPose, AstraAsset>;

export const illustrationAssets = {
  engineer: { kind: "pose", label: "Engineer Astra" },
  scientist: { kind: "pose", label: "Data scientist Astra" },
  speaker: { kind: "pose", label: "Speaker Astra" },
  lost: { kind: "pose", label: "Lost-in-space Astra" },
  devopsPlanet: {
    kind: "planet",
    label: "DevOps and Cloud planet",
    domain: "devops-cloud",
  },
  dataPlanet: {
    kind: "planet",
    label: "Data Science planet",
    domain: "data",
  },
  speakingPlanet: {
    kind: "planet",
    label: "Public Speaking planet",
    domain: "speaking",
  },
  orbit: { kind: "environment", label: "Orbital path" },
  satellite: { kind: "environment", label: "Communications satellite" },
  rocket: { kind: "environment", label: "Launch rocket" },
  skyline: { kind: "environment", label: "Mission Control skyline" },
} satisfies Record<
  IllustrationKey,
  {
    kind: "pose" | "planet" | "environment";
    label: string;
    domain?: DomainSlug;
  }
>;
