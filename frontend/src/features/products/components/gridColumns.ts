export type MobileGridColumns = 1 | 2;
export type TabletGridColumns = 2 | 3;
export type DesktopGridColumns = 3 | 5;

export interface GridLayout {
  mobile: MobileGridColumns;
  tablet: TabletGridColumns;
  desktop: DesktopGridColumns;
}

export const defaultGridLayout: GridLayout = {
  mobile: 2,
  tablet: 3,
  desktop: 5,
};

const mobileColumnClasses: Record<MobileGridColumns, string> = {
  1: "grid-cols-1",
  2: "grid-cols-2",
};

const tabletColumnClasses: Record<TabletGridColumns, string> = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
};

const desktopColumnClasses: Record<DesktopGridColumns, string> = {
  3: "md:grid-cols-3",
  5: "md:grid-cols-5",
};

export function getGridColumnClasses(layout: GridLayout) {
  return `${mobileColumnClasses[layout.mobile]} ${tabletColumnClasses[layout.tablet]} ${desktopColumnClasses[layout.desktop]}`;
}

export function sanitizeGridLayout(value: unknown): GridLayout {
  if (!value || typeof value !== "object") {
    return defaultGridLayout;
  }

  const layout = value as Partial<GridLayout>;

  return {
    mobile: layout.mobile === 1 || layout.mobile === 2 ? layout.mobile : 2,
    tablet: layout.tablet === 2 || layout.tablet === 3 ? layout.tablet : 3,
    desktop: layout.desktop === 3 || layout.desktop === 5 ? layout.desktop : 5,
  };
}
