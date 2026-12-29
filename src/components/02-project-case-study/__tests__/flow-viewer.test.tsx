import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { FlowViewer } from "../flow-viewer";
import type { SystemFlowNode } from "@/types";

afterEach(() => cleanup());

const nodes: SystemFlowNode[] = [
  {
    id: "client-upload",
    label: "Client initiates upload via Mux direct upload URL",
    layer: "client",
    detail: "Creator requests signed upload URL from tRPC.",
  },
  {
    id: "mux-webhook",
    label: "Mux webhook confirms asset readiness",
    layer: "api",
    detail: "Mux emits webhook on asset.ready and updates the record.",
  },
  {
    id: "workflow-ai-thumbnail",
    label: "Upstash Workflow runs AI thumbnail generation",
    layer: "queue",
    detail: "Workflow generates the thumbnail and updates the record.",
  },
  {
    id: "ai-title-generation",
    label: "Gemini generates structured video title",
    layer: "ai",
    detail: "Model output is parsed against a strict schema.",
  },
  {
    id: "postgres-write",
    label: "PostgreSQL stores ownership rows",
    layer: "db",
    detail: "Drizzle enforces ownership and constraints.",
  },
];

describe("FlowViewer", () => {
  it("shows the first step by default", () => {
    render(<FlowViewer nodes={nodes} />);

    expect(screen.getByText(/LAYER: Client · Client initiates upload/)).toBeInTheDocument();
  });

  it("switches the detail on click", async () => {
    const user = userEvent.setup();
    render(<FlowViewer nodes={nodes} />);

    await user.click(
      screen.getByRole("button", {
        name: /Mux webhook confirms asset readiness/,
      }),
    );

    expect(
      screen.getByText(/LAYER: API · Mux webhook confirms asset readiness/),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Mux emits webhook on asset.ready and updates the record."),
    ).toBeInTheDocument();
  });

  it("switches the detail by keyboard with Enter on a focused step", async () => {
    const user = userEvent.setup();
    render(<FlowViewer nodes={nodes} />);

    const second = screen.getByRole("button", {
      name: /Mux webhook confirms asset readiness/,
    });
    second.focus();
    await user.keyboard("{Enter}");

    expect(
      screen.getByText(/LAYER: API · Mux webhook confirms asset readiness/),
    ).toBeInTheDocument();
  });

  it("renders plain layer names, not uppercase tokens", () => {
    render(<FlowViewer nodes={nodes} />);

    expect(screen.getByText("Client")).toBeInTheDocument();
    expect(screen.getByText("API")).toBeInTheDocument();
    expect(screen.getByText("Queue")).toBeInTheDocument();
    expect(screen.getByText("AI")).toBeInTheDocument();
    expect(screen.getByText("Database")).toBeInTheDocument();
    expect(screen.queryByText("CLIENT")).toBeNull();
    expect(screen.queryByText("AI Worker")).toBeNull();
  });

  it("marks the selected step pressed and moves that mark on click", async () => {
    const user = userEvent.setup();
    render(<FlowViewer nodes={nodes} />);

    const first = screen.getByRole("button", {
      name: /Client initiates upload/,
    });
    const second = screen.getByRole("button", {
      name: /Mux webhook confirms asset readiness/,
    });
    expect(first).toHaveAttribute("aria-pressed", "true");
    expect(second).toHaveAttribute("aria-pressed", "false");

    await user.click(second);

    expect(first).toHaveAttribute("aria-pressed", "false");
    expect(second).toHaveAttribute("aria-pressed", "true");
  });

  it("shows the AI and Database detail lines with plain layer names", async () => {
    const user = userEvent.setup();
    render(<FlowViewer nodes={nodes} />);

    await user.click(
      screen.getByRole("button", { name: /Gemini generates structured video title/ }),
    );
    expect(
      screen.getByText(/LAYER: AI · Gemini generates structured video title/),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Model output is parsed against a strict schema."),
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /PostgreSQL stores ownership rows/ }),
    );
    expect(
      screen.getByText(/LAYER: Database · PostgreSQL stores ownership rows/),
    ).toBeInTheDocument();
  });

  it("reports selection through the optional callback", async () => {
    const user = userEvent.setup();
    const onSelectFlowNode = vi.fn();
    render(<FlowViewer nodes={nodes} onSelectFlowNode={onSelectFlowNode} />);

    await user.click(
      screen.getByRole("button", { name: /Upstash Workflow runs AI thumbnail/ }),
    );

    expect(onSelectFlowNode).toHaveBeenCalledWith("workflow-ai-thumbnail");
  });
});