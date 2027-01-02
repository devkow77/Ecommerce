import { Link } from "react-router-dom";
import { Container } from "../components";

const CheckoutCancelPage = () => {
  return (
    <main className="min-h-screen py-12">
      <Container className="max-w-2xl">
        <div className="rounded-xl bg-neutral-50 px-6 py-12 text-center sm:px-10">
          <p className="text-sm font-medium tracking-wider uppercase">
            Checkout
          </p>
          <h1 className="mt-3 text-2xl font-bold md:text-4xl">
            Payment cancelled
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm text-neutral-600 md:text-base">
            The demo checkout was closed before payment. Your cart is still
            saved, so you can try again.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/products"
              className="inline-flex items-center rounded-full bg-black px-6 py-3 text-sm font-medium tracking-wider text-white uppercase transition hover:bg-neutral-800"
            >
              Back to shopping
            </Link>
          </div>
        </div>
      </Container>
    </main>
  );
};

export default CheckoutCancelPage;
