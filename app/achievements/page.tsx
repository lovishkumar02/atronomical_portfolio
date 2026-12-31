import { AchievementCollection } from "@/components/achievements/AchievementCollection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { achievementLabels, visibleAchievements } from "@/content/achievements";
import { siteConfig } from "@/content/site";
import "@/styles/achievements.css";

import { pageMetadata } from "@/lib/discovery";

export const metadata = pageMetadata(
  "/achievements",
  "Achievements",
  `Awards, certifications, hackathons, talks and milestones from ${siteConfig.displayName}.`,
);

export default function AchievementsPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-gutter py-10 md:py-16">
      <SectionHeading title="Achievements" level="h1" />
      {visibleAchievements.length ? (
        <AchievementCollection
          entries={visibleAchievements}
          labels={achievementLabels}
        />
      ) : (
        <p className="text-muted">No achievements published yet.</p>
      )}
    </div>
  );
}
