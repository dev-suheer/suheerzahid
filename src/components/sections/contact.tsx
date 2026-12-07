"use client";

import { useEffect, useState, type ComponentType } from "react";
import { ArrowUpRight, Check, Clock, Copy, Download, Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedInIcon, XIcon } from "@/components/ui/icons";
import { Eyebrow } from "@/components/ui/eyebrow";
import { FadeIn } from "@/components/motion/fade-in";
import { useLocalTime } from "@/hooks/use-local-time";
import { ContactGlobe } from "./contact-globe";

const EMAIL = "suheer.dev@gmail.com";

const channels: {
  label: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
  download?: string;
}[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/suheer-zahid",
    icon: LinkedInIcon,
  },
  {
    label: "GitHub",
    href: "https://github.com/dev-suheer",
    icon: GithubIcon,
  },
  {
    label: "X / Twitter",
    href: "https://x.com/suheerzahid_",
    icon: XIcon,
  },
  {
    label: "Download resume",
    href: "/cv.pdf",
    icon: Download,
    download: "Suheer-Zahid-CV.pdf",
  },
];

export function Contact() {
  const [copiedAt, setCopiedAt] = useState<number | null>(null);
  const copied = copiedAt !== null;
  const time = useLocalTime();

  useEffect(() => {
    if (copiedAt === null) return;

    const timeout = window.setTimeout(() => setCopiedAt(null), 2000);
    return () => window.clearTimeout(timeout);
  }, [copiedAt]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopiedAt(Date.now());
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="px-6 py-16 sm:py-20">
      <FadeIn className="mx-auto max-w-6xl">
        <div className="rounded-2xl border border-primary/20 bg-card/80 bg-[radial-gradient(ellipse_at_top_left,oklch(0.75_0.18_195/14%),transparent_62%)] p-5 sm:p-8 lg:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <div className="min-w-0">
              <Eyebrow className="mb-7">Contact</Eyebrow>

              <h2 id="contact-title" className="type-h2 max-w-2xl text-balance">
                Let&apos;s build something together.
              </h2>
              <p className="type-body mt-3 max-w-md text-pretty text-muted-foreground">
                Have a project in mind? Tell me what you&apos;re building, your timeline,
                and where you could use a hand.
              </p>

              <div className="mt-7 flex w-fit max-w-full items-center gap-2 sm:rounded-xl sm:border sm:border-primary/20 sm:bg-background/70 sm:p-2">
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex min-h-11 min-w-0 items-center gap-2 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-sm"
                >
                  <Mail aria-hidden="true" className="hidden size-4 shrink-0 sm:block" />
                  <span className="min-w-0 flex-1 wrap-anywhere">{EMAIL}</span>
                  <ArrowUpRight aria-hidden="true" className="hidden size-4 shrink-0 sm:block" />
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  title="Copy email address"
                  className="inline-grid size-11 shrink-0 cursor-pointer place-items-center rounded-lg border border-border bg-card transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {copied ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}
                </button>
                <span role="status" className="sr-only">{copied && "Email address copied."}</span>
              </div>

              <div className="type-meta mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <MapPin aria-hidden="true" className="size-3.5 text-primary" />
                  Lahore, Pakistan
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock aria-hidden="true" className="size-3.5 text-primary" />
                  {time ?? "--:--"} PKT
                </span>
              </div>
            </div>
            <div className="hidden justify-center lg:flex">
              <ContactGlobe />
            </div>
          </div>
          {/* <ul
            aria-label="Social profiles and resume"
            className="dashed-t mt-7 flex flex-wrap gap-2 pt-5"
          >
            {channels.map(({ label, href, icon: Icon, download }) => (
              <li key={label}>
                <a
                  href={href}
                  target={download ? undefined : "_blank"}
                  rel={download ? undefined : "noopener noreferrer"}
                  download={download}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-background/60 px-3 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <span aria-hidden="true" className="text-primary">
                    <Icon className="size-4" />
                  </span>
                  {label}
                </a>
              </li>
            ))}
          </ul> */}
        </div>
      </FadeIn>
    </section>
  );
}
