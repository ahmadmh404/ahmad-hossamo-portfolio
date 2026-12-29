import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { ArtifactLink as ArtifactLinkType } from "@/types";

// Fixed, honest labels from spec 0004 AC-2. No Resume label exists here; the
// resume is an internal page link supplied by the screens that show it.
export type ArtifactLabel = "Live demo" | "Source repository" | "GitHub" | "LinkedIn";

interface ArtifactLinkProps {
  artifact: ArtifactLinkType;
  label: ArtifactLabel;
  className?: string;
  /** Optional button appearance for rail actions. Default look is unchanged. */
  buttonAppearance?: boolean;
}

export function ArtifactLink({
  artifact,
  label,
  className,
  buttonAppearance = false,
}: ArtifactLinkProps) {
  const url = artifact.url;

  if (
    artifact.state === "available" &&
    typeof url === "string" &&
    url.trim() !== "" &&
    url !== "#"
  ) {
    const shared =
      "text-sm font-medium underline-offset-4 hover:underline";

    if (buttonAppearance) {
      return (
        <Button
          asChild
          variant="outline"
          className={cn("h-9 justify-center gap-2", className)}
        >
          <a href={url} target="_blank" rel="noopener noreferrer">
            {label}
          </a>
        </Button>
      );
    }

    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(shared, className)}
      >
        {label}
      </a>
    );
  }

  const badgeText =
    artifact.state === "private" ? "Repo private" : "Link pending";

  return (
    <Badge
      variant="secondary"
      className={cn(
        "cursor-default rounded-sm font-mono text-xs font-normal text-muted-foreground",
        buttonAppearance && "h-9 justify-center",
        className,
      )}
    >
      {badgeText}
    </Badge>
  );
}
