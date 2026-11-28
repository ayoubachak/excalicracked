import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { STORAGE_KEYS } from "../app_constants";
import { useHandleAppTheme } from "../useHandleAppTheme";

const ThemeControl = () => {
  const { editorTheme, setAppTheme } = useHandleAppTheme();
  return (
    <button type="button" onClick={() => setAppTheme("light")}>
      {editorTheme}
    </button>
  );
};

describe("app theme and browser storage", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("allows switching themes when browser storage is unavailable", () => {
    const { container } = render(<div />);
    const ownerWindow = container.ownerDocument.defaultView;
    if (!ownerWindow) {
      throw new Error("Expected a browser window");
    }
    const unavailable = () => {
      throw new ownerWindow.DOMException(
        "Storage is unavailable",
        "SecurityError",
      );
    };
    vi.spyOn(ownerWindow.Storage.prototype, "getItem").mockImplementation(
      unavailable,
    );
    vi.spyOn(ownerWindow.Storage.prototype, "setItem").mockImplementation(
      unavailable,
    );

    render(<ThemeControl />);
    fireEvent.click(screen.getByRole("button", { name: "dark" }));
    expect(screen.getByRole("button", { name: "light" })).toBeInTheDocument();
  });

  it("restores a saved theme when the control mounts again", () => {
    const { container, unmount } = render(<ThemeControl />);
    const storage = container.ownerDocument.defaultView?.localStorage;
    try {
      const currentTheme = screen.getByRole("button");
      fireEvent.click(currentTheme);
      expect(storage?.getItem(STORAGE_KEYS.LOCAL_STORAGE_THEME)).toBe("light");

      unmount();
      render(<ThemeControl />);
      expect(screen.getByRole("button", { name: "light" })).toBeInTheDocument();
    } finally {
      storage?.removeItem(STORAGE_KEYS.LOCAL_STORAGE_THEME);
    }
  });
});
