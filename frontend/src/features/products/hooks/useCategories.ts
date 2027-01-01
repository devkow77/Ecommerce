import { useQuery } from "@tanstack/react-query";
import { getCategories } from "../api/categories.api";

// Hook do pobierania kategorii z API
const useCategories = () => {
  return useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });
};

export default useCategories;
