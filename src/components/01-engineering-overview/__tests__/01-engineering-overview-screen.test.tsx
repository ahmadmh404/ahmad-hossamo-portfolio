import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";

import { EngineeringOverviewScreen } from "../engineering-overview-screen";
import {
  education,
  experienceEntries,
  profile,
  projectIndexCards,
} from "@/data";
import type { EngineeringOverviewData, ProjectIndexCard } from "@/types";

afterEach(() => cleanup());

const data: EngineeringOverviewData = {
  profile,
  projects: projectIndexCards,
  experience: experienceEntries,
  education,
};

function findProjectCardScope(project: ProjectIndexCard) {
  const card = screen
    .getAllByRole("article")
    .find((element) => element.textContent?.includes(project.title));
  if (!card) {
    throw new Error(`Project card article not found for ${project.title}`);
  }
  return within(card);
}

// Both variant views render in the DOM (spec 0005); scope assertions to the
// default full-stack view so the hidden ai copy does not match.
// Keep the file import surface stable for the selector tests.

describe("EngineeringOverviewScreen", () => {
  it("shows the selected systems count from real data", () => {
    render(<EngineeringOverviewScreen data={data} />);

    expect(data.projects.length).toBe(2);
    expect(screen.getAllByText("Selected Systems (2)")).toHaveLength(1);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(
      screen.getAllByRole("button", { name: "Copy Email" }),
    ).toHaveLength(1);
  });

  it("links Inspect Architecture to each case study slug in data order", () => {
    render(<EngineeringOverviewScreen data={data} />);

    const links = screen.getAllByRole("link", { name: /Inspect Architecture/ });
    // The default (full-stack) view comes first in the DOM.
    expect(links.slice(0, 2).map((link) => link.getAttribute("href"))).toEqual([
      "/systems/meawtube",
      "/systems/ai-powered-job-board",
    ]);
  });

  it("links to /experience and /skills from the home page", () => {
    render(<EngineeringOverviewScreen data={data} />);

    const experienceLinks = screen
      .getAllByRole("link", { name: /Experience Timeline|Full Experience Timeline/ })
      .filter((el) => el.getAttribute("href") === "/experience");
    expect(experienceLinks.length).toBeGreaterThan(0);
    expect(
      screen
        .getAllByRole("link", { name: /Technical Skills/ })
        .some((el) => el.getAttribute("href") === "/skills"),
    ).toBe(true);
  });

  it("shows compact experience headings with role only", () => {
    const { container } = render(<EngineeringOverviewScreen data={data} />);

    const experienceSection = container.querySelector("#experience");
    if (!experienceSection) throw new Error("experience section not found");
    const view = experienceSection.querySelector(
      '[data-profile-view="full-stack"]',
    );
    if (!view) throw new Error("default experience view not found");
    const scope = within(view as HTMLElement);
    for (const entry of experienceEntries) {
      expect(
        scope.getByRole("heading", { name: entry.role }),
      ).toBeInTheDocument();
    }

    expect(scope.getByText("2024 – Present")).toBeInTheDocument();
    expect(scope.getByText("2025 – 2026")).toBeInTheDocument();
    expect(scope.getByText("Jun – Sep 2026")).toBeInTheDocument();
  });

  it("does not show experience highlight strings on home", () => {
    render(<EngineeringOverviewScreen data={data} />);

    for (const entry of experienceEntries) {
      for (const highlight of entry.architecturalHighlights) {
        expect(screen.queryByText(highlight)).toBeNull();
      }
    }
  });

  it("shows education degree, institution, and graduation year", () => {
    render(<EngineeringOverviewScreen data={data} />);

    expect(screen.getByText(education.degree)).toBeInTheDocument();
    expect(screen.getByText(education.institution)).toBeInTheDocument();
    expect(screen.getByText(education.graduationYear)).toBeInTheDocument();
  });

  it("caps each project card tech stack badges at five", () => {
    render(<EngineeringOverviewScreen data={data} />);

    for (const project of data.projects) {
      const scope = findProjectCardScope(project);

      for (const label of project.verifiedStack.slice(0, 5)) {
        expect(scope.getByText(label)).toBeInTheDocument();
      }
      for (const label of project.verifiedStack.slice(5)) {
        expect(scope.queryByText(label)).toBeNull();
      }
    }

    const jobBoard = data.projects.find(
      (project) => project.slug === "ai-powered-job-board",
    );
    if (!jobBoard) {
      throw new Error("job board project not found");
    }
    const jobBoardScope = findProjectCardScope(jobBoard);
    expect(jobBoardScope.getByText("Inngest")).toBeInTheDocument();
    expect(jobBoardScope.getByText("Groq API")).toBeInTheDocument();
    expect(jobBoardScope.queryByText("Resend")).toBeNull();

    const meawtube = data.projects.find(
      (project) => project.slug === "meawtube",
    );
    if (!meawtube) {
      throw new Error("meawtube project not found");
    }
    const meawtubeScope = findProjectCardScope(meawtube);
    expect(meawtubeScope.queryByText("UploadThing")).toBeNull();
  });
});
