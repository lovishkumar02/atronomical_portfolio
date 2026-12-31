import type { Metadata } from "next";
import Link from "next/link";
import { Astra } from "@/components/visual/Astra";
import { ButtonLink } from "@/components/ui/Button";
import "@/styles/contact.css";

export const metadata: Metadata = {
  robots: { index: false },
  title: "Lost in space | Mission Control",
  description: "The requested route drifted beyond the star chart.",
};

export default function NotFound() {
  return (
    <div className="lost-page mx-auto grid min-h-[75svh] max-w-6xl items-center gap-8 px-gutter py-12 md:grid-cols-2">
      <div className="relative z-10">
        <p className="font-mono text-sm tracking-label text-accent-soft uppercase">
          Error 404 · Coordinates unknown
        </p>
        <h1 className="mt-3 text-hero">Lost in space</h1>
        <p className="mt-5 max-w-prose text-lg text-muted">
          This route is outside the mapped universe. Return to Mission Control
          or use the project star chart to choose a new destination.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/">Return home</ButtonLink>
          <Link
            href="/projects"
            className="mission-button"
            data-variant="secondary"
          >
            View projects
          </Link>
        </div>
      </div>
      <div className="lost-astra">
        <span className="lost-orbit" aria-hidden="true" />
        <Astra pose="floating" sizes="(min-width: 48rem) 32rem, 80vw" />
      </div>
    </div>
  );
}
