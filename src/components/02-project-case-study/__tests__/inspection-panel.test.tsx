import { afterEach, describe, expect, it } from "vitest";
import { act, cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { InspectionPanel } from "../inspection-panel";
import type { ImplementationSnippet, SystemFlowNode, TradeOff } from "@/types";

afterEach(() => {
  cleanup();
  window.history.pushState(null, "", window.location.pathname);
});

const nodes: SystemFlowNode[] = [
  {
    id: "one",
    label: "First step",
    layer: "client",
    detail: "First step detail.",
  },
  {
    id: "two",
    label: "Second step",
    layer: "ai",
    detail: "Second step detail.",
  },
];

const tradeOffs: TradeOff[] = [
  {
    decision: "First decision",
    reasoning: "First reasoning.",
    failureModePrevented: "First failure.",
  },
  {
    decision: "Second decision",
    reasoning: "Second reasoning.",
    failureModePrevented: "Second failure.",
  },
];

const snippet: ImplementationSnippet = {
  filename: "src/example.ts",
  language: "typescript",
  code: "const value: number = 1;",
};

function renderPanel() {
  return render(
    <InspectionPanel
      nodes={nodes}
      tradeOffs={tradeOffs}
      sectionIds={["problem", "failure-modes"]}
      codeSlot={
        <div data-testid="code-slot">
          <span>{snippet.filename}</span>
          <span>{snippet.language}</span>
          <pre>{snippet.code}</pre>
        </div>
      }
      proseSlot={
        <section id="problem" data-testid="prose-slot">
          <h3>Problem</h3>
          <p>Problem prose lives here.</p>
        </section>
      }
    />,
  );
}

describe("InspectionPanel", () => {
  it("puts the details tab first, selected by default, with a scrollable tab list", () => {
    renderPanel();

    const tabs = screen.getAllByRole("tab").map((tab) => tab.textContent?.trim());
    expect(tabs).toEqual([
      "Problem, Failures & Data",
      "System Flow Diagram",
      "Trade-Offs & Failure Modes",
      "Implementation Snippet",
    ]);
    expect(
      screen.getByRole("tab", { name: "Problem, Failures & Data" }),
    ).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByRole("tab", { name: "System Flow Diagram" }),
    ).toHaveAttribute("aria-selected", "false");
    expect(screen.getByText("Problem prose lives here.")).toBeInTheDocument();
    expect(screen.getByRole("tablist")).toHaveClass("overflow-x-auto");
    expect(screen.getByRole("tablist")).toHaveClass("flex-nowrap");
    expect(screen.getByRole("tablist")).toHaveClass("thin-scrollbar");
  });

  it("lists each tradeoff with a two digit number, reasoning, and a Prevents badge", async () => {
    const user = userEvent.setup();
    renderPanel();

    await user.click(screen.getByRole("tab", { name: "Trade-Offs & Failure Modes" }));

    expect(screen.getByText("DECISION 01")).toBeInTheDocument();
    expect(screen.getByText("DECISION 02")).toBeInTheDocument();
    expect(screen.getByText("First decision")).toBeInTheDocument();
    expect(screen.getByText("Second decision")).toBeInTheDocument();
    expect(screen.getByText(/Prevents: First failure/)).toBeInTheDocument();
    expect(screen.getByText(/Prevents: Second failure/)).toBeInTheDocument();
  });

  it("shows the code slot with file name and language when the code tab is selected", async () => {
    const user = userEvent.setup();
    renderPanel();

    await user.click(screen.getByRole("tab", { name: "Implementation Snippet" }));

    expect(screen.getByText("src/example.ts")).toBeInTheDocument();
    expect(screen.getByText("typescript")).toBeInTheDocument();
    expect(screen.getByText(/const value/)).toBeInTheDocument();
  });

  it("shows the server rendered prose slot when the details tab is selected", async () => {
    const user = userEvent.setup();
    renderPanel();

    await user.click(screen.getByRole("tab", { name: "Problem, Failures & Data" }));

    expect(screen.getByText("Problem prose lives here.")).toBeInTheDocument();
  });

  it("activates the details tab when the hash names a section from another tab", async () => {
    const user = userEvent.setup();
    renderPanel();

    await user.click(screen.getByRole("tab", { name: "System Flow Diagram" }));
    expect(
      screen.getByRole("tab", { name: "System Flow Diagram" }),
    ).toHaveAttribute("aria-selected", "true");

    window.history.pushState(null, "", "#problem");
    act(() => {
      window.dispatchEvent(new Event("hashchange"));
    });

    expect(
      screen.getByRole("tab", { name: "Problem, Failures & Data" }),
    ).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Problem prose lives here.")).toBeInTheDocument();
  });

  it("leaves the selected tab alone when the hash is not a section", async () => {
    const user = userEvent.setup();
    renderPanel();

    await user.click(screen.getByRole("tab", { name: "System Flow Diagram" }));

    window.history.pushState(null, "", "#inspection-panel");
    act(() => {
      window.dispatchEvent(new Event("hashchange"));
    });

    expect(
      screen.getByRole("tab", { name: "System Flow Diagram" }),
    ).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByRole("tab", { name: "Problem, Failures & Data" }),
    ).toHaveAttribute("aria-selected", "false");
  });

  it("keeps the code slot server rendered markup without browser highlighter hooks", async () => {
    const user = userEvent.setup();
    renderPanel();

    await user.click(screen.getByRole("tab", { name: "Implementation Snippet" }));

    expect(screen.getByRole("tabpanel")).toHaveTextContent("const value");
  });
});