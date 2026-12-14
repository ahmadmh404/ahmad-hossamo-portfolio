import { Badge } from "@/components/ui/badge";

export function TechBadge({ children }: { children: string }) {
  return (
    <Badge
      variant="secondary"
      className="h-auto rounded-sm px-2 py-0.5 font-mono text-[13px] font-normal"
    >
      {children}
    </Badge>
  );
}
