import { describe, expect, it, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";

vi.mock("next/link", () => ({
  default: ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}));

import NotFoundPage, { generateMetadata } from "@/app/not-found";
import { caseStudies } from "@/data";

afterEach(() => cleanup());

describe("Not found page metadata (AC-3)", () => {
  it("returns the not found title", () => {
    const metadata = generateMetadata();
    expect(metadata.title).toBe("Not found");
  });

  it("returns the not found description", () => {
    const metadata = generateMetadata();
    expect(metadata.description).toBe("Page not found. Browse the available case studies.");
  });
});

describe("Not found page rendering (AC-1)", () => {
  it("renders the not found badge", () => {
    render(<NotFoundPage />);
    expect(screen.getByText("404 · ARTIFACT NOT FOUND")).toBeInTheDocument();
  });

  it("renders the case study route not found heading", () => {
    render(<NotFoundPage />);
    expect(screen.getByText("Case study route not found")).toBeInTheDocument();
  });

  it("renders the available validated systems section", () => {
    render(<NotFoundPage />);
    expect(screen.getByText("AVAILABLE VALIDATED SYSTEMS")).toBeInTheDocument();
  });

  it("renders a link for each case study with the correct path", () => {
    render(<NotFoundPage />);
    for (const cs of caseStudies) {
      const link = screen.getByRole("link", { name: new RegExp(cs.title) });
      expect(link).toHaveAttribute("href", `/systems/${cs.slug}`);
    }
  });

  it("renders the return to systems index link", () => {
    render(<NotFoundPage />);
    expect(
      screen.getByRole("link", { name: "Return to Systems Index" }),
    ).toHaveAttribute("href", "/#systems");
  });
});
