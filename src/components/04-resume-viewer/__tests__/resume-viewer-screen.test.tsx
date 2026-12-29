import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { ResumeViewerScreen } from "../resume-viewer-screen";
import {
  defaultProfilePositioning,
  profileVariantOptions,
  resumeAssets,
} from "@/data";

afterEach(() => cleanup());

function renderScreen() {
  return render(
    <ResumeViewerScreen
      resumes={resumeAssets}
      positioningOptions={profileVariantOptions}
      defaultPositioning={defaultProfilePositioning}
    />,
  );
}

describe("ResumeViewerScreen (spec 0003 AC-4, AC-5; spec 0005 AC-5)", () => {
  it("renders the full-stack resume by default, with its PDF address, facts and links", () => {
    renderScreen();

    expect(
      screen.getByRole("heading", { level: 1, name: "Resume Preview" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("radio", { name: "Full-Stack" }),
    ).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("radio", { name: "AI" })).toHaveAttribute(
      "aria-checked",
      "false",
    );

    // The embedded viewer, the new-tab links and the download target all
    // point at the full-stack PDF.
    const embed = screen.getByTitle("Resume PDF");
    expect(embed).toHaveAttribute("data", "/Full_Stack_Engineer_Resume.pdf");
    expect(
      screen.getByRole("link", { name: /Open in New Tab/ }),
    ).toHaveAttribute("href", "/Full_Stack_Engineer_Resume.pdf");
    expect(screen.getByRole("link", { name: /Download PDF/ })).toHaveAttribute(
      "href",
      "/Full_Stack_Engineer_Resume.pdf",
    );

    // Asset facts come from the full-stack entry.
    expect(
      screen.getAllByText("Full_Stack_Engineer_Resume.pdf").length,
    ).toBeGreaterThan(0);
    expect(
      screen.getByText(/Updated 2026-12-27 · 2 pages/),
    ).toBeInTheDocument();
    expect(screen.getByText("Page 1 of 2")).toBeInTheDocument();
  });

  it("switches to the AI resume, then back to full-stack", async () => {
    const user = userEvent.setup();
    renderScreen();

    await user.click(screen.getByRole("radio", { name: "AI" }));

    expect(screen.getByRole("radio", { name: "AI" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    expect(
      screen.getByRole("radio", { name: "Full-Stack" }),
    ).toHaveAttribute("aria-checked", "false");
    expect(screen.getByTitle("Resume PDF")).toHaveAttribute(
      "data",
      "/Applied_AI_Engineer_Resume.pdf",
    );
    expect(
      screen.getByRole("link", { name: /Open in New Tab/ }),
    ).toHaveAttribute("href", "/Applied_AI_Engineer_Resume.pdf");
    expect(screen.getByRole("link", { name: /Download PDF/ })).toHaveAttribute(
      "href",
      "/Applied_AI_Engineer_Resume.pdf",
    );
    expect(
      screen.getByText(/Updated 2026-12-24 · 2 pages/),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("radio", { name: "Full-Stack" }));

    expect(screen.getByTitle("Resume PDF")).toHaveAttribute(
      "data",
      "/Full_Stack_Engineer_Resume.pdf",
    );
    expect(
      screen.getByText(/Updated 2026-12-27 · 2 pages/),
    ).toBeInTheDocument();
  });

  it("offers only the two variant choices, labelled by their short names", () => {
    renderScreen();

    const group = screen.getByRole("radiogroup", {
      name: "Resume positioning",
    });
    const radios = within(group).getAllByRole("radio");
    expect(radios.map((radio) => radio.textContent)).toEqual([
      "Full-Stack",
      "AI",
    ]);
  });

  it("switches with the arrow keys and keeps only the active option in the tab order", async () => {
    const user = userEvent.setup();
    renderScreen();

    const ai = screen.getByRole("radio", { name: "AI" });
    const fullStack = screen.getByRole("radio", { name: "Full-Stack" });
    expect(fullStack).toHaveAttribute("tabindex", "0");
    expect(ai).toHaveAttribute("tabindex", "-1");

    fullStack.focus();
    await user.keyboard("{ArrowRight}");

    expect(ai).toHaveAttribute("aria-checked", "true");
    expect(document.activeElement).toBe(ai);
    expect(screen.getByTitle("Resume PDF")).toHaveAttribute(
      "data",
      "/Applied_AI_Engineer_Resume.pdf",
    );

    await user.keyboard("{ArrowLeft}");
    expect(fullStack).toHaveAttribute("aria-checked", "true");
    expect(screen.getByTitle("Resume PDF")).toHaveAttribute(
      "data",
      "/Full_Stack_Engineer_Resume.pdf",
    );
  });

  it("keeps the shared contact actions on the page", () => {
    renderScreen();

    expect(
      screen.getAllByRole("button", { name: "Copy Email" }).length,
    ).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: "GitHub" })).not.toHaveLength(0);
    expect(screen.getAllByRole("link", { name: "LinkedIn" })).not.toHaveLength(
      0,
    );
  });
});
