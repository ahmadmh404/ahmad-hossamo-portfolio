import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";

import { SkillsScreen } from "../skills-screen";
import {
  defaultProfilePositioning,
  profile,
  skillsForPositioning,
} from "@/data";
import type { ResumePositioning, SkillsData } from "@/types";

afterEach(() => cleanup());

function dataFor(positioning: ResumePositioning): SkillsData {
  return {
    groups: skillsForPositioning(positioning),
    positioning,
  };
}

// Both variant views render in the DOM (spec 0005). Scope queries to the
// variant wrapper inside <main>; the rail hero has its own wrappers.
function viewScope(
  container: HTMLElement,
  variant: ResumePositioning,
): HTMLElement {
  const roots = Array.from(
    container.querySelectorAll(`main [data-profile-view="${variant}"]`),
  );
  const root = roots.find((el) => el.querySelector("details")) ?? roots[0];
  if (!root) throw new Error(`profile view wrapper not found for ${variant}`);
  return root as HTMLElement;
}

describe("SkillsScreen (spec 0004 AC-4, spec 0005 AC-4)", () => {
  it("renders the full-stack view groups as open collapsible details, with no AI group", () => {
    const { container } = render(
      <SkillsScreen
        data={dataFor(defaultProfilePositioning)}
        profile={profile}
      />,
    );

    const scope = viewScope(container, "full-stack");
    const details = Array.from(scope.querySelectorAll("details"));
    expect(details.map((d) => d.id)).toEqual([
      "skill-languages",
      "skill-frameworks",
      "skill-data",
      "skill-devops",
    ]);
    for (const d of details) {
      expect(d.hasAttribute("open")).toBe(true);
    }
    const summaries = details.map(
      (d) => d.querySelector("summary")?.textContent ?? "",
    );
    expect(summaries[0]).toContain("Languages");
    expect(summaries[1]).toContain("Frameworks");
    expect(summaries[2]).toContain("Data");
    expect(summaries[3]).toContain("DevOps & Tools");
    expect(scope.querySelector("#skill-ai")).toBeNull();
    expect(scope.textContent).not.toContain("Google GenAI");
  });

  it("shows the AI group first in the ai view, plus the shared groups", () => {
    const { container } = render(
      <SkillsScreen data={dataFor("ai")} profile={profile} />,
    );

    const scope = viewScope(container, "ai");
    const details = Array.from(scope.querySelectorAll("details"));
    expect(details.map((d) => d.id)).toEqual([
      "ai-skill-ai",
      "ai-skill-languages",
      "ai-skill-frameworks",
      "ai-skill-data",
      "ai-skill-devops",
    ]);
    const aiGroup = scope.querySelector("#ai-skill-ai");
    expect(aiGroup).not.toBeNull();
    expect(aiGroup?.querySelector("summary")?.textContent).toContain("AI");
    expect(scope.textContent).toContain("Google GenAI (Gemini)");
  });

  it("renders the headline and the rail links to /skills and /experience", () => {
    render(
      <SkillsScreen
        data={dataFor(defaultProfilePositioning)}
        profile={profile}
      />,
    );

    expect(
      screen.getAllByText("Full-Stack Software Engineer").length,
    ).toBeGreaterThan(0);
    expect(
      screen
        .getAllByRole("link", {
          name: /Experience Timeline|Full Experience Timeline/,
        })
        .some((el) => el.getAttribute("href") === "/experience"),
    ).toBe(true);
  });

  it("shows no score, bar or percentage anywhere in a group", () => {
    const { container } = render(
      <SkillsScreen data={dataFor("ai")} profile={profile} />,
    );

    for (const view of ["full-stack", "ai"] as const) {
      const scope = viewScope(container, view);
      for (const group of Array.from(scope.querySelectorAll("details"))) {
        const text = group.textContent ?? "";
        expect(text).not.toMatch(/\d+\s*%/);
        expect(text).not.toMatch(/rating|score/i);
      }
    }
  });
});

// Keep the group-and-item shape visible to the selector test suite.
describe("SkillsScreen view wrappers (spec 0005 AC-1)", () => {
  it("renders both variant wrappers in the DOM, default first", () => {
    const { container } = render(
      <SkillsScreen data={dataFor("full-stack")} profile={profile} />,
    );

    const wrappers = Array.from(
      container.querySelectorAll("[data-profile-view]"),
    ).map((el) => el.getAttribute("data-profile-view"));
    expect(wrappers[0]).toBe("full-stack");
    expect(wrappers).toContain("ai");
    expect(
      within(viewScope(container, "ai")).getByText("Google GenAI (Gemini)"),
    ).toBeInTheDocument();
  });
});
