import { Skeleton } from "@/components/ui/skeleton";

import { columnClasses, type GridColumns } from "./gridColumns";

interface ProductGridSkeletonProps {
  columns: GridColumns;
  count?: number;
}

export function ProductGridSkeleton({
  columns,
  count = 10,
}: ProductGridSkeletonProps) {
  return (
    <div
      className={`grid gap-4 ${columnClasses[columns]}`}
      aria-busy="true"
      aria-live="polite"
      aria-label="Loading products"
    >
      {Array.from({ length: count }, (_, index) => (
        <article key={index}>
          <Skeleton className="aspect-4/5 w-full rounded-none" />
          <div className="space-y-2 py-3 sm:py-4">
            <Skeleton className="h-4 w-3/4 sm:h-5" />
            <Skeleton className="h-4 w-1/3 sm:h-5" />
          </div>
        </article>
      ))}
    </div>
  );
}
