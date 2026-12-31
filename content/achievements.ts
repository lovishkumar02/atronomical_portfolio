import type { Achievement, AchievementType } from "@/lib/types";

export const achievementLabels: Record<AchievementType, string> = {
  award: "Award",
  certification: "Certification",
  hackathon: "Hackathon",
  speaking: "Speaking",
  milestone: "Milestone",
};

export const achievements: readonly Achievement[] = [
  {
    id: "nasa-space-apps",
    title: "NASA Space Apps Challenge global nominee",
    type: "hackathon",
    year: 2026,
    description:
      "Team Friday?s EarthSignal was nominated for global judging. I led much of the data analysis for our map of environmental trends across 735 Indian districts.",
    evidenceUrl: null,
    domain: "data",
    status: "confirmed",
  },
  {
    id: "russian-indian-youth-fest",
    title: "2nd Russian-Indian Youth Fest",
    type: "milestone",
    year: 2026,
    description:
      "I led speaker coordination and stage management, working with organisers and event teams to keep sessions running smoothly.",
    evidenceUrl: null,
    domain: "speaking",
    status: "confirmed",
  },
  {
    id: "hpair-impact-challenge",
    title: "HPAIR Impact Challenge winner",
    type: "award",
    year: 2025,
    description:
      "I won the Impact Challenge at the University of Tokyo after studying existing approaches to a global development problem, identifying gaps and designing a solution for the local context. I?m working with Kopernik to put the solution into practice.",
    evidenceUrl:
      "https://www.linkedin.com/posts/lovishkumar07_a-prestigious-win-at-the-most-prestigious-activity-7367160605767630848-QNU4",
    domain: null,
    status: "confirmed",
  },
  {
    id: "iit-roorkee",
    title: "AI, data and climate at IIT Roorkee",
    type: "speaking",
    year: null,
    description:
      "I joined a panel at IIT Roorkee to discuss how AI and data can help address climate challenges.",
    evidenceUrl: null,
    domain: "speaking",
    status: "confirmed",
  },
  {
    id: "iit-madras-leadership",
    title: "Leadership and programme recognition at IIT Madras",
    type: "milestone",
    year: null,
    description:
      "IIT Madras recognised my work leading student initiatives, engaging students and coordinating programmes.",
    evidenceUrl: null,
    domain: null,
    status: "confirmed",
  },
  {
    id: "young-changemakers",
    title: "Young Changemakers Dialogue",
    type: "milestone",
    year: null,
    description:
      "I took part in a discussion at the American Center in New Delhi about youth leadership and community engagement.",
    evidenceUrl: null,
    domain: "speaking",
    status: "confirmed",
  },
  {
    id: "haryana-milestone",
    title: "Haryana achievement — title to confirm",
    type: "milestone",
    year: null,
    description:
      "Preview placeholder — event, result, organizer and credential details are pending confirmation.",
    evidenceUrl: null,
    domain: null,
    status: "placeholder",
  },
];

export const visibleAchievements = achievements
  .filter(
    ({ status }) =>
      status === "confirmed" || process.env.NODE_ENV === "development",
  )
  .sort((a, b) => (b.year ?? 0) - (a.year ?? 0));
