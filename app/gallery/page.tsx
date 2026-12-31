import { GalleryCollection } from "@/components/gallery/GalleryCollection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Satellite } from "@/components/visual/SpaceIllustrations";
import { galleryItems } from "@/content/gallery";
import { siteConfig } from "@/content/site";
import "@/styles/gallery.css";

import { pageMetadata } from "@/lib/discovery";

export const metadata = pageMetadata(
  "/gallery",
  "Gallery",
  `Photos from projects, talks and communities in ${siteConfig.displayName}’s orbit.`,
);

export default function GalleryPage() {
  const publishedItems = galleryItems.filter(
    ({ status }) => status === "confirmed",
  );

  return (
    <div className="gallery-page mx-auto max-w-7xl px-gutter py-10 md:py-16">
      <header className="gallery-heading">
        <SectionHeading title="Gallery" level="h1" />
        <p className="max-w-2xl text-pretty text-muted">
          Field notes from projects, stages and communities encountered along
          the mission.
        </p>
      </header>

      {publishedItems.length ? (
        <GalleryCollection items={publishedItems} />
      ) : (
        <section
          className="gallery-empty glass-panel"
          aria-labelledby="gallery-empty-title"
        >
          <div className="gallery-empty__signal" aria-hidden="true">
            <span className="gallery-empty__orbit" />
            <Satellite />
          </div>
          <p className="font-mono text-xs tracking-label text-accent-soft uppercase">
            Signal pending
          </p>
          <h2 id="gallery-empty-title" className="mt-2 text-2xl md:text-3xl">
            Awaiting visual transmissions
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-pretty text-muted">
            Approved mission photos will appear here once their captions,
            dimensions and publishing permissions are confirmed.
          </p>
        </section>
      )}
    </div>
  );
}
