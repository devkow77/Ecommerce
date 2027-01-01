import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../api/products.api";

// Hook do pobierania produktów z API
const useProducts = () => {
  return useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });
};

export default useProducts;
