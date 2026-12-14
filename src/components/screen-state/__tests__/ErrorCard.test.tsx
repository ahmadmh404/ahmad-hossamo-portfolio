import { afterEach, describe, it, expect } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { ErrorCard } from "../ErrorCard";

afterEach(() => cleanup());

describe("ErrorCard", () => {
  it("renders default title and message with destructive styling", () => {
    const { container } = render(
      <ErrorCard title="Save failed" message="Could not save the record." />,
    );
    expect(
      screen.getByRole("heading", { level: 3, name: "Save failed" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Could not save the record.")).toBeInTheDocument();
    const card = screen
      .getByText("Could not save the record.")
      .closest("div") as HTMLElement;
    expect(card).toHaveClass("border-destructive");
    expect(card).toHaveClass("text-destructive");
    expect(container.querySelector("p")).not.toBeNull();
  });

  it("uses default title and omits message when none provided", () => {
    const { container } = render(<ErrorCard />);
    expect(
      screen.getByRole("heading", { level: 3, name: "Something went wrong" }),
    ).toBeInTheDocument();
    expect(container.querySelector("p")).toBeNull();
  });

  it("omits message when not provided", () => {
    const { container } = render(<ErrorCard title="Custom title" />);
    expect(
      screen.getByRole("heading", { level: 3, name: "Custom title" }),
    ).toBeInTheDocument();
    expect(container.querySelector("p")).toBeNull();
  });
});
