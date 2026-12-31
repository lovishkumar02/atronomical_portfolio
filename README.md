# Mission Control

Mission Control is Lovish Kumar's space-themed portfolio. The homepage routes visitors through three planets—DevOps & Cloud, Data, and Public Speaking—while projects and articles are loaded from validated MDX.

## Local development

This project requires Node.js 22.13 or newer and pnpm 12.30.1.

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Before opening a preview, run the same checks as CI:

```bash
pnpm lint
pnpm typecheck
pnpm build
```

## Environment

Copy `.env.example` to `.env.local` and fill only the values available for the current environment.

| Variable                    | Purpose                                                                          |
| --------------------------- | -------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`      | Canonical production origin, such as `https://example.com`. Leave unset locally. |
| `NEXT_PUBLIC_GITHUB_URL`    | Public GitHub profile link.                                                      |
| `NEXT_PUBLIC_LINKEDIN_URL`  | Public LinkedIn profile link.                                                    |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public fallback email shown on the site.                                         |
| `CONTACT_TO_EMAIL`          | Private destination for contact-form messages.                                   |
| `CONTACT_FROM_EMAIL`        | Verified Resend sender. Falls back to the Resend onboarding sender.              |
| `RESEND_API_KEY`            | Private API key used only by the contact route.                                  |

Preview deployments are intentionally `noindex`. A deployment becomes indexable only when it is a production build with a valid public `NEXT_PUBLIC_SITE_URL` and is not a Vercel preview.

## Publishing content

### Add a project

1. Copy an existing file in `content/projects` and give it a kebab-case filename and unique `slug`.
2. Complete every frontmatter field. Valid domains are `devops-cloud`, `data`, and `speaking`.
3. Keep concepts as `draft: true`. Use `Completed` or `In progress` for published projects and set `date: null` when the date is unknown.
4. Run `pnpm build`. The content loader reports the file and invalid field when validation fails.

Projects feed the homepage, project explorer, domain pages, sitemap, and detail routes from the same source.

### Publish a post

1. Copy an entry in `content/blog` and set a unique kebab-case `slug`.
2. Write the article below the YAML frontmatter. Heading links and code highlighting are generated from the MDX body.
3. Add a `YYYY-MM-DD` date and set `draft: false` only after approval.
4. Run `pnpm build` and inspect the article, blog archive, RSS feed, sitemap, and previous/next navigation.

Drafts are visible during local development but excluded from production lists, routes, feeds, and discovery files.

### Replace Astra artwork

1. Add the approved transparent PNG to `public`.
2. Update the corresponding import in `lib/assets.ts`.
3. Keep the descriptive alt text accurate and retain the source image's intrinsic dimensions.
4. Check the hero, About, Contact, and 404 compositions at phone and desktop widths before publishing.

## Release checklist

- Resolve or explicitly accept every item in `TODO_CONTENT.md`.
- Configure all production environment variables and verify the Resend sender domain.
- Test contact validation, successful delivery, retry behavior, and direct-contact fallbacks.
- Follow the main journeys with keyboard only: navigation, planet map, project filters, blog filters, gallery lightbox, and contact form.
- Check reduced motion, visible focus, heading order, contrast, and descriptive names with assistive technology.
- Inspect Home and one domain page at representative phone and desktop widths in Chrome, Safari, Firefox, and Edge.
- Run Lighthouse against the production preview. Targets are 90+ Performance and 95+ Accessibility, Best Practices, and SEO; record actual results rather than assuming them from a successful build.
- Verify canonical URLs, the generated social image, app icon, `/robots.txt`, `/sitemap.xml`, and `/blog/rss.xml` using the production origin.

The current placeholder and unconfirmed copy is tracked in `TODO_CONTENT.md`; do not treat those entries as production-approved facts.
