import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Container } from "../components";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  GridLayoutControls,
  ProductGrid,
  ProductGridSkeleton,
} from "../features/products/components";
import { useCategories, useProducts } from "../features/products/hooks";
import { useGridLayoutStore } from "../features/products/store/gridLayout.store";
import type { Product } from "../features/products/types/product.types";

const SORT_OPTIONS = [
  { value: "default", label: "Default" },
  { value: "price-asc", label: "Lowest price" },
  { value: "price-desc", label: "Highest price" },
] as const;

/** Returns a new product list ordered by the selected price sort. */
function sortProducts(products: Product[], sort: string | null) {
  if (sort === "price-asc") {
    return [...products].sort((a, b) => a.price - b.price);
  }

  if (sort === "price-desc") {
    return [...products].sort((a, b) => b.price - a.price);
  }

  return products;
}

interface ProductsPageProps {
  featuredOnly?: boolean;
}

/** Lists catalog products, optionally limited to featured items or a selected category. */
const ProductsPage = ({ featuredOnly = false }: ProductsPageProps) => {
  const { data: products, isPending, isError, refetch } = useProducts();
  const { data: categories = [] } = useCategories();
  const [searchParams, setSearchParams] = useSearchParams();
  const categorySlug = searchParams.get("category");
  const sortParam = searchParams.get("sort");
  const sort =
    sortParam === "price-asc" || sortParam === "price-desc" ? sortParam : "";
  const layout = useGridLayoutStore((state) => state.layout);

  const selectedCategory = categories.find(
    (category) => category.slug === categorySlug,
  );

  const visibleProducts = useMemo(() => {
    if (!products) return [];

    const filteredProducts = products.filter((product) => {
      if (featuredOnly && !product.featured) {
        return false;
      }

      if (categorySlug && product.category?.slug !== categorySlug) {
        return false;
      }

      return true;
    });

    return sortProducts(filteredProducts, sort);
  }, [categorySlug, featuredOnly, products, sort]);

  const heading = featuredOnly
    ? "New In"
    : (selectedCategory?.name ?? "All products");

  /** Updates the sort query param while keeping the current category filter. */
  function handleSortChange(nextSort: string) {
    const nextParams = new URLSearchParams(searchParams);

    if (nextSort === "price-asc" || nextSort === "price-desc") {
      nextParams.set("sort", nextSort);
    } else {
      nextParams.delete("sort");
    }

    setSearchParams(nextParams);
  }

  if (isError) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6">
        <div className="bg-white px-8 py-10 text-center shadow-sm ring-1 ring-black/5">
          <p className="text-neutral-800">Failed to load products.</p>
          <button
            type="button"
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
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium tracking-wider uppercase md:text-base">
              Collection
            </p>
            <h1 className="text-2xl font-bold md:text-4xl">{heading}</h1>
          </div>
          <div className="flex flex-wrap items-end gap-4">
            <Select value={sort || "default"} onValueChange={handleSortChange}>
              <SelectTrigger
                aria-label="Sort by price"
                className="min-w-40 bg-white"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {SORT_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            <GridLayoutControls />
          </div>
        </header>
        {isPending ? (
          <ProductGridSkeleton layout={layout} />
        ) : (
          <ProductGrid products={visibleProducts} layout={layout} />
        )}
      </Container>
    </main>
  );
};

export default ProductsPage;
