import type { DomainSlug } from "@/lib/types";

type PlanetProps = {
  domain: DomainSlug;
  className?: string;
};

export function Planet({ domain, className = "" }: PlanetProps) {
  return (
    <div
      aria-hidden="true"
      data-domain={domain}
      className={`planet planet--${domain} ${className}`}
    >
      <span className="planet__surface" />
      <span className="planet__ring" />
      {domain === "devops-cloud" && <Satellite className="planet-satellite" />}
      {domain === "data" && (
        <svg className="constellation" viewBox="0 0 100 100" fill="white">
          <path
            d="m15 54 21-29 20 19 22-13 6 31-33 16-26-10L15 54m41-10-5 34"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          {[
            [15, 54],
            [36, 25],
            [56, 44],
            [78, 31],
            [84, 62],
            [51, 78],
            [25, 68],
          ].map(([cx, cy]) => (
            <circle key={cx} cx={cx} cy={cy} r="3" />
          ))}
        </svg>
      )}
      {domain === "speaking" && <span className="signal-arcs" />}
    </div>
  );
}

export function Orbit({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`orbit-path ${className}`} />;
}

export function Satellite({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`satellite ${className}`}>
      <span className="satellite__panel" />
      <span className="satellite__body" />
      <span className="satellite__panel" />
    </span>
  );
}

export function Rocket({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`rocket ${className}`}>
      <span className="rocket__window" />
      <span className="rocket__flame" />
    </span>
  );
}

export function Skyline({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`skyline ${className}`}>
      {[
        28, 52, 36, 74, 42, 26, 60, 38, 82, 48, 30, 68, 42, 22, 54, 76, 30, 46,
        24,
      ].map((height, index) => (
        <span key={index} style={{ height: `${height}%` }} />
      ))}
    </span>
  );
}

export function PosePlaceholder({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`pose-placeholder ${className}`}
      role="img"
      aria-label={label}
    >
      <span className="pose-placeholder__helmet" />
      <span className="pose-placeholder__body" />
      <span className="pose-placeholder__badge" />
    </div>
  );
}
