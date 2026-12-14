import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";

import { EngineeringOverviewScreen } from "../01-engineering-overview-screen";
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
    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "/systems/meawtube",
      "/systems/ai-powered-job-board",
    ]);
  });

  it("shows compact experience headings with role only", () => {
    render(<EngineeringOverviewScreen data={data} />);

    for (const entry of experienceEntries) {
      expect(
        screen.getByRole("heading", { name: entry.role }),
      ).toBeInTheDocument();
    }

    expect(screen.getByText("2024 – Present")).toBeInTheDocument();
    expect(screen.getByText("2025 – 2026")).toBeInTheDocument();
    expect(screen.getByText("Jun – Sep 2026")).toBeInTheDocument();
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
