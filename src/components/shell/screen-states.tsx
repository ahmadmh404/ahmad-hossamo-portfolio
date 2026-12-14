import { Card, CardContent } from "@/components/ui/card";

export function ScreenSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="flex flex-col gap-6"
    >
      <div className="h-8 w-48 rounded bg-muted" />
      <div className="h-4 w-full max-w-md rounded bg-muted" />
      <div className="h-32 rounded-md bg-muted" />
      <div className="h-32 rounded-md bg-muted" />
      <span className="sr-only">Loading</span>
    </div>
  );
}

export function ScreenEmpty({
  message = "Nothing to show yet.",
}: {
  message?: string;
}) {
  return (
    <Card className="rounded-md border border-border shadow-none ring-0">
      <CardContent>{message}</CardContent>
    </Card>
  );
}

export function ScreenError({
  message = "This page could not be loaded.",
}: {
  message?: string;
}) {
  return (
    <Card
      role="alert"
      className="rounded-md border border-border shadow-none ring-0"
    >
      <CardContent className="p-4">{message}</CardContent>
    </Card>
  );
}
