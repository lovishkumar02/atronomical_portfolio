"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { GalleryItem } from "@/lib/types";

type Props = {
  items: readonly GalleryItem[];
  activeIndex: number;
  onChange: (index: number) => void;
  onClose: () => void;
};

export default function GalleryLightbox({
  items,
  activeIndex,
  onChange,
  onClose,
}: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const item = items[activeIndex];
  const hasMultipleItems = items.length > 1;

  function showPrevious() {
    onChange((activeIndex - 1 + items.length) % items.length);
  }

  function showNext() {
    onChange((activeIndex + 1) % items.length);
  }

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (hasMultipleItems && event.key === "ArrowLeft") {
        event.preventDefault();
        showPrevious();
        return;
      }

      if (hasMultipleItems && event.key === "ArrowRight") {
        event.preventDefault();
        showNext();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
      );
      const first = focusable.item(0);
      const last = focusable.item(focusable.length - 1);

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  });

  return (
    <div
      className="gallery-lightbox"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gallery-lightbox-caption"
      ref={dialogRef}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="gallery-lightbox__panel">
        <button
          ref={closeRef}
          type="button"
          className="gallery-lightbox__close"
          onClick={onClose}
        >
          <span aria-hidden="true">&times;</span>
          <span className="sr-only">Close photo viewer</span>
        </button>

        <div className="gallery-lightbox__image">
          <Image
            key={item.id}
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            sizes="(min-width: 1280px) 72rem, 92vw"
          />
        </div>

        {hasMultipleItems && (
          <>
            <button
              type="button"
              className="gallery-lightbox__nav gallery-lightbox__nav--previous"
              onClick={showPrevious}
            >
              <span aria-hidden="true">&larr;</span>
              <span className="sr-only">Previous photo</span>
            </button>
            <button
              type="button"
              className="gallery-lightbox__nav gallery-lightbox__nav--next"
              onClick={showNext}
            >
              <span aria-hidden="true">&rarr;</span>
              <span className="sr-only">Next photo</span>
            </button>
          </>
        )}

        <div className="gallery-lightbox__caption">
          <p id="gallery-lightbox-caption">{item.caption}</p>
          <p className="font-mono text-xs text-muted" aria-live="polite">
            {activeIndex + 1} / {items.length}
          </p>
        </div>
      </div>
    </div>
  );
}
