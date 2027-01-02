import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { Container } from "../components";
import useFavoriteIds from "../features/favorites/hooks/useFavorites";
import { useProducts } from "../features/products/hooks";
import {
  GridLayoutControls,
  ProductGrid,
  ProductGridSkeleton,
} from "../features/products/components";
import { useGridLayoutStore } from "../features/products/store/gridLayout.store";

const FavouritesPage = () => {
  const { data: products, isPending, isError, refetch } = useProducts();
  const favoriteIds = useFavoriteIds();
  const layout = useGridLayoutStore((state) => state.layout);

  const favoriteProducts = useMemo(() => {
    if (!products) return [];

    return products.filter((product) => favoriteIds.includes(product.id));
  }, [favoriteIds, products]);

  const isEmpty = !isPending && favoriteProducts.length === 0;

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
        <header className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium tracking-wider uppercase md:text-base">
              Collection
            </p>
            <h1 className="text-2xl font-bold md:text-4xl">Favorites</h1>
          </div>

          {isEmpty ? null : <GridLayoutControls />}
        </header>

        {isPending ? (
          <ProductGridSkeleton layout={layout} />
        ) : isEmpty ? (
          <div className="flex flex-col items-center rounded-xl bg-neutral-50 px-6 py-16 text-center">
            <div className="grid size-14 place-items-center rounded-full bg-white shadow-sm ring-1 ring-black/5">
              <Heart className="size-6 text-neutral-400" />
            </div>
            <h2 className="mt-5 text-xl font-bold md:text-2xl">
              No favorites yet
            </h2>
            <p className="mt-2 max-w-md text-sm text-neutral-600 md:text-base">
              Tap the heart on a product to save it here and find it later.
            </p>
            <Link
              to="/products"
              className="mt-6 inline-flex items-center rounded-full bg-black px-6 py-3 text-sm font-medium tracking-wider text-white uppercase transition hover:bg-neutral-800"
            >
              Browse products
            </Link>
          </div>
        ) : (
          <ProductGrid products={favoriteProducts} layout={layout} />
        )}
      </Container>
    </main>
  );
};

export default FavouritesPage;
