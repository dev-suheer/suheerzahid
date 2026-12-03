"use client";

import { motion } from "framer-motion";
import { Globe, Server, Smartphone, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { StaggerChildren, staggerItem } from "@/components/motion/stagger-children";
import { skillCategories } from "@/data/skills";

const iconMap: Record<string, LucideIcon> = { Globe, Smartphone, Server };

const pad = (n: number) => String(n).padStart(2, "0");

export function Skills() {
  return (
    <section id="skills" className="py-16 sm:pt-16 sm:pb-16 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Skills"
          title="Tech Stack"
          description="The tools I reach for every day, across web, mobile and infrastructure."
        />

        <StaggerChildren className="grid divide-y divide-border/50 overflow-hidden rounded-2xl border border-border/50 bg-card/40 backdrop-blur-sm lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {skillCategories.map((cat, i) => {
            const Icon = iconMap[cat.icon] ?? Globe;

            return (
              <motion.div key={cat.category} variants={staggerItem} className="flex flex-col">
                {/* Column header */}
                <div className="flex items-center gap-3 border-b border-border/50 px-6 py-5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/50 bg-background/60">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  <h3 className="type-h3">{cat.category}</h3>
                  <span className="type-meta ml-auto text-muted-foreground">
                    {pad(i + 1)}
                  </span>
                </div>

                {/* Tools */}
                <ul className="py-2 sm:grid sm:grid-cols-2 lg:block">
                  {cat.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="group flex items-center justify-between gap-4 px-6 py-2.5 transition-colors hover:bg-background/40"
                    >
                      <span className="text-[0.9375rem] font-medium transition-colors group-hover:text-primary">
                        {skill.name}
                      </span>
                      <span className="type-tag text-muted-foreground">
                        {skill.kind}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </StaggerChildren>
      </div>
    </section>
  );
}
