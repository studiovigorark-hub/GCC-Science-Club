# GCCSC Website TODO

- [ ] Build the mobile-first dark science-lab/deep-space design system using HSL semantic tokens for `#05070d`, `#0b1020`, `#e8ecf5`, `#8b94a7`, electric cyan, and violet; use Space Grotesk, Inter, and JetBrains Mono.
- [ ] Store club name, short name, college, tagline, nav links, button labels, contact details, social links, notice items, and next event date in `src/config/site.ts`; keep editable content in typed files under `src/content/`.
- [ ] Implement every requested route: `/`, `/about`, `/activities`, all six `/activities/*` pages, `/publication`, `/executives`, `/olympiad`, `/membership`, `/login`, `/dashboard`, and a custom `*` 404 page, with no extra pages.
- [ ] Implement the sticky responsive navbar with active-route highlighting, shrink-on-scroll glass effect, scroll progress bar, Activities mega-menu/accordion, mobile full-screen menu, and Executive Login CTA.
- [ ] Implement the footer with placeholder blurb, quick links, all six activity links, placeholder contact details from `site.ts`, social placeholders, and the requested copyright string.
- [ ] Build the home showpiece with dismissible notice ticker, animated particle/constellation canvas with mouse response and reduced-motion fallback, aurora blobs, grain, split headline, two CTAs, scroll indicator, marquee, countdown, placeholder stats, about teaser, six activity cards, olympiad banner, two-row gallery marquee, latest publications, executives teaser, partner placeholders, and final Join Us CTA.
- [ ] Give each inner page an animated page header with title, placeholder description, breadcrumb, and subtle background; implement About mission/vision/story/values, timeline, and gallery lightbox.
- [ ] Implement Activities hub plus one reusable activity template with per-page typed variations: Events, Workshops, Scientific Posts, Projects, STEM Insight, and Tour.
- [ ] Implement Publication magazine layout with cover placeholders, issue labels, search, category filter UI, publication cards, Read buttons, and pagination placeholder.
- [ ] Implement Executives year tabs, grouped member cards, avatar placeholders, bios, social icons, and hover tilt.
- [ ] Implement Olympiad hero/countdown, about, category cards, rounds/timeline, rules, prizes, registration steps, archive, FAQ accordion, and registration CTA.
- [ ] Implement Membership benefits, steps, a react-hook-form + zod application form with loading state and success toast; leave the backend insert hook ready for `membership_applications` with RLS.
- [ ] Implement Executive Login with Executive Code + Password, show/hide password, validation, loading, honest backend-not-connected state, optional Supabase integration, and no hardcoded credentials or sign-up UI.
- [ ] Implement dashboard route guarding, redirect unauthenticated users to `/login`, welcome/logout controls, and non-functional management placeholder cards.
- [ ] Add per-route title/meta descriptions, semantic HTML, alt text for non-decorative visual placeholders, visible focus states, route-change scroll-to-top, and working links/buttons.
- [ ] Add `public/manus-routes.json`, register host diagnostics, run the development server through `webdev.config`, verify all route HTTP responses, and save a checkpoint to `origin/main`.
