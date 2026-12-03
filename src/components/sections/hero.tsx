"use client";

import { buttonVariants } from "@/components/ui/button";
import { GithubIcon, LinkedInIcon, XIcon } from "@/components/ui/icons";
import { certifications } from "@/data/certifications";
import { cn } from "@/lib/utils";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight, BadgeCheck, Download } from "lucide-react";
import Image from "next/image";
import { useEffect, useState, type MouseEvent } from "react";

const EASE = [0.21, 0.47, 0.32, 0.98] as const;

const builds = ["web apps", "mobile apps", "admin panels", "REST APIs"];

const socials = [
  { label: "GitHub", href: "https://github.com/dev-suheer", icon: GithubIcon },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/suheer-zahid",
    icon: LinkedInIcon,
  },
  { label: "X / Twitter", href: "https://x.com/suheerzahid_", icon: XIcon },
];

// Tech labels floating around the portrait. `depth` is how far (px) each one
// drifts with the pointer, so nearer-looking labels move more.
const pills = [
  { label: "React", className: "left-0 top-[30%] sm:left-[-6%]", depth: 28, delay: 0.9 },
  {
    label: "Next.js",
    className: "right-0 top-[20%] sm:right-[-4%]",
    depth: 18,
    delay: 1.0,
  },
  {
    label: "Node.js",
    className: "left-[-12%] top-[56%] hidden sm:block",
    depth: 36,
    delay: 1.1,
  },
  {
    label: "React Native",
    className: "right-[-14%] top-[46%] hidden sm:block",
    depth: 24,
    delay: 1.2,
  },
  { label: "AWS", className: "left-[10%] top-[10%]", depth: 14, delay: 1.3 },
];

const certLine = certifications
  .slice(0, 2)
  .map((c) => c.title.replace(/\s*\(.*\)$/, ""))
  .join(" · ");

/* -------------------------------------------------------------------------- */

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-svh items-center overflow-hidden px-6 pb-20 pt-28 lg:pb-24"
    >
      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-10">
        <Intro />
        <Portrait />
      </div>

      <ScrollCue />
    </section>
  );
}

/* --------------------------------- Left ---------------------------------- */

function Intro() {
  const stats = [
    { value: 4, suffix: "+", label: "years experience" },
    { value: certifications.length, label: "certifications" },
  ];

  return (
    <div className="text-center lg:text-left">
      {/* Role */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="mb-5 flex items-center justify-center gap-3 lg:justify-start"
      >
        {/* <motion.span
          aria-hidden
          className="h-px w-10 origin-left bg-primary"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
        /> */}
        <span className="type-label text-[0.8125rem] font-semibold tracking-[0.15em] text-primary sm:text-sm">
          Full Stack Developer
        </span>
      </motion.div>

      {/* Name: one line, each word rises out of a mask */}
      <h1 className="type-display mb-6 whitespace-nowrap">
        {["Suheer", "Zahid"].map((word, i) => (
          <span key={word}>
            {i > 0 && " "}
            <span className="inline-block overflow-hidden pb-[0.1em] align-bottom">
              <motion.span
                className={cn("inline-block", i === 1 && "text-primary")}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.1 + i * 0.12,
                  ease: EASE,
                }}
              >
                {word}
              </motion.span>
            </span>
          </span>
        ))}
      </h1>

      {/* What I build */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.35, ease: EASE }}
        className="type-subhead mb-5 text-foreground/90"
      >
        <span className="sr-only">
          I build {builds.slice(0, -1).join(", ")} and {builds.at(-1)}.
        </span>
        <span aria-hidden>
          I build <RotatingWord words={builds} />
        </span>
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.45, ease: EASE }}
        className="type-lead mx-auto mb-9 max-w-xl text-foreground/65 lg:mx-0"
      >
        Full stack &amp; React Native developer with 4+ years turning complex
        ideas into scalable web apps, mobile experiences and powerful admin
        panels. Deployed and production ready.
      </motion.p>

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.55, ease: EASE }}
        className="mb-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start"
      >
        <div className="grid w-full grid-cols-1 gap-3 min-[400px]:grid-cols-2 sm:flex sm:w-auto">
          <a
            href="#projects"
            className={cn(
              buttonVariants({ size: "lg" }),
              "group h-11 w-full rounded-full px-4 neon-glow sm:w-auto sm:px-6",
            )}
          >
            View my work
            <ArrowUpRight className="ml-1 h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <a
            href="/cv.pdf"
            download="Suheer-Zahid-CV.pdf"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-11 w-full rounded-full px-4 sm:w-auto sm:px-6",
            )}
          >
            <Download className="mr-1 h-4 w-4" />
            Download CV
          </a>
        </div>

        <span className="hidden h-6 w-px bg-border sm:block" />

        <div className="flex items-center gap-1">
          {socials.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <Icon className="h-[18px] w-[18px]" />
            </a>
          ))}
        </div>
      </motion.div>

      {/* Proof */}
      <motion.dl
        initial="hidden"
        animate="visible"
        variants={{
          visible: {
            transition: { staggerChildren: 0.08, delayChildren: 0.7 },
          },
        }}
        className="mx-auto grid w-full max-w-sm grid-cols-2 gap-3 lg:mx-0"
      >
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            variants={statVariants}
            className="min-w-0 rounded-xl border border-border/50 bg-card/40 px-4 py-3 text-left backdrop-blur-sm"
          >
            <dd className="type-stat">
              <CountUp to={s.value} delay={0.8 + i * 0.1} />
              {s.suffix && <span className="text-primary">{s.suffix}</span>}
            </dd>
            <dt className="mt-1 text-[0.8125rem] text-muted-foreground">{s.label}</dt>
          </motion.div>
        ))}
      </motion.dl>
    </div>
  );
}

const statVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

/**
 * Cycles through `words` in place. All words share one grid cell, so the slot
 * is as wide as the longest word (no layout jitter) and its baseline lines up
 * with the surrounding text. Clipping uses clip-path rather than
 * overflow:hidden, because an overflow-hidden inline box takes its baseline
 * from its bottom edge, which lifts the word above the line.
 */
function RotatingWord({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setIndex((n) => (n + 1) % words.length), 2400);
    return () => clearInterval(id);
  }, [reduce, words.length]);

  const previous = (index - 1 + words.length) % words.length;

  return (
    <span className="inline-grid text-left [clip-path:inset(0_-0.2em)]">
      {words.map((word, i) => (
        <motion.span
          key={word}
          className="col-start-1 row-start-1 whitespace-nowrap text-primary"
          initial={false}
          animate={
            i === index ? "current" : i === previous ? "previous" : "next"
          }
          variants={{
            current: { y: "0%", opacity: 1 },
            previous: { y: "-100%", opacity: 0 },
            next: { y: "100%", opacity: 0 },
          }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

function CountUp({ to, delay = 0 }: { to: number; delay?: number }) {
  // Starts at the final value so server HTML and crawlers see the real number.
  const value = useMotionValue(to);
  const text = useTransform(value, (v) => Math.round(v).toString());
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    value.jump(0);
    const controls = animate(value, to, {
      duration: 1.4,
      delay,
      ease: "easeOut",
    });
    return () => controls.stop();
  }, [value, to, delay, reduce]);

  return <motion.span>{text}</motion.span>;
}

/* --------------------------------- Right --------------------------------- */

function Portrait() {
  const reduce = useReducedMotion();

  // Pointer position over the portrait, -0.5..0.5 on each axis, smoothed.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 120, damping: 20, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 120, damping: 20, mass: 0.6 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [7, -7]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [-5, 5]);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  const spin = (duration: number, direction: 1 | -1, from = 0) =>
    reduce
      ? { style: { rotate: from } }
      : {
          initial: { rotate: from },
          animate: { rotate: from + 360 * direction },
          transition: { duration, repeat: Infinity, ease: "linear" as const },
        };

  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.25, ease: EASE }}
      className="relative order-first mx-auto w-full max-w-[300px] [perspective:1200px] sm:max-w-[380px] lg:order-last lg:max-w-[420px]"
    >
      <div className="relative aspect-[4/5]">
        {/* Slowly turning outline frames */}
        <motion.div
          aria-hidden
          {...spin(70, 1, 8)}
          className="absolute inset-[2%] top-[14%] rounded-[2.75rem] border border-primary/25"
        />
        <motion.div
          aria-hidden
          {...spin(95, -1, -14)}
          className="absolute inset-[6%] top-[20%] rounded-[2.5rem] border border-dashed border-foreground/10"
        />

        {/* Tilting card + photo */}
        <motion.div
          style={
            reduce
              ? undefined
              : { rotateX, rotateY, transformStyle: "preserve-3d" }
          }
          className="absolute inset-0"
        >
          <div className="absolute inset-x-0 bottom-0 top-[26%] overflow-hidden rounded-[2rem] border border-border/60 bg-gradient-to-b from-card to-background shadow-2xl shadow-black/40">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,oklch(0.75_0.18_195/24%),transparent_62%)]" />
            <div className="absolute inset-0 bg-grid opacity-70" />
          </div>

          {/* Photo spans the full height so the head rises above the card;
              only the bottom corners are clipped to the card's radius. */}
          <div className="absolute inset-0 overflow-hidden rounded-b-[2rem]">
            <motion.div
              className="absolute inset-0"
              initial={{ clipPath: "inset(100% 0 0 0)" }}
              animate={{ clipPath: "inset(0% 0 0 0)" }}
              transition={{
                duration: 1.2,
                delay: 0.4,
                ease: [0.65, 0, 0.35, 1],
              }}
            >
              <Image
                src="/images/suheer.png"
                alt="Portrait of Suheer Zahid"
                fill
                priority
                sizes="(min-width: 1024px) 420px, (min-width: 640px) 380px, 300px"
                className="object-contain object-bottom"
              />
            </motion.div>
            <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-background/90 to-transparent" />
          </div>
        </motion.div>

        {pills.map((p) => (
          <FloatingPill
            key={p.label}
            {...p}
            sx={sx}
            sy={sy}
            reduce={!!reduce}
          />
        ))}

        {/* Credential card */}
        <motion.a
          href="#certifications"
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 1.1, ease: EASE }}
          className="group absolute left-0 bottom-[7%] z-20 flex items-center gap-3 rounded-2xl border border-border/60 bg-background/80 py-3 pl-3 pr-4 backdrop-blur-xl transition-colors hover:border-primary/40 sm:-left-10"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <BadgeCheck className="h-5 w-5" />
          </span>
          <span>
            <span className="block font-heading text-sm font-semibold leading-tight">
              HackerRank Certified
            </span>
            <span className="type-tag block normal-case tracking-normal text-muted-foreground transition-colors group-hover:text-foreground">
              {certLine}
            </span>
          </span>
        </motion.a>

        {/* Spinning "available" badge */}
        <motion.a
          href="#contact"
          aria-label="Available for work. Get in touch"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 1.3, ease: EASE }}
          className="group absolute right-0 bottom-[24%] z-20 h-20 w-20 sm:-right-8 sm:h-24 sm:w-24"
        >
          <span className="absolute inset-0 rounded-full border border-border/60 bg-background/80 backdrop-blur-xl" />
          <motion.svg
            viewBox="0 0 100 100"
            className="absolute inset-0 h-full w-full"
            aria-hidden
            {...(reduce
              ? {}
              : {
                  animate: { rotate: 360 },
                  transition: {
                    duration: 16,
                    repeat: Infinity,
                    ease: "linear" as const,
                  },
                })}
          >
            <defs>
              <path
                id="hero-badge-circle"
                d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0"
              />
            </defs>
            <text className="fill-muted-foreground font-mono text-[8.5px] uppercase">
              <textPath
                href="#hero-badge-circle"
                textLength="230"
                lengthAdjust="spacing"
              >
                Available for work • Let&apos;s talk •
              </textPath>
            </text>
          </motion.svg>
          <span className="absolute inset-[28%] flex items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:rotate-45 group-hover:scale-110">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </motion.a>
      </div>
    </motion.div>
  );
}

function FloatingPill({
  label,
  className,
  depth,
  delay,
  sx,
  sy,
  reduce,
}: {
  label: string;
  className: string;
  depth: number;
  delay: number;
  sx: MotionValue<number>;
  sy: MotionValue<number>;
  reduce: boolean;
}) {
  const x = useTransform(sx, (v) => v * depth);
  const y = useTransform(sy, (v) => v * depth);

  return (
    <motion.div
      aria-hidden
      style={reduce ? undefined : { x, y }}
      className={cn("absolute z-10", className)}
    >
      <motion.span
        initial={{ opacity: 0, scale: 0.8 }}
        animate={
          reduce
            ? { opacity: 1, scale: 1 }
            : { opacity: 1, scale: 1, y: [0, -7, 0] }
        }
        transition={{
          opacity: { duration: 0.5, delay },
          scale: { duration: 0.5, delay },
          y: {
            duration: 3.5 + delay,
            repeat: Infinity,
            ease: "easeInOut",
            delay,
          },
        }}
        className="inline-block whitespace-nowrap rounded-full border border-border/60 bg-background/75 px-3 py-1 type-tag normal-case tracking-normal text-foreground/80 backdrop-blur-md"
      >
        {label}
      </motion.span>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */

function ScrollCue() {
  const reduce = useReducedMotion();

  return (
    <motion.a
      href="#projects"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 1.6 }}
      className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-foreground lg:flex"
    >
      <span className="relative h-10 w-px overflow-hidden bg-border">
        {!reduce && (
          <motion.span
            className="absolute inset-x-0 top-0 h-3 bg-primary"
            animate={{ y: ["-100%", "350%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
      </span>
      <span className="type-tag tracking-[0.3em]">
        Scroll
      </span>
    </motion.a>
  );
}
