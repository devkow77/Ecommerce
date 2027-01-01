import {
  Columns2,
  Columns3,
  Grid2x2,
  Grid3x3,
  Square,
  type LucideIcon,
} from "lucide-react";

import { useGridLayoutStore } from "../store/gridLayout.store";
import type {
  DesktopGridColumns,
  MobileGridColumns,
  TabletGridColumns,
} from "./gridColumns";

const mobileGridOptions: {
  columns: MobileGridColumns;
  label: string;
  icon: LucideIcon;
}[] = [
  { columns: 1, label: "1 column", icon: Square },
  { columns: 2, label: "2 columns", icon: Columns2 },
];

const tabletGridOptions: {
  columns: TabletGridColumns;
  label: string;
  icon: LucideIcon;
}[] = [
  { columns: 2, label: "2 columns", icon: Columns2 },
  { columns: 3, label: "3 columns", icon: Columns3 },
];

const desktopGridOptions: {
  columns: DesktopGridColumns;
  label: string;
  icon: LucideIcon;
}[] = [
  { columns: 3, label: "3 columns", icon: Grid2x2 },
  { columns: 5, label: "5 columns", icon: Grid3x3 },
];

/** Renders column-count buttons for one breakpoint. */
const GridToggle = <T extends number>({
  options,
  value,
  onChange,
  className,
}: {
  options: { columns: T; label: string; icon: LucideIcon }[];
  value: T;
  onChange: (columns: T) => void;
  className: string;
}) => {
  return (
    <div className={className}>
      {options.map(({ columns: option, label, icon: Icon }) => {
        const isActive = value === option;

        return (
          <button
            key={option}
            type="button"
            aria-label={label}
            aria-pressed={isActive}
            onClick={() => onChange(option)}
            className={`cursor-pointer rounded-full p-2 transition focus-visible:outline-2 focus-visible:outline-offset-2 ${
              isActive ? "bg-black text-white" : "text-black"
            }`}
          >
            <Icon className="size-6" />
          </button>
        );
      })}
    </div>
  );
};

/** Lets the user change how many product columns are shown on each screen size. */
const GridLayoutControls = () => {
  const layout = useGridLayoutStore((state) => state.layout);
  const setMobileColumns = useGridLayoutStore(
    (state) => state.setMobileColumns,
  );
  const setTabletColumns = useGridLayoutStore(
    (state) => state.setTabletColumns,
  );
  const setDesktopColumns = useGridLayoutStore(
    (state) => state.setDesktopColumns,
  );

  return (
    <>
      <GridToggle
        options={mobileGridOptions}
        value={layout.mobile}
        onChange={setMobileColumns}
        className="flex items-center gap-1 sm:hidden"
      />
      <GridToggle
        options={tabletGridOptions}
        value={layout.tablet}
        onChange={setTabletColumns}
        className="hidden items-center gap-1 sm:flex md:hidden"
      />
      <GridToggle
        options={desktopGridOptions}
        value={layout.desktop}
        onChange={setDesktopColumns}
        className="hidden items-center gap-1 md:flex"
      />
    </>
  );
};

export default GridLayoutControls;
