import clsx from "clsx";

import { useAppProps } from "./App";
import LibraryMenuBrowseButton from "./LibraryMenuBrowseButton";

import type { ExcalidrawProps, UIAppState } from "../types";

export const LibraryMenuControlButtons = ({
  libraryReturnUrl,
  theme,
  id,
  style,
  children,
  className,
}: {
  libraryReturnUrl: ExcalidrawProps["libraryReturnUrl"];
  theme: UIAppState["theme"];
  id: string;
  style: React.CSSProperties;
  children?: React.ReactNode;
  className?: string;
}) => {
  const showBrowse = useAppProps().UIOptions.showExternalLinks !== false;
  if (!showBrowse && !children) {
    return null;
  }

  return (
    <div
      className={clsx("library-menu-control-buttons", className)}
      style={style}
    >
      {showBrowse && (
        <LibraryMenuBrowseButton
          id={id}
          libraryReturnUrl={libraryReturnUrl}
          theme={theme}
        />
      )}
      {children}
    </div>
  );
};
