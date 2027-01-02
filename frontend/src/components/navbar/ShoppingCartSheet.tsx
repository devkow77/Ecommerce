import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useCartCount } from "@/features/cart/hooks/useCart";
import { useCartStore } from "@/features/cart/store/cart.store";
import { useProducts } from "@/features/products/hooks";
import {
  FREE_SHIPPING_THRESHOLD,
  getShippingAmount,
} from "@/features/cart/shipping";

const priceFormatter = new Intl.NumberFormat("pl-PL", {
  style: "currency",
  currency: "PLN",
});

const shoppingPaths = ["/", "/products", "/new", "/favorites"];
const apiUrl = import.meta.env.VITE_API_URL ?? "http://localhost:4000";

const ShoppingCartSheet = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const cartCount = useCartCount();
  const items = useCartStore((state) => state.items);
  const isOpen = useCartStore((state) => state.isOpen);
  const setCartOpen = useCartStore((state) => state.setCartOpen);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const { data: products = [], isPending } = useProducts();
  const [isPaying, setIsPaying] = useState(false);
  const [paymentError, setPaymentError] = useState("");

  const handleBackToShopping = () => {
    setCartOpen(false);

    if (!shoppingPaths.includes(pathname)) {
      navigate("/products");
    }
  };

  const handleGoToPayment = async () => {
    setIsPaying(true);
    setPaymentError("");

    try {
      const response = await fetch(`${apiUrl}/api/checkout`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          items: items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
          })),
        }),
      });
      const data = (await response.json()) as {
        url?: string;
        message?: string;
      };

      if (!response.ok || !data.url) {
        throw new Error(data.message || "Could not start checkout.");
      }

      window.location.assign(data.url);
    } catch (error) {
      setPaymentError(
        error instanceof Error ? error.message : "Could not start checkout.",
      );
      setIsPaying(false);
    }
  };

  const cartProducts = items.flatMap((item) => {
    const product = products.find((entry) => entry.id === item.productId);

    if (!product) {
      return [];
    }

    return [{ ...item, product }];
  });

  const subtotal = cartProducts.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const shippingAmount = getShippingAmount(subtotal);
  const total = subtotal + shippingAmount;
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal,
  );
  const isEmpty = !isPending && cartProducts.length === 0;

  return (
    <Sheet open={isOpen} onOpenChange={setCartOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label={cartCount > 0 ? `Cart (${cartCount})` : "Cart"}
          className="relative flex size-10 cursor-pointer items-center justify-center rounded-full text-black"
        >
          <ShoppingBag className="size-6" />
          {cartCount > 0 && (
            <span className="absolute top-1 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] leading-none font-semibold text-white">
              {cartCount > 99 ? "99+" : cartCount}
            </span>
          )}
        </button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Cart</SheetTitle>
          <SheetDescription>
            Review the items you added before checkout.
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-4">
          {isPending ? (
            <p className="text-sm text-neutral-600">Loading cart...</p>
          ) : isEmpty ? (
            <div className="flex flex-col items-center py-10 text-center">
              <div className="grid size-14 place-items-center rounded-full bg-neutral-100">
                <ShoppingBag className="size-6 text-neutral-400" />
              </div>
              <p className="mt-4 text-base font-semibold">Your cart is empty</p>
              <p className="mt-2 max-w-xs text-sm text-neutral-600">
                Add a product from the collection and it will show up here.
              </p>
              <Link
                to="/products"
                onClick={() => setCartOpen(false)}
                className="mt-6 inline-flex items-center rounded-full bg-black px-5 py-2.5 text-sm font-medium tracking-wider text-white uppercase transition hover:bg-neutral-800"
              >
                Browse products
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {cartProducts.map(({ product, quantity }) => {
                const image = product.images[0];

                return (
                  <li
                    key={product.id}
                    className="flex gap-3 border-b border-neutral-200 pb-4"
                  >
                    <div className="size-20 shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                      {image ? (
                        <img
                          src={image.url}
                          alt={image.alt}
                          className="size-full object-cover"
                        />
                      ) : null}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold uppercase">
                            {product.name}
                          </p>
                          <p className="mt-1 text-sm text-neutral-600">
                            {priceFormatter.format(product.price)}
                          </p>
                        </div>
                        <button
                          type="button"
                          aria-label={`Remove ${product.name} from cart`}
                          onClick={() => removeItem(product.id)}
                          className="cursor-pointer rounded-full p-1 text-neutral-500 transition hover:text-black"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                      <div className="mt-3 flex items-center gap-2">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${product.name}`}
                          onClick={() => setQuantity(product.id, quantity - 1)}
                          className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-neutral-200"
                        >
                          <Minus className="size-3.5" />
                        </button>
                        <span className="min-w-6 text-center text-sm font-medium">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${product.name}`}
                          onClick={() => setQuantity(product.id, quantity + 1)}
                          className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-neutral-200"
                        >
                          <Plus className="size-3.5" />
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {!isEmpty && !isPending ? (
          <SheetFooter className="border-t border-neutral-200">
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-neutral-600">Subtotal</span>
                <span>{priceFormatter.format(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-neutral-600">Shipping</span>
                <span>
                  {shippingAmount === 0
                    ? "Free"
                    : priceFormatter.format(shippingAmount)}
                </span>
              </div>
              {remainingForFreeShipping > 0 ? (
                <p className="text-xs text-neutral-500">
                  Add {priceFormatter.format(remainingForFreeShipping)} more for
                  free shipping.
                </p>
              ) : null}
              <div className="flex items-center justify-between pt-1">
                <span className="font-medium tracking-wider uppercase">
                  Total
                </span>
                <span className="text-base font-semibold">
                  {priceFormatter.format(total)}
                </span>
              </div>
            </div>
            {paymentError ? (
              <p className="text-sm text-red-600">{paymentError}</p>
            ) : null}
            <button
              type="button"
              onClick={handleGoToPayment}
              disabled={isPaying}
              className="inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-emerald-800 px-5 py-2.5 text-sm font-medium tracking-wider text-white uppercase duration-200 hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isPaying ? "Redirecting..." : "Go to payment"}
            </button>
            <button
              type="button"
              onClick={handleBackToShopping}
              className="inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-black px-5 py-2.5 text-sm font-medium tracking-wider text-white uppercase duration-200 hover:bg-black/80"
            >
              Back to shopping
            </button>
          </SheetFooter>
        ) : null}
      </SheetContent>
    </Sheet>
  );
};

export default ShoppingCartSheet;
