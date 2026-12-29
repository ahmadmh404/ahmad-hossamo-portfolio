import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { CaseStudyScreen } from "../02-project-case-study-screen";
import { caseStudies, profile } from "@/data";
import type { CaseStudyScreenData } from "@/types";

afterEach(() => cleanup());

const meawtube = caseStudies[0]!;
const data: CaseStudyScreenData = {
  caseStudy: meawtube,
  profile: { handle: profile.handle, email: profile.email },
};

describe("CaseStudyScreen (AC-1, AC-2, AC-3, AC-4, AC-5)", () => {
  it("renders one rail node and a single H1 reading title Architecture", () => {
    render(<CaseStudyScreen data={data} />);

    expect(
      screen.getAllByRole("heading", { level: 1, name: "MeawTube Architecture" }),
    ).toHaveLength(1);
    expect(
      screen.getAllByText("CASE STUDY · 01", { exact: false }),
    ).toHaveLength(1);
  });

  it("shows at most five short core stack labels in the rail, like the home cards", () => {
    render(<CaseStudyScreen data={data} />);

    const shortLabels = ["Next.js", "tRPC", "PostgreSQL", "Mux", "Upstash"];
    for (const label of shortLabels) {
      expect(screen.getAllByText(label).length).toBeGreaterThan(0);
    }
    // The full long stack entries do not crowd the rail.
    expect(screen.queryByText("Next.js 15 (App Router)")).toBeNull();
    expect(screen.queryByText("Cloudflare AI (Flux-1-Schnell)")).toBeNull();
    expect(screen.queryByText("Tailwind CSS + shadcn/ui")).toBeNull();
  });

  it("shows available demo and repo links for MeawTube with the fixed labels", () => {
    render(<CaseStudyScreen data={data} />);

    const demo = screen.getByRole("link", { name: "Live demo" });
    expect(demo).toHaveAttribute("href", "https://youtube-clone-chi-fawn.vercel.app/");
    expect(demo).toHaveAttribute("target", "_blank");
    expect(demo).toHaveAttribute("rel", "noopener noreferrer");
    const repo = screen.getByRole("link", { name: "Source repository" });
    expect(repo).toHaveAttribute(
      "href",
      "https://github.com/ahmadmh404/youtube-clone/tree/main",
    );
    expect(repo).toHaveAttribute("target", "_blank");
    expect(repo).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("uses the profile handle for the top bar and renders a copy email button", () => {
    render(<CaseStudyScreen data={data} />);

    expect(screen.getAllByText(profile.handle).length).toBeGreaterThan(0);
    expect(
      screen.getByRole("button", { name: "Copy Email" }),
    ).toBeInTheDocument();
  });

  it("shows one rail link per prose section plus the System Inspection anchor", () => {
    render(<CaseStudyScreen data={data} />);

    expect(
      screen.getByRole("link", { name: "System Inspection" }),
    ).toHaveAttribute("href", "#inspection-panel");
    for (const section of meawtube.sections) {
      expect(
        screen.getByRole("link", { name: section.heading }),
      ).toHaveAttribute("href", `#${section.id}`);
    }
    expect(
      screen.queryByRole("link", { name: "Problem, Failures & Data" }),
    ).toBeNull();
  });

  it("renders prose sections in data order inside the details tab", async () => {
    const user = userEvent.setup();
    render(<CaseStudyScreen data={data} />);

    await user.click(
      screen.getByRole("tab", { name: "Problem, Failures & Data" }),
    );

    const headings = screen
      .getAllByRole("heading", { level: 2 })
      .map((el) => el.textContent?.trim());
    const sectionHeadings = headings.filter((text) =>
      meawtube.sections.some((s) => s.heading === text),
    );
    expect(sectionHeadings).toEqual(
      meawtube.sections.map((s) => s.heading),
    );
  });

  it("renders prose paragraphs and bullet items from the data in the details tab", async () => {
    const user = userEvent.setup();
    render(<CaseStudyScreen data={data} />);

    await user.click(
      screen.getByRole("tab", { name: "Problem, Failures & Data" }),
    );

    const proseSection = meawtube.sections.find((s) => s.kind === "prose")!;
    const firstParagraph = proseSection.paragraphs[0]!;
    expect(document.body.textContent).toContain(firstParagraph.slice(0, 80));

    const bulletsSection = meawtube.sections.find((s) => s.kind === "bullets")!;
    const firstBullet = screen.getByText(bulletsSection.bullets[0]!);
    expect(firstBullet.tagName).toBe("LI");
  });

  it("shows only the next title, large and semibold, with no description", () => {
    render(<CaseStudyScreen data={data} />);

    const next = meawtube.nextCaseStudy!;
    expect(next.slug).toBe("ai-powered-job-board");
    expect(
      screen.getByRole("link", { name: /AI-Powered Job Board/ }),
    ).toHaveAttribute("href", "/systems/ai-powered-job-board");
    const title = screen.getByText("AI-Powered Job Board");
    expect(title).toHaveClass("font-semibold");
    expect(title).toHaveClass("text-lg");
    expect(screen.queryByText(next.hook)).toBeNull();
  });

  it("shows the all systems card when the next slug is null", () => {
    const last = caseStudies[caseStudies.length - 1]!;
    render(
      <CaseStudyScreen
        data={{ caseStudy: last, profile: { handle: profile.handle, email: profile.email } }}
      />,
    );

    expect(screen.getByText("All systems")).toBeInTheDocument();
    expect(
      screen.getByText("Selected Systems"),
    ).toHaveClass("font-semibold");
    expect(
      screen.queryByText(
        "Return to the systems index to browse every case study",
      ),
    ).toBeNull();
    expect(
      screen.getByRole("link", { name: /Selected Systems/ }),
    ).toHaveAttribute("href", "/#systems");
  });

  it("shows the skeleton in the main column while the top bar and rail stay intact when loading", () => {
    render(<CaseStudyScreen data={data} state="loading" />);

    expect(screen.getByRole("status", { name: "Loading page" })).toBeInTheDocument();
    expect(screen.getByText(profile.handle)).toBeInTheDocument();
  });

  it("shows the error card in the main column while the top bar and rail stay intact on error", () => {
    render(<CaseStudyScreen data={data} state="error" />);

    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(screen.getByText(profile.handle)).toBeInTheDocument();
  });
});