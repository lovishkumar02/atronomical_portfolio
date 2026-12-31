"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";

export function ReadingProgress() {
  const bar = useRef<HTMLProgressElement>(null);

  useEffect(() => {
    const article = bar.current?.closest("article");
    if (!article) return;
    function update() {
      if (!bar.current || !article) return;
      const { top, height } = article.getBoundingClientRect();
      const offset = parseFloat(
        getComputedStyle(document.documentElement).scrollPaddingTop,
      );
      const distance = height - window.innerHeight + offset;
      bar.current.value = distance > 0 ? (offset - top) / distance : 1;
    }
    const observer = new ResizeObserver(update);
    observer.observe(article);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <progress
      ref={bar}
      className="reading-progress"
      aria-label="Reading progress"
      value={0}
      max={1}
    />
  );
}

export function ShareArticle({ title }: { title: string }) {
  const [message, setMessage] = useState("");
  const [fallback, setFallback] = useState("");

  async function share() {
    const url = window.location.origin + window.location.pathname;
    setMessage("");
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setMessage("Link copied");
    } catch {
      setFallback(url);
      setMessage("Copy the article link below");
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="secondary" onClick={share}>
          Share article
        </Button>
        <span role="status" className="text-sm text-muted">
          {message}
        </span>
      </div>
      {fallback && (
        <input
          aria-label="Article link"
          className="w-full rounded bg-panel p-2"
          readOnly
          value={fallback}
          onFocus={(event) => event.target.select()}
        />
      )}
    </div>
  );
}
