import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { TopErrorBoundary } from "../components/TopErrorBoundary";

const BrokenEditor = () => {
  throw new Error("Test editor crash");
};

describe("editor error recovery", () => {
  it("offers local recovery without an upstream bug report or tracking notice", () => {
    const consoleError = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});
    try {
      render(
        <TopErrorBoundary>
          <BrokenEditor />
        </TopErrorBoundary>,
      );
      expect(
        screen.getByRole("button", { name: /reloading the page/i }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("textbox", { name: /scene content/i }),
      ).toHaveAttribute("readonly");
      expect(
        screen.queryByRole("button", { name: /bug tracker/i }),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByText(/tracked on our system/i),
      ).not.toBeInTheDocument();
    } finally {
      consoleError.mockRestore();
    }
  });
});
