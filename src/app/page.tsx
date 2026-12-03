import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen px-4">
      <div className="max-w-3xl mx-auto w-full">
        <h1 className="text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
          Ahmad Hossamo
        </h1>
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-xs font-mono text-muted-foreground">Status</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center gap-2">
            <Badge variant="outline" className="font-mono">
              Scaffold Ready
            </Badge>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
