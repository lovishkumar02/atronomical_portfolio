export type DomainSlug = "devops-cloud" | "data" | "speaking";

export type ContentStatus = "confirmed" | "draft" | "placeholder";

export type NavigationItem = {
  label: string;
  href: string;
  section?: string;
};

export type SiteCounter = {
  id: "members" | "programmes" | "students";
  label: string;
  value: number | null;
};

export type SocialLink = {
  label: "GitHub" | "LinkedIn";
  href: string | null;
};

export type SiteConfig = {
  siteName: string;
  displayName: string;
  tagline: string;
  introduction: string;
  educationSummary: string;
  expertise: readonly string[];
  counters: readonly SiteCounter[];
  navigation: readonly NavigationItem[];
  email: string | null;
  socials: readonly SocialLink[];
  resumePath: `/${string}.pdf` | null;
  interests: readonly string[];
  languages: readonly string[];
};

type DomainActivity = {
  title: string;
  description: string;
};

export type Domain = {
  slug: DomainSlug;
  label: string;
  title: string;
  pitch: string;
  href: `/domains/${DomainSlug}`;
  pose: "engineer" | "scientist" | "speaker";
  activities: readonly [DomainActivity, DomainActivity, DomainActivity];
  skills: readonly string[];
  tools: readonly string[];
};

export type TimelineEntry = {
  id: string;
  kind: "education" | "experience" | "community";
  title: string;
  organization: string;
  period: string | null;
  summary: string;
  domain: DomainSlug | null;
  status: ContentStatus;
};

export type AchievementType =
  "award" | "certification" | "hackathon" | "speaking" | "milestone";

export type Achievement = {
  id: string;
  title: string;
  type: AchievementType;
  year: number | null;
  description: string;
  evidenceUrl: string | null;
  domain: DomainSlug | null;
  status: ContentStatus;
};

export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  status: ContentStatus;
};

export type ProjectCardData = {
  title: string;
  slug: string;
  summary: string;
  domain: DomainSlug;
  domainLabel: string;
  date: string | null;
  status: "Concept" | "In progress" | "Completed";
  stack: readonly string[];
};
