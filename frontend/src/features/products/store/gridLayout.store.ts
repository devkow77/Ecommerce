import { create } from "zustand";
import { persist } from "zustand/middleware";

import {
  defaultGridLayout,
  sanitizeGridLayout,
  type DesktopGridColumns,
  type GridLayout,
  type MobileGridColumns,
  type TabletGridColumns,
} from "../components/gridColumns";

interface GridLayoutState {
  layout: GridLayout;
  setMobileColumns: (columns: MobileGridColumns) => void;
  setTabletColumns: (columns: TabletGridColumns) => void;
  setDesktopColumns: (columns: DesktopGridColumns) => void;
}

export const useGridLayoutStore = create<GridLayoutState>()(
  persist(
    (set) => ({
      layout: defaultGridLayout,
      setMobileColumns: (mobile) =>
        set((state) => ({ layout: { ...state.layout, mobile } })),
      setTabletColumns: (tablet) =>
        set((state) => ({ layout: { ...state.layout, tablet } })),
      setDesktopColumns: (desktop) =>
        set((state) => ({ layout: { ...state.layout, desktop } })),
    }),
    {
      name: "grid-layout",
      partialize: (state) => ({ layout: state.layout }),
      merge: (persistedState, currentState) => {
        const persistedLayout =
          persistedState &&
          typeof persistedState === "object" &&
          "layout" in persistedState
            ? persistedState.layout
            : undefined;

        return {
          ...currentState,
          layout: sanitizeGridLayout(persistedLayout),
        };
      },
    },
  ),
);
