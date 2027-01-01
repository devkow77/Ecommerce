import type { Product } from "../types/product.types";
import ProductCard from "./ProductCard";
import { getGridColumnClasses, type GridLayout } from "./gridColumns";

interface ProductGridProps {
  products: Product[];
  layout: GridLayout;
}

const ProductGrid = ({ products, layout }: ProductGridProps) => {
  return (
    <div className={`grid gap-4 ${getGridColumnClasses(layout)}`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;
