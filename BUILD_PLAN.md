# Mission Control — 20-part portfolio build plan

The homepage introduces Lavish as an engineer, data explorer and speaker. Visitors can go directly to projects or follow Astra through three illustrated planets. The space theme carries through the entire site, from the orbit emblem in the navigation to the rocket launching above the footer skyline.

## Art direction

Use the cream suit, indigo outlines, teal trim and violet details of the supplied avatars as the illustration palette. Draw planets with the same bold contours, soft shading and reflected light. Use the two dots and sweeping ring on the chest emblem as the starting point for the site mark and orbit paths.

Place the floating [Avatar 2](public/Avatar_2.png) on the right of the hero, with the raised hand facing the introduction. Place the upright [Avatar 1](public/Avatar_1.png) beside the contact form and satellite. Both are 1024 × 1536 PNGs with alpha. Check the glow against the actual background before choosing display sizes.

Use star charts for navigation, orbital paths for domain selection, signal traces for contact and a flight path for the achievements timeline. Keep labels like Projects, Blog and Contact visible alongside the themed titles.

## Foundation

### 1. Set up the project

Initialize Next.js App Router with pnpm, strict TypeScript, Tailwind, ESLint and Prettier. Set up app, components, content, lib, public and styles directories. Add lint, typecheck and build scripts, a GitHub Actions workflow and an environment template. Record dependency purposes in the change summary.

**Check** — A clean install starts the development server and passes all three scripts.

### 2. Define the visual system

Create CSS tokens for deep navy #01151e, near-black #000a0f, pale text, glass panels, metallic rings and domain accents. Use Space Grotesk for headlines, Inter for body text and JetBrains Mono for small labels. Build reusable buttons, tags, cards, section headings and focus indicators.

**Check** — Text and controls remain legible across all three accent themes, including violet on dark panels.

### 3. Prepare Astra and the illustration library

Map the two supplied PNGs in lib/assets.ts. Use responsive optimized images with reserved dimensions. Create replaceable SVG placeholders for the engineer, scientist, speaker and lost-in-space poses. Draw three planets, orbital paths, a satellite, a rocket and a skyline. Register every illustration centrally.

**Check** — Both supplied poses blend into the background at phone and desktop sizes. A single asset-map edit can replace any placeholder.

### 4. Build the space environment

Layer a fixed navy gradient, three sparse star layers, distant colored glows and occasional shooting stars behind the content. Add slow drift and scroll reveals with CSS and Framer Motion. Keep the area behind text quiet.

**Check** — Reduced motion stops continuous movement and parallax. Content is visible from first render and remains readable with animation disabled.

### 5. Build navigation and the shared layout

Use the orbit emblem as the home link. Create a pinned navigation bar with active section indicators, a skip link and a full-screen mobile menu. Link home sections by anchor and provide direct routes to the full pages. Build the footer with a rocket, skyline, social links and copyright.

**Check** — Keyboard users can open and close the mobile menu, return focus to its trigger and reach every destination. Anchors clear the pinned header.

### 6. Organize personal content

Create typed site configuration, domain, timeline, achievement and gallery files. Put the display name, tagline, counters, navigation, email, socials and resume path in one configuration file. Track missing details in TODO_CONTENT.md. Use the supplied education, C-Cube, Hug4Yourself and Haryana details as draft copy.

**Check** — Every unconfirmed detail is tracked, including name spelling, project domains, dates, metrics and credentials. Preview placeholders are clearly marked.

## Homepage

### 7. Design the hero

Put the name, “Engineer. Data explorer. Speaker.” and two actions on the left. Float Avatar 2 over a diagonal Milky Way on the right. Frame the character with a partial planetary horizon and a few bright stars. Stack the composition on narrow screens.

**Check** — Begin Mission reaches the planet map and View Projects opens the project index. Both actions are easy to find on a phone.

### 8. Add the expertise ticker and About preview

Build the scrolling strip with the six topics from the brief. Follow it with a short introduction, a portrait in a spacecraft porthole and counters for projects, talks and communities. Link to the full About page.

**Check** — The strip pauses on hover and keyboard focus and wraps into a static list with reduced motion. Confirmed counters animate once. Missing numbers show TODO in preview.

### 9. Build Choose Your Planet

Create a wide star chart with three distinct destinations. Give DevOps & Cloud a teal planet with satellite rings, Data Science & Data Engineering a violet planet with a constellation pattern and Public Speaking an orange planet with radiating signal arcs. Pair each with its Astra pose, a short pitch and an Explore link.

**Check** — Hover and keyboard focus highlight the matching orbit and astronaut. All three destinations work by touch. On mobile the map becomes a vertical stack of illustrated links.

### 10. Complete the homepage

Add a scroll-snap project carousel, a five-entry Mission Log timeline, three recent blog cards and a Transmit a Signal section with email and social links. Finish with the shared rocket footer. Use typed preview entries until the content loaders are ready.

**Check** — The sections follow the brief in order. Carousel controls work with keyboard and touch, and every preview links to its full destination.

## Domains and publishing

### 11. Build the three planet pages

Generate /domains/devops-cloud, /domains/data and /domains/speaking from one template. Each page combines its planet, Astra suit and accent with three activity cards, skills, tools, certifications, projects and articles. Link each planet to the next in a loop.

**Check** — Each page shows its own content and theme. The third planet returns to the first. Unknown slugs return a 404.

### 12. Implement the MDX content pipeline

Load projects and posts from content/projects and content/blog. Validate frontmatter, dates, unique slugs and domain values. Exclude drafts from production. Feed the homepage and planet pages from the same loaders.

**Check** — Invalid entries report the file and field at build time. Drafts stay out of public lists, detail routes and feeds.

### 13. Build Projects and case studies

Add domain filters, search and a responsive grid at /projects. Create /projects/[slug] with a cover, overview, problem, solution, impact, stack, architecture diagram, available repository and live links, and next-project navigation.

**Check** — Search and filters work together, empty results offer a reset and each case study opens directly by URL.

### 14. Build Blog and reading tools

Create /blog with a featured article, domain tabs and a card grid. Add reading progress, estimated time, a heading-based table of contents, highlighted code, sharing and previous/next links to /blog/[slug].

**Check** — Heading links land below the navbar, code scrolls inside its block on small screens and reading navigation follows published posts.

## Supporting pages

### 15. Build About and the resume download

Tell the story through a porthole portrait, education and experience timeline, skills by domain and interests outside work. Connect the resume button to the configured PDF when supplied.

**Check** — The timeline uses verified entries and the download opens the intended PDF. Until supplied, the preview identifies the missing file.

### 16. Build Achievements

Create /achievements as a collection of mission patches for awards, certifications, hackathons, speaking and milestones. Add year and type filters. Source the homepage Mission Log from the same entries.

**Check** — Filters and evidence links work, and the homepage shows the latest available entries in order.

### 17. Build Gallery

Create a responsive masonry gallery with porthole frames, captions and descriptive alt text. Load the lightbox on demand and support previous, next, Escape and focus return.

**Check** — Visitors can browse and close the gallery using keyboard or touch, with stable image dimensions during loading.

### 18. Build Contact and the lost-in-space page

Place Avatar 1 beside a satellite and the Transmit a Signal form at /contact. Validate name, email and message on both client and server with Zod. Add a honeypot, sending state, success and retry feedback. Use a serverless route with Resend and provide direct contact links. Give the custom 404 a drifting Astra and a clear route home.

**Check** — Test invalid input, duplicate submission, delivery failure and successful delivery with configured credentials. Verify an unknown URL returns HTTP 404.

## Release

### 19. Complete discovery and accessibility checks

Add per-page metadata, canonical URLs, social previews, Person and Article structured data, sitemap, robots and blog RSS. Check heading order, contrast, keyboard navigation, focus, screen-reader names and reduced motion across the site.

**Check** — Validate the generated feeds and metadata. Test the main visitor paths in Chrome, Safari, Firefox, Edge and mobile browsers.

### 20. Optimize and prepare the Vercel preview

Measure Home and one planet page on mobile. Tune image sizes, font loading, animation cost and client JavaScript. Document how to add a project, publish a post and replace Astra artwork. Prepare a branch preview and verify the contact flow with configured secrets.

**Check** — Target Lighthouse scores of 90+ for Performance and 95+ for Accessibility, Best Practices and SEO. Record actual scores and remaining content gaps. Confirm personal copy and assets before production release.

## Verification throughout

After each part, run pnpm lint, pnpm typecheck and pnpm build in sequence. Review the relevant page at mobile and desktop widths, summarize the changes and record any outstanding content or verification gaps before moving on.
