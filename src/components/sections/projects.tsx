"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { TechBadge } from "@/components/ui/tech-badge";
import { StaggerChildren, staggerItem } from "@/components/motion/stagger-children";
import { projects } from "@/data/projects";

export function Projects() {
  return (
    <section id="projects" className="py-16 sm:py-20 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          align="left"
          label="// projects"
          title="What I've Built"
          description="Production apps and client sites I've designed, built, and shipped, live and serving real users right now."
        />

        <StaggerChildren className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <motion.div key={project.title} variants={staggerItem} className="h-full">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm outline-none transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_0_30px_oklch(0.75_0.18_195/15%),0_0_80px_oklch(0.75_0.18_195/5%)] focus-visible:ring-2 focus-visible:ring-primary"
              >
                {/* Cover */}
                <div className="relative aspect-[16/10] overflow-hidden border-b border-border/50">
                  {/* Per-project tint + soft glow behind the image */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`} />
                  <div className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl opacity-60 transition-opacity duration-500 group-hover:opacity-100" />

                  <Image
                    src={project.image}
                    alt={`${project.title} preview`}
                    fill
                    sizes="(min-width: 1024px) 384px, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />

                  {/* Fade the cover into the card body */}
                  <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-transparent to-transparent" />

                  {project.status && (
                    <span className="absolute left-4 top-4 z-10 rounded-full border border-primary/30 bg-background/70 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wide text-primary backdrop-blur-md">
                      {project.status}
                    </span>
                  )}

                  <span className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-border/50 bg-background/70 text-muted-foreground opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100 group-hover:text-primary">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="mb-2 text-xl font-semibold tracking-tight transition-colors group-hover:text-primary">
                    {project.title}
                  </h3>
                  <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <TechBadge key={t}>{t}</TechBadge>
                    ))}
                  </div>
                </div>
              </a>
            </motion.div>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
