"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ProjectCarousel({ children }: { children: ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const list = track.current;
    if (!list) return;

    const updateBounds = () => {
      setAtStart(list.scrollLeft <= 1);
      setAtEnd(list.scrollLeft + list.clientWidth >= list.scrollWidth - 1);
    };

    const observer = new ResizeObserver(updateBounds);
    observer.observe(list);
    list.addEventListener("scroll", updateBounds);
    updateBounds();
    return () => {
      observer.disconnect();
      list.removeEventListener("scroll", updateBounds);
    };
  }, []);

  function move(direction: -1 | 1) {
    const list = track.current;
    if (!list) return;
    const [first, second] = list.children;
    if (!first || !second) return;
    const step =
      second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    list.scrollBy({ left: direction * step });
  }

  return (
    <div role="group" aria-roledescription="carousel" aria-label="Projects">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <SectionHeading title="Projects" />
        <div className="flex gap-3">
          <Button
            variant="secondary"
            className="carousel-control"
            aria-label="Previous project"
            aria-controls="project-track"
            aria-disabled={atStart}
            onClick={() => !atStart && move(-1)}
          >
            <span aria-hidden="true">←</span>
          </Button>
          <Button
            variant="secondary"
            className="carousel-control"
            aria-label="Next project"
            aria-controls="project-track"
            aria-disabled={atEnd}
            onClick={() => !atEnd && move(1)}
          >
            <span aria-hidden="true">→</span>
          </Button>
        </div>
      </div>
      <ul
        ref={track}
        id="project-track"
        className="project-track"
        tabIndex={0}
        aria-label="Project previews"
        onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          const direction = event.key === "ArrowLeft" ? -1 : 1;
          if (event.target === event.currentTarget) {
            move(direction);
            return;
          }
          const links = Array.from(event.currentTarget.querySelectorAll("a"));
          const index = links.findIndex((link) => link === event.target);
          links[index + direction]?.focus();
        }}
      >
        {children}
      </ul>
    </div>
  );
}
