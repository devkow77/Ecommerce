import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Check } from "lucide-react";
import { Container } from "../components";
import { useCartStore } from "../features/cart/store/cart.store";

const apiUrl = import.meta.env.VITE_API_URL ?? "http://localhost:4000";

const priceFormatter = new Intl.NumberFormat("pl-PL", {
  style: "currency",
  currency: "PLN",
});

interface CheckoutSessionStatus {
  paymentStatus: string;
  amountTotal: number | null;
  customerEmail: string | null;
  confirmationEmailSent: boolean;
}

const CheckoutSuccessPage = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id") ?? "";
  const clearCart = useCartStore((state) => state.clearCart);
  const [session, setSession] = useState<CheckoutSessionStatus | null>(null);
  const [error, setError] = useState(
    sessionId ? "" : "Checkout session is missing.",
  );
  const [isPending, setIsPending] = useState(Boolean(sessionId));

  useEffect(() => {
    if (!sessionId) {
      return;
    }

    const loadSession = async () => {
      try {
        const response = await fetch(
          `${apiUrl}/api/checkout/session/${encodeURIComponent(sessionId)}`,
        );
        const data = (await response.json()) as CheckoutSessionStatus & {
          message?: string;
        };

        if (!response.ok) {
          throw new Error(data.message || "Could not confirm the payment.");
        }

        setSession(data);

        if (data.paymentStatus === "paid") {
          clearCart();
        }
      } catch (loadError) {
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Could not confirm the payment.",
        );
      } finally {
        setIsPending(false);
      }
    };

    void loadSession();
  }, [clearCart, sessionId]);

  const isPaid = session?.paymentStatus === "paid";

  return (
    <main className="py-12">
      <Container className="max-w-2xl">
        <div className="rounded-xl bg-neutral-50 px-6 py-12 text-center sm:px-10">
          {isPaid ? (
            <div className="mx-auto mb-5 grid size-16 place-items-center rounded-full bg-emerald-600 text-white">
              <Check className="size-8" strokeWidth={2.5} aria-hidden="true" />
            </div>
          ) : null}
          <p className="text-sm font-medium tracking-wider uppercase">
            Checkout
          </p>
          <h1 className="mt-3 text-2xl font-bold md:text-4xl">
            {isPending
              ? "Confirming payment"
              : isPaid
                ? "Payment received"
                : "Payment not completed"}
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm text-neutral-600 md:text-base">
            {isPending
              ? "We are checking the demo payment with Stripe."
              : isPaid
                ? "This was a test payment. No real money was charged."
                : error || "The payment was not completed. Your cart is still saved."}
          </p>
          {isPaid && session?.amountTotal != null ? (
            <p className="mt-4 text-base font-semibold">
              Total {priceFormatter.format(session.amountTotal / 100)}
            </p>
          ) : null}
          {isPaid && session?.customerEmail ? (
            <p className="mt-2 text-sm text-neutral-600">
              Receipt email: {session.customerEmail}
            </p>
          ) : null}
          {isPaid ? (
            <p className="mt-2 text-sm text-neutral-600">
              {session?.confirmationEmailSent
                ? "A confirmation email with your order details was sent."
                : "The confirmation email could not be sent. Your payment is still confirmed."}
            </p>
          ) : null}
          <Link
            to="/products"
            className="mt-8 inline-flex items-center rounded-full bg-black px-6 py-3 text-sm font-medium tracking-wider text-white uppercase transition hover:bg-neutral-800"
          >
            Back to shopping
          </Link>
        </div>
      </Container>
    </main>
  );
};

export default CheckoutSuccessPage;
