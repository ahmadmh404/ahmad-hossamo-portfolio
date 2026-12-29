import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";

import { ExperienceTimelineScreen } from "../experience-timeline-screen";
import {
  caseStudies,
  education,
  experienceEntries,
  profile,
  timelineIntro,
} from "@/data";
import type { ExperienceTimelineData } from "@/types";

afterEach(() => cleanup());

const data: ExperienceTimelineData = {
  profile,
  intro: timelineIntro,
  experience: experienceEntries,
  education,
};

describe("ExperienceTimelineScreen", () => {
  it("renders the variant subline as the intro", () => {
    const { container } = render(<ExperienceTimelineScreen data={data} />);

    const views = Array.from(
      container.querySelectorAll('main [data-profile-view="full-stack"]'),
    );
    const view =
      views.find((el) => el.querySelector("article")) ?? views[0];
    expect(view).toBeDefined();
    expect(
      within(view as HTMLElement).queryByText(profile.summaryProse),
    ).toBeNull();
    // The intro paragraph is the variant subline, rendered inside the header.
    const header = container.querySelector("main header");
    expect(header?.textContent).toContain(profile.headline);
    expect(
      screen.getByRole("heading", { name: "Technical Experience & History" }),
    ).toBeInTheDocument();
  });

  it("keeps one level one heading from the rail profile block", () => {
    render(<ExperienceTimelineScreen data={data} />);

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });

  it("shows every entry with full highlights, kind label, and organization", () => {
    const { container } = render(<ExperienceTimelineScreen data={data} />);

    for (const entry of experienceEntries) {
      const article = container.querySelector(`article[id="role-${entry.id}"]`);
      if (!article) {
        throw new Error(`timeline article not found for ${entry.id}`);
      }
      const scope = within(article as HTMLElement);
      expect(
        scope.getByRole("heading", { level: 3, name: entry.role }),
      ).toBeInTheDocument();
      expect(scope.getByText(entry.organization)).toBeInTheDocument();
      expect(scope.getByText(entry.kindLabel)).toBeInTheDocument();
      expect(scope.getByText(entry.summary)).toBeInTheDocument();
      for (const highlight of entry.architecturalHighlights) {
        expect(scope.getByText(highlight)).toBeInTheDocument();
      }
    }
  });

  it("formats periods in the shared years only style", () => {
    const { container } = render(<ExperienceTimelineScreen data={data} />);

    const views = Array.from(
      container.querySelectorAll('main [data-profile-view="full-stack"]'),
    );
    const view =
      views.find((el) => el.querySelector("article")) ?? views[0];
    const scope = within(view as HTMLElement);
    expect(scope.getByText("2024 – Present")).toBeInTheDocument();
    expect(scope.getByText("2025 – 2026")).toBeInTheDocument();
    expect(scope.getByText("Jun – Sep 2026")).toBeInTheDocument();
  });

  it("links verified artifact chips to the matching case study page", () => {
    const first = experienceEntries[0];
    const chipSource = caseStudies[0];
    if (!first) {
      throw new Error("first experience entry not found");
    }
    if (!chipSource) {
      throw new Error("first case study not found");
    }
    const dataWithChip: ExperienceTimelineData = {
      ...data,
      experience: [
        {
          ...first,
          verifiedArtifacts: [
            { slug: chipSource.slug, title: chipSource.title },
          ],
        },
        ...experienceEntries.slice(1),
      ],
    };
    render(<ExperienceTimelineScreen data={dataWithChip} />);

    // The default (full-stack) view comes first in the DOM.
    const chip = screen.getAllByRole("link", {
      name: new RegExp(chipSource.title),
    })[0];
    expect(chip?.getAttribute("href")).toBe(`/systems/${chipSource.slug}`);
  });

  it("shows verified chips from the data layer slugs under the freelance entry", () => {
    const { container } = render(<ExperienceTimelineScreen data={data} />);

    const article = container.querySelector(
      'article[id="role-freelance-fullstack"]',
    );
    if (!article) {
      throw new Error("freelance timeline article not found");
    }
    const scope = within(article as HTMLElement);
    const chipHrefs = scope
      .getAllByRole("link")
      .map((link) => link.getAttribute("href"));
    expect(chipHrefs).toEqual([
      "/systems/meawtube",
      "/systems/ai-powered-job-board",
    ]);
    expect(scope.getByText("Verified Artifacts:")).toBeInTheDocument();
  });

  it("shows the education block", () => {
    render(<ExperienceTimelineScreen data={data} />);

    expect(
      screen.getByRole("heading", { name: "Education & Foundations" }),
    ).toBeInTheDocument();
    expect(screen.getByText(education.degree)).toBeInTheDocument();
    expect(screen.getByText(education.institution)).toBeInTheDocument();
    expect(screen.getByText(education.graduationYear)).toBeInTheDocument();
  });

  it("builds rail jump links from the entry ids plus education", () => {
    render(<ExperienceTimelineScreen data={data} />);

    const nav = screen.getByRole("navigation", { name: "On this page" });
    for (const entry of experienceEntries) {
      const link = within(nav).getByRole("link", { name: entry.role });
      expect(link.getAttribute("href")).toBe(`#role-${entry.id}`);
    }
    expect(
      within(nav).getByRole("link", { name: "Education" }).getAttribute("href"),
    ).toBe("#education");
  });

  it("shows the shared loading and error states", () => {
    const { unmount } = render(
      <ExperienceTimelineScreen data={data} state="loading" />,
    );
    expect(screen.getByText("Loading")).toBeInTheDocument();
    unmount();

    render(<ExperienceTimelineScreen data={data} state="error" />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
  });
});
