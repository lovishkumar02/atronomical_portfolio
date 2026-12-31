import { ContactForm } from "@/components/contact/ContactForm";
import { ContactLinks } from "@/components/sections/ContactLinks";
import { Astra } from "@/components/visual/Astra";
import { Satellite } from "@/components/visual/SpaceIllustrations";
import { siteConfig } from "@/content/site";
import "@/styles/contact.css";

import { pageMetadata } from "@/lib/discovery";

export const metadata = pageMetadata(
  "/contact",
  "Contact",
  `Send ${siteConfig.displayName} a message about engineering, data or speaking.`,
);

export default function ContactPage() {
  return (
    <div className="contact-page mx-auto max-w-7xl px-gutter py-10 md:py-16">
      <header className="max-w-3xl">
        <p className="font-mono text-sm tracking-label text-accent-soft uppercase">
          Communications channel open
        </p>
        <h1 className="mt-3 text-hero">Transmit a signal</h1>
        <p className="mt-5 max-w-prose text-lg text-muted">
          Have a project, a data question or a stage to fill? Send the details
          and I’ll reply as soon as the signal reaches Mission Control.
        </p>
      </header>

      <div className="contact-layout mt-10 md:mt-14">
        <ContactForm />

        <aside className="contact-aside" aria-label="Direct contact options">
          <div className="contact-orbit" aria-hidden="true">
            <Satellite className="contact-satellite" />
            <span className="contact-signal contact-signal-one" />
            <span className="contact-signal contact-signal-two" />
          </div>
          <div className="contact-astra">
            <Astra pose="upright" sizes="(min-width: 64rem) 28rem, 70vw" />
          </div>
          <div className="glass-panel relative z-10 space-y-3 p-panel">
            <h2 className="text-xl">Prefer a direct channel?</h2>
            <ContactLinks />
            <p className="text-sm text-muted">
              No tracking pixels, mailing lists or automated follow-ups.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
