import type { Product } from "../types/product.types";
import { Heart, Plus } from "lucide-react";
import { useAddToCart } from "@/features/cart/hooks/useCart";
import { useFavorites } from "@/features/favorites/hooks/useFavorites";

interface ProductCardProps {
  product: Product;
}

const priceFormatter = new Intl.NumberFormat("pl-PL", {
  style: "currency",
  currency: "PLN",
});

const ProductCard = ({ product }: ProductCardProps) => {
  const image = product.images[0];
  const { isFavorite, toggleFavorite } = useFavorites(product.id);
  const addToCart = useAddToCart();

  return (
    <article className="group cursor-pointer overflow-hidden rounded-xl">
      <div className="relative aspect-4/5 overflow-hidden rounded-xl bg-neutral-100">
        {image ? (
          <img
            src={image.url}
            alt={image.alt}
            loading="lazy"
            className="absolute size-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        ) : (
          <div className="absolute grid size-full place-items-center">
            No image
          </div>
        )}

        {product.featured && (
          <span className="absolute top-2 left-2 rounded-sm bg-yellow-600 px-2 py-1 text-[10px] font-medium tracking-wider text-white uppercase shadow-sm sm:top-3 sm:left-3 sm:px-3 sm:text-xs">
            Featured
          </span>
        )}

        <button
          type="button"
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          aria-pressed={isFavorite}
          onClick={toggleFavorite}
          className="absolute top-1.5 right-1.5 flex size-10 cursor-pointer items-center justify-center rounded-full bg-white shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 sm:top-3 sm:right-3"
        >
          <Heart
            className={`size-5 ${
              isFavorite ? "fill-red-500 text-red-500" : ""
            }`}
          />
        </button>

        <button
          type="button"
          aria-label={`Add ${product.name} to cart`}
          onClick={() => addToCart(product.id)}
          className="absolute bottom-2 left-2 flex cursor-pointer items-center gap-1 rounded-full bg-white p-2 shadow-sm transition-colors duration-300 hover:bg-emerald-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 sm:bottom-3 sm:left-3 sm:px-3"
        >
          <Plus className="size-4" />
          <span className="hidden text-xs font-medium sm:inline">
            Add to cart
          </span>
        </button>
      </div>

      <div className="pt-3 text-sm sm:pt-4 sm:text-base">
        <h2 className="font-semibold uppercase">{product.name}</h2>
        <p>{priceFormatter.format(product.price)}</p>
      </div>
    </article>
  );
};

export default ProductCard;
