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
});
