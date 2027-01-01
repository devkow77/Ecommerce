import { Skeleton } from "@/components/ui/skeleton";
import { getGridColumnClasses, type GridLayout } from "./gridColumns";

interface ProductGridSkeletonProps {
  layout: GridLayout;
  count?: number;
}

const ProductGridSkeleton = ({
  layout,
  count = 10,
}: ProductGridSkeletonProps) => {
  return (
    <div
      className={`grid gap-4 ${getGridColumnClasses(layout)}`}
      aria-busy="true"
      aria-live="polite"
      aria-label="Loading products"
    >
      {Array.from({ length: count }, (_, index) => (
        <article key={index}>
          <Skeleton className="aspect-4/5 w-full rounded-xl" />
          <div className="space-y-2 py-3 sm:py-4">
            <Skeleton className="h-4 w-3/4 sm:h-5" />
            <Skeleton className="h-4 w-1/3 sm:h-5" />
          </div>
        </article>
      ))}
    </div>
  );
};

export default ProductGridSkeleton;
