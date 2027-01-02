import { useCartStore } from "../store/cart.store";

export const useCartCount = () => {
  return useCartStore((state) =>
    state.items.reduce((total, item) => total + item.quantity, 0),
  );
};

export const useAddToCart = () => {
  return useCartStore((state) => state.addItem);
};
