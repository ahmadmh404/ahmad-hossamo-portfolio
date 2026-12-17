// @vitest-environment node
import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

import { CodeBlock } from "../code-block";
import { caseStudies } from "@/data";

describe("CodeBlock", () => {
  it("renders the file name, language, and highlighted markup for a supported language", async () => {
    const entry = caseStudies[0]!;
    const element = await CodeBlock({
      filename: entry.snippet.filename,
      language: entry.snippet.language,
      code: entry.snippet.code,
    });
    const html = renderToStaticMarkup(element as ReactElement);

    expect(html).toContain(entry.snippet.filename);
    expect(html).toContain(entry.snippet.language);
    expect(html).toContain("shiki");
    expect(html).toContain("github-light");
    expect(html).toContain("github-dark");
    expect(html).toContain("bg-muted");
  });

  it("fails the build on an unsupported language value", async () => {
    await expect(
      CodeBlock({
        filename: "example.unknown",
        language: "not-a-real-language",
        code: "hello",
      }),
    ).rejects.toThrow();
  });
});