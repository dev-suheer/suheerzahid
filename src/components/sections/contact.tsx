"use client";

import { useState, type ComponentType } from "react";
import { ArrowUpRight, Check, Clock, Copy, Download, FileText, Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedInIcon, XIcon } from "@/components/ui/icons";
import { buttonVariants } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { FadeIn } from "@/components/motion/fade-in";
import { cn } from "@/lib/utils";
import { useLocalTime } from "@/hooks/use-local-time";

const EMAIL = "suheer.dev@gmail.com";

const channels: {
  label: string;
  value: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
  external?: boolean;
  /** Filename to save as; makes the row a download link. */
  download?: string;
}[] = [
  { label: "Email", value: EMAIL, href: `mailto:${EMAIL}`, icon: Mail },
  {
    label: "LinkedIn",
    value: "in/suheer-zahid",
    href: "https://www.linkedin.com/in/suheer-zahid",
    icon: LinkedInIcon,
    external: true,
  },
  {
    label: "GitHub",
    value: "dev-suheer",
    href: "https://github.com/dev-suheer",
    icon: GithubIcon,
    external: true,
  },
  {
    label: "X / Twitter",
    value: "@suheerzahid_",
    href: "https://x.com/suheerzahid_",
    icon: XIcon,
    external: true,
  },
  {
    label: "CV",
    value: "Download PDF",
    href: "/cv.pdf",
    icon: FileText,
    download: "Suheer-Zahid-CV.pdf",
  },
];

export function Contact() {
  const [copied, setCopied] = useState(false);
  const time = useLocalTime();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (e.g. insecure context): fall back to mailto.
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Contact"
          title="Let's Build Something"
          description="Have a project in mind? I'm always open to discussing new opportunities."
        />

        <FadeIn>
          <div className="grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-2xl border border-border/50 bg-card/40 backdrop-blur-sm lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            {/* Pitch */}
            <div className="relative flex flex-col p-6 sm:p-10">
              <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />

              <div className="relative mb-8 inline-flex w-fit items-center gap-2 rounded-full border border-border/50 bg-background/50 px-3 py-1 text-xs">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                </span>
                Available for new projects
              </div>

              <h3 className="type-subhead relative mb-4 font-semibold">
                Tell me what you&apos;re building.
              </h3>
              <p className="type-lead relative mb-8 max-w-lg text-muted-foreground">
                A new product, a mobile app, or an existing codebase that needs
                another pair of hands. Send a short note about the idea, the
                timeline and where you&apos;re stuck, and we can take it from
                there.
              </p>

              <div className="relative grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 sm:flex sm:flex-wrap">
                <a
                  href={`mailto:${EMAIL}`}
                  className={cn(buttonVariants({ size: "lg" }), "h-11 w-full rounded-full px-4 neon-glow sm:w-auto sm:px-6")}
                >
                  <Mail className="mr-2 h-4 w-4" />
                  Email me
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 w-full rounded-full px-4 sm:w-auto sm:px-6")}
                  aria-live="polite"
                >
                  {copied ? (
                    <Check className="mr-2 h-4 w-4 text-green-500" />
                  ) : (
                    <Copy className="mr-2 h-4 w-4" />
                  )}
                  {copied ? "Copied" : "Copy email"}
                </button>
              </div>

              <div className="relative mt-10 flex flex-wrap gap-x-6 gap-y-2 dashed-t pt-6 type-meta text-muted-foreground lg:mt-auto">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                  Based in Pakistan
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-primary" />
                  {time ?? "--:--"} PKT (UTC+5)
                </span>
              </div>
            </div>

            {/* Channels */}
            <ul className="divide-y divide-border/50 border-t border-border/50 lg:border-l lg:border-t-0">
              {channels.map(({ label, value, href, icon: Icon, external, download }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                    download={download}
                    className="group flex items-center gap-4 px-6 py-5 outline-none transition-colors hover:bg-background/50 focus-visible:bg-background/50 sm:px-8 lg:py-6"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border/50 bg-background/60 text-muted-foreground transition-colors group-hover:border-primary/40 group-hover:text-primary">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="type-tag block text-muted-foreground">
                        {label}
                      </span>
                      <span className="block truncate text-sm font-medium transition-colors group-hover:text-primary">
                        {value}
                      </span>
                    </span>
                    {download ? (
                      <Download className="h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:translate-y-0.5 group-hover:text-primary" />
                    ) : (
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
