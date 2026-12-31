import { siteConfig } from "@/content/site";

export function ContactLinks() {
  const { email, socials } = siteConfig;
  if (!email && !socials.some(({ href }) => href)) {
    return <p className="text-sm text-muted">Contact details are pending.</p>;
  }
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2 text-base text-accent-soft underline underline-offset-4">
      {email && (
        <a className="break-all" href={`mailto:${email}`}>
          {email}
        </a>
      )}
      {socials.map(
        ({ label, href }) =>
          href && (
            <a key={label} href={href}>
              {label}
            </a>
          ),
      )}
    </div>
  );
}
