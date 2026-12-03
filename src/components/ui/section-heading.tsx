import { FadeIn } from "@/components/motion/fade-in";
import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  /** Short section name shown in the eyebrow, e.g. "Projects". */
  label: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}

export function SectionHeading({
  label,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const center = align === "center";

  return (
    <FadeIn className={cn("mb-10 sm:mb-14", center && "text-center")}>
      <Eyebrow className="mb-4">{label}</Eyebrow>
      <h2 className="type-h2 mb-4">{title}</h2>
      {description && (
        <p className={cn("type-lead max-w-2xl text-muted-foreground", center && "mx-auto")}>
          {description}
        </p>
      )}
    </FadeIn>
  );
}
