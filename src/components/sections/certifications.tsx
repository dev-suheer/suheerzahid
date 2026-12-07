"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { StaggerChildren, staggerItem } from "@/components/motion/stagger-children";
import { cn } from "@/lib/utils";
import { certifications } from "@/data/certifications";

export function Certifications() {
  return (
    <section id="certifications" className="py-16 sm:pt-10 sm:pb-16 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Credentials"
          title="Certifications"
          description="Independently assessed skills. Every certificate links to its public verification page."
        />

        <StaggerChildren className="overflow-hidden rounded-2xl border border-border/50 bg-card/40 backdrop-blur-sm">
          {certifications.map((cert, i) => (
            <motion.a
              key={cert.credentialId}
              variants={staggerItem}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${cert.title}, ${cert.issuer} ${cert.type.toLowerCase()} certification. Verify on ${cert.issuer}`}
              className={cn(
                "group grid grid-cols-[3.75rem_minmax(0,1fr)] items-center gap-x-3.5 gap-y-4 p-4 min-[400px]:grid-cols-[4.5rem_minmax(0,1fr)] min-[400px]:gap-x-4 min-[400px]:p-5 outline-none transition-colors duration-300 hover:bg-background/40 focus-visible:bg-background/40 sm:grid-cols-[7.5rem_minmax(0,1fr)_auto] sm:gap-x-6 sm:p-6",
                i > 0 && "dashed-t"
              )}
            >
              {/* Certificate thumbnail */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-border/60 bg-background/60">
                <Image
                  src={cert.image}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 120px, 72px"
                  className="object-cover opacity-80 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
                />
              </div>

              {/* What */}
              <div className="min-w-0">
                <p className="type-tag mb-1.5 flex items-center gap-1.5 text-muted-foreground">
                  <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-primary" />
                  <span className="truncate">
                    {cert.issuer} · {cert.type}
                  </span>
                </p>
                <h3 className="type-h3 transition-colors group-hover:text-primary">
                  {cert.title}
                </h3>
                <p className="type-body mt-1 hidden text-muted-foreground sm:block">
                  {cert.topics}
                </p>
              </div>

              {/* On phones the topics get their own full-width line */}
              <p className="type-body col-span-2 -mt-1 text-muted-foreground sm:hidden">
                {cert.topics}
              </p>

              {/* When + verify */}
              <div className="col-span-2 flex items-center justify-between gap-4 sm:col-span-1 sm:flex-col sm:items-end sm:gap-2.5">
                <span className="type-meta flex min-w-0 flex-col text-muted-foreground min-[400px]:flex-row min-[400px]:items-center min-[400px]:gap-2">
                  <span>{cert.earned}</span>
                  <span aria-hidden className="hidden text-border min-[400px]:inline">·</span>
                  <span className="whitespace-nowrap">ID {cert.credentialId}</span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border/60 px-3.5 py-1.5 text-sm font-medium transition-colors group-hover:border-primary/40 group-hover:text-primary">
                  Verify
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </motion.a>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
