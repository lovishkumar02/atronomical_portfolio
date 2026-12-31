import Link from "next/link";
import { achievementLabels, visibleAchievements } from "@/content/achievements";
import "@/styles/home-previews.css";

export function MissionLog() {
  const entries = visibleAchievements.slice(0, 5);
  if (!entries.length) {
    return <p className="text-muted">No achievements published yet.</p>;
  }
  return (
    <ol className="mission-log">
      {entries.map(({ id, title, description, year, status, domain, type }) => (
        <li key={id} data-domain={domain ?? undefined}>
          <div className="flex flex-wrap items-baseline gap-x-3">
            <h3 className="text-xl">
              <Link href={`/achievements#${id}`} className="hover:underline">
                {title}
              </Link>
            </h3>
            <span className="font-mono text-xs text-accent-soft">
              {achievementLabels[type]}
              {year && ` · ${year}`}
              {status !== "confirmed" && ` · ${status}`}
            </span>
          </div>
          <p className="mt-1 text-base text-muted">{description}</p>
        </li>
      ))}
    </ol>
  );
}
