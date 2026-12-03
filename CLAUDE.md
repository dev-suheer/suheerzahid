# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev     # Next dev server (Turbopack) on :3000
npm run build   # production build
npm run start   # serve the production build
npm run lint    # eslint (flat config, eslint-config-next)
npx tsc --noEmit  # typecheck; there is no `typecheck` script
```

There is no test framework in this project.

## What this is

A single-page personal portfolio (Next.js 16 App Router, React 19, Tailwind v4, shadcn/ui "base-nova" style, framer-motion). `src/app/page.tsx` renders every section in order into one scrolling page; the navbar links are in-page anchors (`#projects`, `#skills`, …) matching each section's `id`. Adding a "page" usually means adding a section component to that list, not a route.

## Architecture

**Content lives in `src/data/`, presentation in `src/components/sections/`.** Each data file exports a typed array (`projects`, `skillCategories`, `experiences`, `certifications`, `testimonials`, `socials`, `blogPosts`) plus its interface. Editing portfolio content — a new job, project, or skill — is a data-file change; the matching section component maps over the array and needs no edit.

**Icons are stored as strings and resolved through a local `iconMap`.** Data files cannot import lucide components (they'd force the data module client-side), so `skillCategory.icon` is `"Globe"` and [skills.tsx](src/components/sections/skills.tsx) maps it to the component with a fallback. Adding a data entry with a new icon name requires adding that name to the section's `iconMap` or it silently falls back.

**Project cards use `project.image` as the cover** (`next/image`, `fill`, 16:10). Every project currently points at the placeholder `public/images/projects/placeholder.svg`; drop real screenshots into `public/images/projects/` and update the path. `project.gradient` tints the cover behind the image.

**Skills render as a three-column list**, one column per category, each tool showing `skill.kind` (a short type label such as Framework or Database) instead of a proficiency number.

**The hero ([hero.tsx](src/components/sections/hero.tsx)) is the one hand-animated section.** It uses the cut-out portrait `public/images/suheer.png` (transparent PNG; the head deliberately overflows the card above it), pointer-driven tilt/parallax, a `RotatingWord`, and `CountUp` stats derived from data files. Every looping or pointer-driven effect is gated on `useReducedMotion()`; keep that when adding motion. On mobile the portrait renders first (`order-first lg:order-last`) and the text centres. The shared PKT clock lives in `src/hooks/use-local-time.ts`.

**Animation wrappers in `src/components/motion/`.** `FadeIn` (scroll-triggered, `once: true`, directional) wraps single blocks; `StaggerChildren` + the exported `staggerItem` variant wrap grids — children must be `motion.div`s with `variants={staggerItem}`. Reuse these rather than hand-writing `whileInView`. Any component using them, or framer-motion directly, needs `"use client"`.

**`SectionHeading`** is the shared section header — it takes `label` (a plain word like `"Projects"`, rendered by `Eyebrow` as a cyan mono uppercase label; no decorative rule before it), `title`, optional `description`, and `align` (default `"left"`). It already wraps itself in `FadeIn`.

## Styling

- Tailwind v4, CSS-first: no `tailwind.config.*`. Theme tokens and custom utilities are all in [globals.css](src/app/globals.css), with `@theme inline` mapping CSS vars to Tailwind color names.
- **Dark-only by design.** `<html>` in [layout.tsx](src/app/layout.tsx#L44) hardcodes `className="dark"`, and `:root` and `.dark` in globals.css hold identical dark oklch values. Don't add light-mode variants or a theme toggle unless asked — there is no light palette to switch to.
- **Typography is a fixed system — use it, don't hand-pick sizes.** Fonts (loaded in [layout.tsx](src/app/layout.tsx) via `next/font`): Bricolage Grotesque for headings (`font-heading`, applied to h1–h4 automatically), DM Sans for body (`font-sans`), JetBrains Mono for labels/code (`font-mono`). Text styles are the `type-*` classes at the bottom of [globals.css](src/app/globals.css) (`type-display`, `type-h2`, `type-subhead`, `type-h3`, `type-stat`, `type-lead`, `type-body`, `type-label`, `type-meta`, `type-tag`); sizes are fluid `clamp()` values tuned for ~360px phones up to ~1440px desktops, and the table in that file lists what each is for. Nothing goes below 11px. Tailwind utilities override these classes, so add `text-*`/`tracking-*` only for a deliberate exception.
- Dashed dividers use the `dashed-t` class (gradient-drawn, 4px dash / 4px gap), not `border-dashed`.
- Other custom utilities in globals.css: `gradient-text`, `neon-glow`, `gradient-border`, `bg-grid`.
- **Page-wide cursor light:** [cursor-glow.tsx](src/components/layout/cursor-glow.tsx), mounted once in layout, is a fixed `-z-10` layer (styles under `.cursor-glow` in globals.css) that paints a soft cyan glow under the pointer; it deliberately does not highlight the grid. Don't add per-section spotlights. Hidden on touch devices and under reduced motion.
- **Responsive checks:** test at 320px, 360px, 768px and 1024px, not just phone and desktop. Tablet (768) is where multi-column layouts get cramped, so three-column grids start at `lg`.
- **Narrow-phone overflow is usually invisible:** sections and cards use `overflow-hidden`, so too-wide content gets silently clipped instead of causing a horizontal scrollbar. A `scrollWidth` check will not catch it. Common causes here: a single-column `grid` with no explicit template grows to its widest child's min-content (use `grid-cols-[minmax(0,1fr)]`), fixed `min-w-*` tiles side by side, `whitespace-nowrap` rows, and two-up button rows (stack them below `min-[400px]`). The accent is `--primary` / `--neon` (cyan `oklch(0.75 0.18 195)`), often paired with purple in gradients.
- Section shell convention: `<section id="x" className="py-16 sm:py-20 px-6">` with an inner `mx-auto max-w-6xl`. Cards use `border-border/50 bg-card/50 backdrop-blur-sm`.
- shadcn components go in `src/components/ui/` (`npx shadcn@latest add ...`, config in [components.json](components.json)). `cn()` from `@/lib/utils` merges classes. Brand marks GitHub/X/LinkedIn are hand-rolled SVGs in [icons.tsx](src/components/ui/icons.tsx); everything else is lucide-react.

## Gotchas

- Remote images are `next/image` from Unsplash and a Shopify CDN — any new remote host must be added to `images.remotePatterns` in [next.config.ts](next.config.ts).
- Testimonials marked `placeholder: true` in `src/data/testimonials.ts` render in `npm run dev` only (with a "dev only" badge) and are filtered out of production builds; the whole section disappears in production while every entry is a placeholder.
- The Blog section and `src/data/blog.ts` exist but are commented out of [page.tsx:17](src/app/page.tsx#L17).
- Social/contact links are currently hardcoded in `hero.tsx`, `footer.tsx` and the `channels` array in `contact.tsx` and do **not** read from `src/data/socials.ts`; the two sources also disagree on the GitHub URL. Update the hardcoded ones (or wire the sections to `socials`) when changing links.
