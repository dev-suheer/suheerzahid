import { FadeIn } from "@/components/motion/fade-in";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}

export function SectionHeading({
  label,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  const left = align === "left";

  return (
    <FadeIn className={cn("mb-10 sm:mb-12", left ? "text-left" : "text-center")}>
      <span className="mb-4 inline-block font-mono text-sm tracking-wider text-primary uppercase">
        {label}
      </span>
      <h2
        className={cn(
          "mb-4 font-bold tracking-tight",
          left ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "max-w-2xl text-muted-foreground",
            left ? "text-base leading-relaxed sm:text-lg" : "mx-auto"
          )}
        >
          {description}
        </p>
      )}
    </FadeIn>
  );
}
