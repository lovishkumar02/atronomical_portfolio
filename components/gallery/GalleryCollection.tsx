"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { startTransition, useRef, useState } from "react";
import type { GalleryItem } from "@/lib/types";

const GalleryLightbox = dynamic(() => import("./GalleryLightbox"), {
  loading: () => (
    <div className="gallery-lightbox-loading" role="status">
      Tuning visual signal&hellip;
    </div>
  ),
});

export function GalleryCollection({
  items,
}: {
  items: readonly GalleryItem[];
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function closeLightbox() {
    const trigger =
      activeIndex === null ? null : triggerRefs.current[activeIndex];
    setActiveIndex(null);
    requestAnimationFrame(() => trigger?.focus());
  }

  function showItem(index: number) {
    setActiveIndex(index);
  }

  return (
    <>
      <p className="sr-only" id="gallery-instructions">
        Open a photo for a larger view. In the viewer, use the previous and next
        buttons or the left and right arrow keys to browse.
      </p>
      <div className="gallery-grid" aria-describedby="gallery-instructions">
        {items.map((item, index) => (
          <figure key={item.id} className="gallery-entry">
            <button
              ref={(node) => {
                triggerRefs.current[index] = node;
              }}
              type="button"
              className="gallery-porthole"
              aria-label={`Open photo: ${item.caption}`}
              onClick={() => startTransition(() => showItem(index))}
            >
              <span
                className="gallery-porthole__image"
                style={{ aspectRatio: `${item.width} / ${item.height}` }}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes="(min-width: 1280px) 24rem, (min-width: 768px) 33vw, 100vw"
                />
              </span>
              <span className="gallery-porthole__shine" aria-hidden="true" />
            </button>
            <figcaption>{item.caption}</figcaption>
          </figure>
        ))}
      </div>

      {activeIndex !== null && (
        <GalleryLightbox
          items={items}
          activeIndex={activeIndex}
          onChange={showItem}
          onClose={closeLightbox}
        />
      )}
    </>
  );
}
