"use client";

import { useState } from "react";
import "@/styles/expertise.css";

export function ExpertiseTicker({ topics }: { topics: readonly string[] }) {
  const [paused, setPaused] = useState(false);

  return (
    <div className="expertise" role="group" aria-label="Areas of expertise">
      <button
        type="button"
        className="expertise-control"
        aria-label={
          paused ? "Resume expertise ticker" : "Pause expertise ticker"
        }
        onClick={() => setPaused(!paused)}
      >
        <span aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span>
      </button>
      <div className="expertise-track" data-paused={paused}>
        {[false, true].map((duplicate) => (
          <ul key={String(duplicate)} aria-hidden={duplicate}>
            {topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
