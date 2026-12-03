import { cn } from "@/lib/utils";

/** Mono uppercase label that sits above a heading. */
export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <p className={cn("type-label text-primary", className)}>{children}</p>;
}
