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

**Content lives in `src/data/`, presentation in `src/components/sections/`.** Each data file exports a typed array (`projects`, `skillCategories`, `experiences`, `socials`, `blogPosts`) plus its interface. Editing portfolio content — a new job, project, or skill — is a data-file change; the matching section component maps over the array and needs no edit.

**Icons are stored as strings and resolved through a local `iconMap`.** Data files cannot import lucide components (they'd force the data module client-side), so `skillCategory.icon` is `"Globe"` and [skills.tsx](src/components/sections/skills.tsx) maps it to the component with a fallback. Adding a data entry with a new icon name requires adding that name to the section's `iconMap` or it silently falls back.

**Project cards use `project.image` as the cover** (`next/image`, `fill`, 16:10). Every project currently points at the placeholder `public/images/projects/placeholder.svg`; drop real screenshots into `public/images/projects/` and update the path. `project.gradient` tints the cover behind the image.

**Skill tiles show `skill.kind`** (a short type label such as Framework or Database), not proficiency numbers. The first skill in each category renders as the wide "Primary" tile.

**Animation wrappers in `src/components/motion/`.** `FadeIn` (scroll-triggered, `once: true`, directional) wraps single blocks; `StaggerChildren` + the exported `staggerItem` variant wrap grids — children must be `motion.div`s with `variants={staggerItem}`. Reuse these rather than hand-writing `whileInView`. Any component using them, or framer-motion directly, needs `"use client"`.

**`SectionHeading`** is the shared section header — it takes `label` (the `// section` mono kicker), `title`, and optional `description`, and already wraps itself in `FadeIn`.

## Styling

- Tailwind v4, CSS-first: no `tailwind.config.*`. Theme tokens and custom utilities are all in [globals.css](src/app/globals.css), with `@theme inline` mapping CSS vars to Tailwind color names.
- **Dark-only by design.** `<html>` in [layout.tsx](src/app/layout.tsx#L44) hardcodes `className="dark"`, and `:root` and `.dark` in globals.css hold identical dark oklch values. Don't add light-mode variants or a theme toggle unless asked — there is no light palette to switch to.
- Custom utilities defined in globals.css and used throughout: `gradient-text`, `neon-glow`, `gradient-border`, `bg-grid`. The accent is `--primary` / `--neon` (cyan `oklch(0.75 0.18 195)`), often paired with purple in gradients.
- Section shell convention: `<section id="x" className="py-16 sm:py-20 px-6">` with an inner `mx-auto max-w-6xl`. Cards use `border-border/50 bg-card/50 backdrop-blur-sm`.
- shadcn components go in `src/components/ui/` (`npx shadcn@latest add ...`, config in [components.json](components.json)). `cn()` from `@/lib/utils` merges classes. Brand marks GitHub/X/LinkedIn are hand-rolled SVGs in [icons.tsx](src/components/ui/icons.tsx); everything else is lucide-react.

## Gotchas

- Remote images are `next/image` from Unsplash and a Shopify CDN — any new remote host must be added to `images.remotePatterns` in [next.config.ts](next.config.ts).
- The Blog section and `src/data/blog.ts` exist but are commented out of [page.tsx:17](src/app/page.tsx#L17).
- Social/contact links are currently hardcoded in `hero.tsx`, `footer.tsx` and the `channels` array in `contact.tsx` and do **not** read from `src/data/socials.ts`; the two sources also disagree on the GitHub URL. Update the hardcoded ones (or wire the sections to `socials`) when changing links.
