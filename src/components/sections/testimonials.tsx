"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { StaggerChildren, staggerItem } from "@/components/motion/stagger-children";
import { testimonials } from "@/data/testimonials";

// Placeholder testimonials are visible while developing but never shipped.
const visible =
  process.env.NODE_ENV === "production"
    ? testimonials.filter((t) => !t.placeholder)
    : testimonials;

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export function Testimonials() {
  if (visible.length === 0) return null;

  return (
    <section id="testimonials" className="py-16 sm:py-20 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Testimonials"
          title="What Clients Say"
          description="Feedback from the people I've built products with."
        />

        <StaggerChildren className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((t, i) => (
            <motion.figure
              key={`${t.name}-${i}`}
              variants={staggerItem}
              className="relative flex h-full flex-col rounded-2xl border border-border/50 bg-card/40 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-primary/30 sm:p-8"
            >
              {t.placeholder && (
                <span className="absolute right-4 top-4 rounded-full border border-amber-500/40 px-2 py-0.5 type-tag text-amber-400">
                  Placeholder · dev only
                </span>
              )}

              <Quote className="mb-5 h-6 w-6 text-primary/60" aria-hidden />

              <blockquote className="type-body mb-8 text-foreground/90 sm:text-base">
                {t.quote}
              </blockquote>

              <figcaption className="mt-auto flex items-center gap-3 dashed-t pt-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border/50 bg-background/60 font-mono text-xs text-primary">
                  {initials(t.name)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium">{t.name}</span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {t.role}, {t.company}
                  </span>
                </span>
                {t.project && (
                  <span className="shrink-0 rounded-md border border-border/50 px-2 py-0.5 type-tag text-muted-foreground">
                    {t.project}
                  </span>
                )}
              </figcaption>
            </motion.figure>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
