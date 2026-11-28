import { THEME } from "@excalidraw/excalidraw";
import { useEffect, useLayoutEffect, useState } from "react";

import type { Theme } from "@excalidraw/element/types";

import { STORAGE_KEYS } from "./app_constants";

const getDarkThemeMediaQuery = (): MediaQueryList | undefined =>
  window.matchMedia?.("(prefers-color-scheme: dark)");

const resolveTheme = (theme: Theme | "system"): Theme => {
  if (theme !== "system") {
    return theme;
  }
  return getDarkThemeMediaQuery()?.matches ? THEME.DARK : THEME.LIGHT;
};

export const useHandleAppTheme = () => {
  const [appTheme, setAppTheme] = useState<Theme | "system">(() => {
    try {
      const savedTheme = localStorage.getItem(STORAGE_KEYS.LOCAL_STORAGE_THEME);
      if (savedTheme === THEME.LIGHT || savedTheme === "system") {
        return savedTheme;
      }
    } catch {
      // The editor can still apply a theme when storage is unavailable.
    }
    return THEME.DARK;
  });
  const [editorTheme, setEditorTheme] = useState<Theme>(() =>
    resolveTheme(appTheme),
  );

  useEffect(() => {
    const mediaQuery = getDarkThemeMediaQuery();

    const handleChange = (e: MediaQueryListEvent) => {
      setEditorTheme(e.matches ? THEME.DARK : THEME.LIGHT);
    };

    if (appTheme === "system") {
      mediaQuery?.addEventListener("change", handleChange);
    }

    return () => {
      mediaQuery?.removeEventListener("change", handleChange);
    };
  }, [appTheme]);

  useLayoutEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.LOCAL_STORAGE_THEME, appTheme);
    } catch {
      // A blocked write should not prevent changing the theme.
    }
    setEditorTheme(resolveTheme(appTheme));
  }, [appTheme]);

  return { editorTheme, appTheme, setAppTheme };
};
