"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { TechBadge } from "@/components/ui/tech-badge";
import { StaggerChildren, staggerItem } from "@/components/motion/stagger-children";
import { cn } from "@/lib/utils";
import { experiences } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="py-16 sm:pt-14 sm:pb-16 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Experience"
          title="Where I've Worked"
          description="Not just experience on paper. Experience earned in production."
        />

        <StaggerChildren className="overflow-hidden rounded-2xl border border-border/50 bg-card/40 backdrop-blur-sm">
          {experiences.map((exp, i) => {
            const current = /present/i.test(exp.period);

            return (
              <motion.div
                key={exp.company}
                variants={staggerItem}
                className={cn(
                  "group grid gap-4 p-6 transition-colors duration-300 hover:bg-background/40 sm:p-8 md:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] md:gap-10",
                  i > 0 && "dashed-t"
                )}
              >
                {/* When */}
                <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-3">
                  <span className="type-meta text-primary">
                    {exp.period}
                  </span>
                  {current && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-green-500/30 px-2 py-0.5 type-tag text-green-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                      Current
                    </span>
                  )}
                </div>

                {/* What */}
                <div>
                  <div className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="type-h3 transition-colors group-hover:text-primary">
                      {exp.company}
                    </h3>
                    <span className="text-sm text-muted-foreground">{exp.role}</span>
                  </div>
                  <p className="type-body mb-5 max-w-3xl text-muted-foreground">
                    {exp.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <TechBadge key={t}>{t}</TechBadge>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </StaggerChildren>
      </div>
    </section>
  );
}
