import { useFavoritesStore } from "../store/favorites.store";

// Hook do sprawdzania czy produkt jest ulubiony oraz dodawania/usuwania go z ulubionych
export const useFavorites = (productId: string) => {
  const isFavorite = useFavoritesStore((state) =>
    state.productIds.includes(productId),
  );
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  return {
    isFavorite,
    toggleFavorite: () => toggleFavorite(productId),
  };
};

// Hook do pobierania ID ulubionych produktów
const useFavoriteIds = () => {
  return useFavoritesStore((state) => state.productIds);
};

export default useFavoriteIds;
