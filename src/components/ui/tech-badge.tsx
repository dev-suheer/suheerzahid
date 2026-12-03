import { Badge } from "@/components/ui/badge";

export function TechBadge({ children }: { children: React.ReactNode }) {
  return (
    <Badge
      variant="secondary"
      className="type-meta border-border/50 bg-secondary/50 font-normal"
    >
      {children}
    </Badge>
  );
}
