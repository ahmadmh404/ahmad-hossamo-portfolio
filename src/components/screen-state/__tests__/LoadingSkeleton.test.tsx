import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { LoadingSkeleton } from "../LoadingSkeleton";

describe("LoadingSkeleton", () => {
  it("renders a pulse-animated skeleton div", () => {
    const { container } = render(<LoadingSkeleton />);
    const el = container.firstElementChild as HTMLElement;
    expect(el).toBeInTheDocument();
    expect(el.tagName).toBe("DIV");
    expect(el.className).toContain("animate-pulse");
    expect(el.className).toContain("rounded-md");
    expect(el.className).toContain("bg-secondary");
  });

  it("merges an optional className", () => {
    const { container } = render(<LoadingSkeleton className="w-64 h-4" />);
    const el = container.firstElementChild as HTMLElement;
    expect(el.className).toContain("w-64");
    expect(el.className).toContain("h-4");
  });
});
