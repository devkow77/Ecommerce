export type GridColumns = 3 | 5;

export const columnClasses: Record<GridColumns, string> = {
  3: "grid-cols-2 md:grid-cols-3",
  5: "grid-cols-2 md:grid-cols-3 lg:grid-cols-5",
};
