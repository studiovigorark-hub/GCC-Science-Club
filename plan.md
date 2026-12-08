# GCCSC Website Plan

## Implementation approach

Build the site as a React + Vite + TypeScript single-page application with React Router for the requested route tree, Tailwind CSS with HSL semantic tokens for styling, Framer Motion for transitions and scroll reveals, and reusable typed components for repeated page patterns. All editable copy and collections live in `src/config/site.ts` and `src/content/`, while components receive typed data and stay presentation-focused.

The UI is intentionally placeholder-only: every requested section has a real layout, interaction, and route, but copy that depends on club facts is labeled as placeholder content. The login surface is wired for optional Supabase credentials through environment variables and never contains hardcoded credentials. Without those credentials, it remains an honest not-connected state; the dashboard guard redirects unauthenticated users to `/login`. Membership uses react-hook-form + zod for complete client-side validation and a success toast while clearly marking the persistence hook for a future `membership_applications` table with RLS.

The design system uses Space Grotesk, Inter, and JetBrains Mono; a deep-space palette; glass surfaces; fine borders; cyan/violet light; and a grain layer. The home page layers a performant particle canvas, aurora blobs, marquee strips, countdown and editorial sections. Inner pages share `PageHeader`, `SectionHeading`, `GlassCard`, `SpotlightCard`, `PlaceholderBlock`, `Countdown`, `Gallery`, `ActivityPageTemplate`, and `MemberCard` so future content changes do not require UI edits.

## Project structure

- `src/config/site.ts`: typed brand, navigation, contact, CTA, event, and social configuration.
- `src/content/`: one typed data file per major page and activity route.
- `src/components/`: shared shell, motion, content, card, form, and visual primitives.
- `src/pages/`: route-level page compositions only.
- `src/lib/`: Supabase client boundary and small utility helpers.
- `src/styles/`: global token and utility CSS in `index.css`.
- `public/manus-routes.json`: source route manifest required by Webdev.

## Design direction

### Candidate styles

1. **Probability 0.06 — Orbital Editorial**: science-festival editorial layouts with asymmetrical rails, instrument-panel micro labels, and kinetic cyan/violet light.
2. **Probability 0.04 — Neon Observatory**: high-contrast observatory interface with circular HUD motifs and dramatic full-bleed imagery.
3. **Probability 0.08 — Lab Notebook Noir**: monochrome lab-note surfaces with fluorescent annotations and modular data cards.

**Chosen direction: Orbital Editorial.**

- **Design Movement:** premium science-festival editorial fused with deep-space instrument UI.
- **Core Principles:** confident typography, generous negative space, thin luminous boundaries, and restrained motion that clarifies hierarchy.
- **Color Philosophy:** near-black blue gives the club a focused, nocturnal lab atmosphere; electric cyan signals curiosity and forward motion; violet adds discovery without turning the interface into a generic neon template.
- **Layout Paradigm:** asymmetric editorial compositions with wide hero copy, narrow metadata rails, and offset card clusters instead of a uniform centered dashboard grid.
- **Signature Elements:** constellation canvas network, cyan-to-violet edge glow on hover, and mono eyebrow labels that feel like instrument readouts.
- **Interaction Philosophy:** surfaces respond like scientific instruments—quiet at rest, revealing light, tilt, and detail under deliberate interaction.
- **Animation:** page transitions fade and slide, sections reveal once in viewport, headlines rise word-by-word, count-ups are short and calm, marquees remain subtle, and all heavy motion falls back under `prefers-reduced-motion`.
- **Typography System:** Space Grotesk for display and headings, Inter for readable body copy, JetBrains Mono for eyebrow labels, metadata, and technical annotations.
- **Brand Essence:** a student-led space for science curiosity at Gulshan Commerce College; focused, exploratory, precise.
- **Brand Voice:** concise, observant, and invitational. Example lines: “Make room for the next question.” “A club-shaped launchpad for ideas in motion.”
- **Wordmark & Logo:** a compact `GCCSC` wordmark paired with a four-node orbital mark, using a bracketed mono treatment in tight spaces.
- **Signature Brand Color:** electric cyan `hsl(187 80% 53%)`, used as the recognizable signal for actions and active states.
