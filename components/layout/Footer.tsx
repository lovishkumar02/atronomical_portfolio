import Link from "next/link";
import { Rocket, Skyline } from "@/components/visual/SpaceIllustrations";
import { siteConfig } from "@/content/site";

export function Footer() {
  return (
    <footer className="mx-auto max-w-7xl px-gutter">
      <div className="launch-site" aria-hidden="true">
        <Rocket />
        <Skyline />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-glow py-6 text-sm text-muted">
        <p>
          © {new Date().getFullYear()} {siteConfig.displayName}
        </p>
        <nav aria-label="Footer" className="flex flex-wrap gap-5">
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          {siteConfig.socials.map(({ label, href }) =>
            href ? (
              <a key={label} href={href}>
                {label}
              </a>
            ) : null,
          )}
        </nav>
      </div>
    </footer>
  );
}
