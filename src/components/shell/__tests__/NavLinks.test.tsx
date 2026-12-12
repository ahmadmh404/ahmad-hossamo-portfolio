import { afterEach, describe, it, expect } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { NavLinks } from "../NavLinks";
import type { NavItem } from "../nav";

afterEach(() => cleanup());

const items: NavItem[] = [
  { type: "link", href: "/", label: "Overview" },
  { type: "link", href: "/experience", label: "Experience", external: false },
  {
    type: "link",
    href: "https://github.com/ahmadhossamo",
    label: "GitHub",
    external: true,
  },
  { type: "badge", label: "LinkedIn · Pending", state: "pending" },
];

describe("NavLinks", () => {
  it("renders all items in order", () => {
    render(<NavLinks items={items} />);
    expect(screen.getByText("Overview")).toBeInTheDocument();
    expect(screen.getByText("Experience")).toBeInTheDocument();
    expect(screen.getByText("GitHub")).toBeInTheDocument();
    expect(screen.getByText("LinkedIn · Pending")).toBeInTheDocument();
  });

  it("renders internal links as navigable anchors", () => {
    render(<NavLinks items={items} />);
    const overview = screen.getByText("Overview").closest("a");
    expect(overview).toHaveAttribute("href", "/");
  });

  it("renders external links with target blank and noopener", () => {
    render(<NavLinks items={items} />);
    const github = screen.getByText("GitHub").closest("a");
    expect(github).toHaveAttribute("href", "https://github.com/ahmadhossamo");
    expect(github).toHaveAttribute("target", "_blank");
    expect(github).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("renders badges as non-clickable spans", () => {
    render(<NavLinks items={items} />);
    const badge = screen.getByText("LinkedIn · Pending");
    expect(badge.tagName).toBe("SPAN");
    expect(badge).toHaveClass("cursor-not-allowed");
  });
});
