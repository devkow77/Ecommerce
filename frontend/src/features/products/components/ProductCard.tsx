import type { Product } from "../types/product.types";
import { Heart, Plus } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

const priceFormatter = new Intl.NumberFormat("pl-PL", {
  style: "currency",
  currency: "PLN",
});

export function ProductCard({ product }: ProductCardProps) {
  const image = product.images[0];

  return (
    <article className="group cursor-pointer overflow-hidden">
      <div className="relative aspect-4/5 overflow-hidden bg-neutral-100">
        {image ? (
          <img
            src={image.url}
            alt={image.alt}
            loading="lazy"
            className="absolute size-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="absolute size-full grid place-items-center">
            No image
          </div>
        )}

        {product.featured && (
          <span className="hidden sm:block absolute left-3 top-3 bg-yellow-200 text-yellow-800 text-xs tracking-wider px-3 py-1 font-medium uppercase shadow-sm rounded-sm">
            Featured
          </span>
        )}

        <span className="absolute bg-white p-2 rounded-full right-1.5 sm:right-3 top-1.5 sm:top-3 shadow-sm">
          <Heart className="size-4" />
        </span>

        <div className="hidden sm:flex absolute bottom-3 left-3 p-2 sm:px-3 bg-white rounded-full items-center gap-1 shadow-sm">
          <Plus className="size-4" />{" "}
          <span className="text-xs font-medium">Add to cart</span>
        </div>
      </div>

      <div className="py-3 sm:py-4 group-hover:opacity-80 transition-opacity duration-300 text-sm sm:text-base">
        <h2 className="font-semibold uppercase">{product.name}</h2>
        <p className="">{priceFormatter.format(product.price)}</p>
      </div>
    </article>
  );
}
