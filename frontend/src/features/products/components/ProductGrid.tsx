import type { Product } from "../types/product.types";
import { ProductCard } from "./ProductCard";
import { columnClasses, type GridColumns } from "./gridColumns";

interface ProductGridProps {
  products: Product[];
  columns: GridColumns;
}

export function ProductGrid({ products, columns }: ProductGridProps) {
  return (
    <div className={`grid gap-4 ${columnClasses[columns]}`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
