import type { Domain } from "@/lib/types";

export function DomainAstra({
  pose,
  label,
}: {
  pose: Domain["pose"];
  label: string;
}) {
  return (
    <svg
      className="domain-astra"
      viewBox="0 0 120 150"
      role="img"
      aria-label={label}
      fill="#fff1dc"
      stroke="#15213d"
      strokeWidth="3"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <rect x="28" y="56" width="64" height="46" rx="10" fill="#7887a1" />
      <path d="M40 93 25 117l-10 3q-6 6 1 12l21 1 21-25 10 26 15 6q10-1 8-11l-8-8-4-28Z" />
      <path
        d="m23 116 14 10m33 5 14-8"
        stroke="var(--accent)"
        strokeWidth="5"
      />
      <rect x="35" y="54" width="50" height="52" rx="14" />
      <path d="M36 92h48v9H36z" fill="#344266" />
      <rect x="53" y="91" width="14" height="11" rx="3" fill="var(--accent)" />
      <circle cx="60" cy="79" r="6" fill="var(--accent)" />
      <ellipse
        cx="60"
        cy="79"
        rx="13"
        ry="4"
        fill="none"
        transform="rotate(-26 60 79)"
      />
      <path d="M33 64Q16 71 13 87l12 6 14-17" />
      <circle cx="18" cy="90" r="9" fill="#334269" />
      <circle cx="60" cy="37" r="33" />
      <ellipse cx="60" cy="37" rx="27" ry="25" fill="#273a60" />
      <path
        d="M39 36q1-13 14-17"
        fill="none"
        stroke="#c0fffa"
        strokeWidth="5"
      />
      <path d="M44 50q17 13 34-2" fill="none" stroke="var(--accent)" />
      <rect x="86" y="30" width="10" height="17" rx="5" fill="var(--accent)" />
      {pose === "engineer" && (
        <g>
          <path d="M79 66q10 4 17-9l12 6q-5 23-27 18" />
          <path d="m95 62 8-28 7 2-8 28Z" fill="#a9b9cf" />
          <path d="m103 39-6-9 4-10 3 10 7 2 6-8-1 12-7 5Z" fill="#a9b9cf" />
          <circle cx="100" cy="59" r="9" fill="#334269" />
        </g>
      )}
      {pose === "scientist" && (
        <g>
          <path d="M80 66q18 4 20 22l-11 6-12-16" />
          <rect
            x="61"
            y="66"
            width="38"
            height="30"
            rx="4"
            fill="#223458"
            transform="rotate(10 80 81)"
          />
          <path
            d="m68 83 8-6 6 5 10-8"
            fill="none"
            stroke="var(--accent-soft)"
          />
          <circle cx="96" cy="89" r="8" fill="#334269" />
        </g>
      )}
      {pose === "speaker" && (
        <g>
          <path d="M81 70q14 14 23-5l-9-8q-7 10-15 4" />
          <path d="m95 61-9-17 6-3 10 17Z" fill="#9aa9bd" />
          <circle cx="87" cy="39" r="9" fill="var(--accent)" />
          <circle cx="98" cy="61" r="9" fill="#334269" />
        </g>
      )}
    </svg>
  );
}
