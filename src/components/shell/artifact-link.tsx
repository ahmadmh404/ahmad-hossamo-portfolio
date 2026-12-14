import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { ArtifactLink as ArtifactLinkType } from "@/types";

interface ArtifactLinkProps {
  artifact: ArtifactLinkType;
  label: string;
  className?: string;
}

export function ArtifactLink({
  artifact,
  label,
  className,
}: ArtifactLinkProps) {
  const url = artifact.url;

  if (
    artifact.state === "available" &&
    typeof url === "string" &&
    url.trim() !== "" &&
    url !== "#"
  ) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "text-sm font-medium underline-offset-4 hover:underline",
          className,
        )}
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
        className,
      )}
    >
      {badgeText}
    </Badge>
  );
}
