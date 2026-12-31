import type { SiteConfig } from "@/lib/types";

function optionalPublicUrl(value: string | undefined) {
  return value?.startsWith("https://") ? value : null;
}

export const siteConfig: SiteConfig = {
  siteName: "Mission Control",
  displayName: "Lovish Kumar",
  tagline: "Data analyst. Developer. Climate educator.",
  introduction:
    "I build dashboards, connect AI models to applications and lead youth programmes at Climate Cadets Collective. For EarthSignal, I helped map climate trends across 735 Indian districts.",
  educationSummary:
    "I study Data Science at IIT Madras and Computer Science and Engineering at UIET, Maharshi Dayanand University in Rohtak. I won the HPAIR Impact Challenge at the University of Tokyo, and my team earned a NASA Space Apps global nomination for EarthSignal.",
  expertise: [
    "Data Analysis",
    "Machine Learning",
    "Backend Development",
    "LLM Tooling",
    "Climate Education",
    "Public Speaking",
  ],
  counters: [
    { id: "members", label: "C-Cube members", value: 600 },
    { id: "programmes", label: "Initiatives led", value: 20 },
    { id: "students", label: "Students reached", value: 600 },
  ],
  navigation: [
    { label: "Home", href: "/", section: "home" },
    { label: "Planets", href: "/#domains", section: "domains" },
    { label: "About", href: "/#about", section: "about" },
    { label: "Projects", href: "/projects" },
    { label: "Blog", href: "/blog" },
    { label: "Achievements", href: "/achievements" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ],
  email:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "iamlovishkumar@gmail.com",
  socials: [
    {
      label: "GitHub",
      href:
        optionalPublicUrl(process.env.NEXT_PUBLIC_GITHUB_URL) ??
        "https://github.com/lovishkumar02",
    },
    {
      label: "LinkedIn",
      href:
        optionalPublicUrl(process.env.NEXT_PUBLIC_LINKEDIN_URL) ??
        "https://www.linkedin.com/in/lovishkumar07",
    },
  ],
  resumePath: null,
  interests: [],
  languages: ["Hindi (native)", "English (proficient)", "French (A2)"],
};
