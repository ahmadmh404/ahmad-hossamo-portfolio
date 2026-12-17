import { createHighlighter } from "shiki";

import { cn } from "@/lib/utils";

export interface CodeBlockProps {
  filename: string;
  language: string;
  code: string;
  className?: string;
}

async function renderHighlightedCode(language: string, code: string): Promise<string> {
  const highlighter = await createHighlighter({
    themes: ["github-light", "github-dark"],
    langs: [language],
  });

  try {
    return highlighter.codeToHtml(code, {
      lang: language,
      themes: { light: "github-light", dark: "github-dark" },
      defaultColor: "light-dark()",
    });
  } finally {
    await highlighter.dispose();
  }
}

export async function CodeBlock({
  filename,
  language,
  code,
  className,
}: CodeBlockProps) {
  const html = await renderHighlightedCode(language, code);

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-sm text-muted-foreground">
          {filename}
        </span>
        <span className="font-mono text-xs uppercase text-muted-foreground">
          {language}
        </span>
      </div>
      <div className="overflow-x-auto rounded-md border border-border bg-muted p-4">
        <pre className="font-mono text-sm leading-relaxed">
          <code
            className="shiki shiki-themes min-w-full"
            // Highlighted markup comes only from validated local data at build
            // time, so inserting it here opens no user input path.
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </pre>
      </div>
    </div>
  );
}