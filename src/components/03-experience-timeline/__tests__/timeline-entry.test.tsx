import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";

import { TimelineEntry } from "../timeline-entry";
import type { ExperienceEntry } from "@/types";

afterEach(() => cleanup());

const mockExperience: ExperienceEntry = {
  id: "test-entry",
  role: "Senior Engineer",
  organization: "Test Corp",
  period: "January 2023 - December 2024",
  kindLabel: "Full-time",
  summary: "Built scalable systems and led a team of engineers.",
  architecturalHighlights: [
    "Designed a distributed cache layer reducing latency by 40%",
    "Migrated legacy monolith to microservices architecture",
  ],
  verifiedArtifacts: [
    { slug: "system-a", title: "System A" },
    { slug: "system-b", title: "System B" },
  ],
};

describe("TimelineEntry", () => {
  it("renders role, organization, period, kind label, and summary", () => {
    render(<TimelineEntry experience={mockExperience} />);

    expect(screen.getByRole("heading", { level: 3, name: "Senior Engineer" })).toBeInTheDocument();
    expect(screen.getByText("Test Corp")).toBeInTheDocument();
    expect(screen.getByText("2023 – 2024")).toBeInTheDocument();
    expect(screen.getByText("Full-time")).toBeInTheDocument();
    expect(screen.getByText("Built scalable systems and led a team of engineers.")).toBeInTheDocument();
  });

  it("renders all architectural highlights as list items", () => {
    render(<TimelineEntry experience={mockExperience} />);

    expect(screen.getByText("Designed a distributed cache layer reducing latency by 40%")).toBeInTheDocument();
    expect(screen.getByText("Migrated legacy monolith to microservices architecture")).toBeInTheDocument();
  });

  it("renders verified artifact chips as links with correct hrefs", () => {
    render(<TimelineEntry experience={mockExperience} />);

    const chipA = screen.getByRole("link", { name: /System A/ });
    const chipB = screen.getByRole("link", { name: /System B/ });
    expect(chipA.getAttribute("href")).toBe("/systems/system-a");
    expect(chipB.getAttribute("href")).toBe("/systems/system-b");
  });

  it("shows Verified Artifacts label when chips exist", () => {
    render(<TimelineEntry experience={mockExperience} />);

    expect(screen.getByText("Verified Artifacts:")).toBeInTheDocument();
  });

  it("does not render highlights list when empty", () => {
    const entryNoHighlights: ExperienceEntry = {
      ...mockExperience,
      architecturalHighlights: [],
    };
    render(<TimelineEntry experience={entryNoHighlights} />);

    expect(screen.queryByText("Designed a distributed cache layer reducing latency by 40%")).toBeNull();
    expect(screen.queryByText("Migrated legacy monolith to microservices architecture")).toBeNull();
  });

  it("does not render verified artifacts section when empty", () => {
    const entryNoArtifacts: ExperienceEntry = {
      ...mockExperience,
      verifiedArtifacts: [],
    };
    render(<TimelineEntry experience={entryNoArtifacts} />);

    expect(screen.queryByText("Verified Artifacts:")).toBeNull();
    expect(screen.queryByRole("link", { name: /System A/ })).toBeNull();
  });

  it("formats period with present correctly", () => {
    const entryPresent: ExperienceEntry = {
      ...mockExperience,
      period: "January 2023 - Present",
    };
    render(<TimelineEntry experience={entryPresent} />);

    expect(screen.getByText("2023 – Present")).toBeInTheDocument();
  });

  it("formats period in same year with months correctly", () => {
    const entrySameYear: ExperienceEntry = {
      ...mockExperience,
      period: "June 2023 - September 2023",
    };
    render(<TimelineEntry experience={entrySameYear} />);

    expect(screen.getByText("Jun – Sep 2023")).toBeInTheDocument();
  });

  it("has article with correct id for anchor linking", () => {
    render(<TimelineEntry experience={mockExperience} />);

    expect(screen.getByRole("article")).toHaveAttribute("id", "role-test-entry");
  });

  it("applies scroll margin for anchor navigation", () => {
    render(<TimelineEntry experience={mockExperience} />);

    const article = screen.getByRole("article");
    expect(article).toHaveAttribute("id", "role-test-entry");
    expect(article).toHaveClass("scroll-mt-20");
  });
});