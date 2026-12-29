import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";

import { ArtifactLink } from "../artifact-link";

afterEach(() => cleanup());

describe("ArtifactLink", () => {
  it("renders an anchor for an available link", () => {
    render(
      <ArtifactLink
        artifact={{ url: "https://example.com/demo", state: "available" }}
        label="Live demo"
      />,
    );

    const anchor = screen.getByRole("link", { name: "Live demo" });
    expect(anchor).toHaveAttribute("href", "https://example.com/demo");
    expect(anchor).toHaveAttribute("target", "_blank");
    expect(anchor).toHaveAttribute("rel", "noopener noreferrer");
    expect(anchor.textContent).toBe("Live demo");
  });

  it("renders the pending badge with no anchor", () => {
    const { container } = render(
      <ArtifactLink
        artifact={{ url: null, state: "pending" }}
        label="Live demo"
      />,
    );

    const badge = screen.getByText("Link pending");
    expect(badge).toBeInTheDocument();
    expect(badge.textContent).toBe("Link pending");
    expect(badge.tagName).toBe("SPAN");
    expect(badge).not.toHaveAttribute("tabindex");
    expect(container.querySelector("a")).toBeNull();
  });

  it("renders the private badge with no anchor", () => {
    const { container } = render(
      <ArtifactLink
        artifact={{ url: null, state: "private" }}
        label="Source repository"
      />,
    );

    const badge = screen.getByText("Repo private");
    expect(badge).toBeInTheDocument();
    expect(badge.textContent).toBe("Repo private");
    expect(badge.tagName).toBe("SPAN");
    expect(badge).not.toHaveAttribute("tabindex");
    expect(container.querySelector("a")).toBeNull();
  });

  it("renders an available link with the button appearance when asked", () => {
    render(
      <ArtifactLink
        artifact={{ url: "https://example.com/repo", state: "available" }}
        label="Source repository"
        buttonAppearance
        className="bg-primary text-primary-foreground"
      />,
    );

    const anchor = screen.getByRole("link", { name: "Source repository" });
    expect(anchor).toHaveAttribute("href", "https://example.com/repo");
    expect(anchor).toHaveAttribute("target", "_blank");
    expect(anchor).toHaveAttribute("rel", "noopener noreferrer");
    expect(anchor).toHaveClass("h-9");
    expect(anchor).toHaveClass("bg-primary");
  });

  it("gives the button appearance a visible surface without caller classes", () => {
    render(
      <ArtifactLink
        artifact={{ url: "https://example.com/repo", state: "available" }}
        label="Source repository"
        buttonAppearance
      />,
    );

    const anchor = screen.getByRole("link", { name: "Source repository" });
    expect(anchor.className).not.toBe("");
    expect(anchor).toHaveClass("border");
  });

  it("keeps the default plain look for an available link without the button appearance", () => {
    render(
      <ArtifactLink
        artifact={{ url: "https://example.com/demo", state: "available" }}
        label="Live demo"
      />,
    );

    const anchor = screen.getByRole("link", { name: "Live demo" });
    expect(anchor).not.toHaveClass("h-9");
  });

  it("renders the pending badge with the button appearance height and no anchor", () => {
    const { container } = render(
      <ArtifactLink
        artifact={{ url: null, state: "pending" }}
        label="Live demo"
        buttonAppearance
      />,
    );

    const badge = screen.getByText("Link pending");
    expect(badge).toHaveClass("h-9");
    expect(badge).not.toHaveClass("bg-primary");
    expect(badge).not.toHaveClass("text-primary-foreground");
    expect(container.querySelector("a")).toBeNull();
  });

  it("renders the pending badge when an available link has no url", () => {
    const { container } = render(
      <ArtifactLink
        artifact={{ url: null, state: "available" }}
        label="GitHub"
      />,
    );

    const badge = screen.getByText("Link pending");
    expect(badge.textContent).toBe("Link pending");
    expect(badge.tagName).toBe("SPAN");
    expect(badge).not.toHaveAttribute("tabindex");
    expect(container.querySelector("a")).toBeNull();
  });

  it.each(["pending", "private"] as const)(
    "never renders a click handler, focus stop or button role on the %s badge",
    (state) => {
      const { container } = render(
        <ArtifactLink artifact={{ url: null, state }} label="Live demo" />,
      );

      const badge = container.firstElementChild as HTMLElement;
      expect(badge.tagName).toBe("SPAN");
      expect(badge.getAttribute("role")).toBeNull();
      expect(badge.getAttribute("tabindex")).toBeNull();
      expect(badge.getAttribute("href")).toBeNull();
      expect(badge.onclick).toBeNull();
      expect(container.querySelector("button, a")).toBeNull();
      badge.focus();
      expect(document.activeElement).not.toBe(badge);
    },
  );
});
