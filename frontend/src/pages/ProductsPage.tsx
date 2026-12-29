import { useState } from "react";
import { Grid3x3, Grid2x2 } from "lucide-react";

import { useProducts } from "../features/products/hooks/useProducts";
import { ProductGrid } from "../features/products/components/ProductGrid";
import { ProductGridSkeleton } from "../features/products/components/ProductGridSkeleton";
import type { GridColumns } from "../features/products/components/gridColumns";
import { Container } from "../components";

const gridOptions: {
  columns: GridColumns;
  label: string;
  icon: typeof Grid3x3 | typeof Grid2x2;
}[] = [
  { columns: 3, label: "3 columns", icon: Grid2x2 },
  { columns: 5, label: "5 columns", icon: Grid3x3 },
];

export function ProductsPage() {
  const { data: products, isPending, isError, refetch } = useProducts();
  const [columns, setColumns] = useState<GridColumns>(5);

  if (isError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f6f4f1] px-6">
        <div className="bg-white px-8 py-10 text-center shadow-sm ring-1 ring-black/5">
          <p className="text-neutral-800">Failed to load products.</p>

          <button
            onClick={() => refetch()}
            className="mt-5 cursor-pointer bg-neutral-900 px-5 py-2.5 text-sm text-white transition hover:bg-neutral-700"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen py-12">
      <Container className="space-y-8">
        <header className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm md:text-base uppercase tracking-wider font-medium">
              Collection
            </p>
            <h1 className="text-2xl md:text-4xl font-bold">All products</h1>
          </div>

          <div className="flex items-center gap-1">
            {gridOptions.map(({ columns: option, label, icon: Icon }) => {
              const isActive = columns === option;

              return (
                <button
                  key={option}
                  type="button"
                  aria-label={label}
                  aria-pressed={isActive}
                  onClick={() => setColumns(option)}
                  className={`cursor-pointer p-2 transition rounded-full  ${
                    isActive
                      ? "bg-black text-white"
                      : "bg-transparent text-black"
                  }`}
                >
                  <Icon className="size-6" />
                </button>
              );
            })}
          </div>
        </header>

        {isPending ? (
          <ProductGridSkeleton columns={columns} />
        ) : products.length > 0 ? (
          <ProductGrid products={products} columns={columns} />
        ) : (
          <p className="text-neutral-500">No products found.</p>
        )}
      </Container>
    </main>
  );
}
