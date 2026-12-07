import { ArrowUp } from "lucide-react";
import { GithubIcon, XIcon } from "@/components/ui/icons";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="border-t border-border/50">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-8 sm:flex-row sm:justify-between">
        <p className="type-meta text-center text-muted-foreground sm:text-left">
          &copy; {new Date().getFullYear()} Suheer Zahid. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/dev-suheer"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="GitHub"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <Separator orientation="vertical" className="h-4" />
          <a
            href="https://x.com/suheerzahid_"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Twitter"
          >
            <XIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
      <a
        href="#top"
        aria-label="Back to top"
        className="fixed bottom-4 right-4 z-40 grid size-11 place-items-center rounded-full border border-primary/30 bg-background/90 text-primary shadow-md backdrop-blur-sm transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:bottom-6 sm:right-6"
      >
        <ArrowUp aria-hidden="true" className="size-4" />
      </a>
    </footer>
  );
}
