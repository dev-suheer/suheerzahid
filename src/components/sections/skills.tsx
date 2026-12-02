"use client";

import { motion } from "framer-motion";
import { Globe, Server, Smartphone, type LucideIcon } from "lucide-react";
import type { MouseEvent } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { FadeIn } from "@/components/motion/fade-in";
import { StaggerChildren, staggerItem } from "@/components/motion/stagger-children";
import { cn } from "@/lib/utils";
import { skillCategories, type Skill } from "@/data/skills";
const iconMap: Record<string, LucideIcon> = { Globe, Smartphone, Server };

// Moves the spotlight glow to follow the cursor inside a row.
function trackPointer(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
}

const pad = (n: number) => String(n).padStart(2, "0");

export function Skills() {
  const total = skillCategories.length;

  return (
    <section id="skills" className="py-16 sm:py-20 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          align="left"
          label="// skills"
          title="Tech Stack"
          description="The tools I reach for every day, grouped by the layer of the product they handle."
        />

        <div className="overflow-hidden rounded-2xl border border-border/50 bg-card/40 backdrop-blur-sm">
          {skillCategories.map((cat, i) => {
            const Icon = iconMap[cat.icon] ?? Globe;
            const [featured, ...rest] = cat.skills;

            return (
              <FadeIn key={cat.category} delay={i * 0.1}>
                <div
                  onMouseMove={trackPointer}
                  className={cn(
                    "group/row relative grid gap-8 p-6 sm:p-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,9fr)] lg:gap-12",
                    i > 0 && "border-t border-dashed border-border/60"
                  )}
                >
                  {/* Cursor spotlight */}
                  <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/row:opacity-100 bg-[radial-gradient(500px_circle_at_var(--x,50%)_var(--y,50%),oklch(0.75_0.18_195/7%),transparent_65%)]" />

                  {/* Category */}
                  <div className="relative flex flex-col">
                    <span className="mb-6 font-mono text-xs tracking-widest text-muted-foreground">
                      <span className="text-primary">{pad(i + 1)}</span> / {pad(total)}
                    </span>
                    <div className="mb-4 flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border/50 bg-background/60 transition-colors duration-300 group-hover/row:border-primary/40">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <h3 className="text-2xl font-semibold tracking-tight">{cat.category}</h3>
                    </div>
                    <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
                      {cat.blurb}
                    </p>
                    <span className="mt-6 font-mono text-xs text-muted-foreground lg:mt-auto lg:pt-6">
                      {cat.skills.length} tools
                    </span>
                  </div>

                  {/* Skills */}
                  <StaggerChildren className="relative grid gap-3 sm:grid-cols-2" staggerDelay={0.06}>
                    <SkillTile skill={featured} featured />
                    {rest.map((skill) => (
                      <SkillTile key={skill.name} skill={skill} />
                    ))}
                  </StaggerChildren>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function SkillTile({ skill, featured = false }: { skill: Skill; featured?: boolean }) {
  return (
    <motion.div
      variants={staggerItem}
      className={cn(
        "group/tile relative flex flex-col justify-between gap-6 overflow-hidden rounded-xl border border-border/50 bg-background/40 p-4 transition-colors duration-300 hover:border-primary/40 hover:bg-background/70",
        featured && "sm:col-span-2 sm:p-5"
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground transition-colors group-hover/tile:text-primary">
          {skill.kind}
        </span>
        {featured && (
          <span className="shrink-0 rounded-full border border-primary/30 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-primary">
            Primary
          </span>
        )}
      </div>

      <span
        className={cn(
          "font-semibold tracking-tight",
          featured ? "text-2xl sm:text-3xl" : "text-base"
        )}
      >
        {skill.name}
      </span>
    </motion.div>
  );
}
