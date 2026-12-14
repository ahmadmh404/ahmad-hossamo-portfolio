import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";

import { CopyEmailButton } from "../copy-email-button";

const email = "ahmadhossamo789@gmail.com";

function setClipboard(writeText: (text: string) => Promise<void>) {
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText },
    configurable: true,
  });
}

function removeClipboard() {
  Object.defineProperty(navigator, "clipboard", {
    value: undefined,
    configurable: true,
  });
}

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  removeClipboard();
});

describe("CopyEmailButton", () => {
  it("shows Copied after a successful write and returns to idle after 2000ms", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    setClipboard(writeText);

    render(<CopyEmailButton email={email} />);

    expect(
      screen.getByRole("button", { name: "Copy Email" }),
    ).toBeInTheDocument();

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Copy Email" }));
    });

    expect(writeText).toHaveBeenCalledWith(email);
    expect(screen.getByRole("button", { name: "Copied" })).toBeInTheDocument();

    await act(async () => {
      vi.advanceTimersByTime(2000);
    });

    expect(
      screen.getByRole("button", { name: "Copy Email" }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Copied" })).toBeNull();
  });

  it("restarts the confirmation timer on a second successful click", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    setClipboard(writeText);

    render(<CopyEmailButton email={email} />);

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Copy Email" }));
    });
    expect(screen.getByRole("button", { name: "Copied" })).toBeInTheDocument();

    await act(async () => {
      vi.advanceTimersByTime(1000);
    });

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Copied" }));
    });
    expect(writeText).toHaveBeenCalledTimes(2);

    await act(async () => {
      vi.advanceTimersByTime(1500);
    });
    expect(screen.getByRole("button", { name: "Copied" })).toBeInTheDocument();

    await act(async () => {
      vi.advanceTimersByTime(500);
    });
    expect(
      screen.getByRole("button", { name: "Copy Email" }),
    ).toBeInTheDocument();
  });

  it("shows the email as selectable text when the write rejects", async () => {
    const writeText = vi.fn().mockRejectedValue(new Error("blocked"));
    setClipboard(writeText);

    render(<CopyEmailButton email={email} />);

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Copy Email" }));
    });

    expect(screen.queryByText("Copied")).toBeNull();
    const shown = screen.getByText(email);
    expect(shown).toBeInTheDocument();
    expect(shown).toHaveClass("select-all");
  });

  it("shows the email as selectable text when the clipboard API is missing", async () => {
    removeClipboard();

    render(<CopyEmailButton email={email} />);

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Copy Email" }));
    });

    expect(screen.queryByText("Copied")).toBeNull();
    const shown = screen.getByText(email);
    expect(shown).toBeInTheDocument();
    expect(shown).toHaveClass("select-all");
  });
});
