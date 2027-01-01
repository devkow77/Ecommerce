import { Link } from "react-router-dom";
import {
  ArrowRight,
  RotateCcw,
  ShieldCheck,
  Shirt,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { Container } from "../components";
import { Skeleton } from "../components/ui/skeleton";
import { useCategories, useProducts } from "../features/products/hooks";
import ProductCard from "../features/products/components/ProductCard";

interface Benefit {
  icon: LucideIcon;
  title: string;
  text: string;
}

const benefits: Benefit[] = [
  {
    icon: Truck,
    title: "Free shipping",
    text: "Orders from 200 zł arrive free across Poland.",
  },
  {
    icon: RotateCcw,
    title: "Easy returns",
    text: "Send unworn pieces back within 30 days.",
  },
  {
    icon: Shirt,
    title: "Durable fabrics",
    text: "Everyday cuts made to keep their shape.",
  },
  {
    icon: ShieldCheck,
    title: "Secure checkout",
    text: "Pay safely and track every order.",
  },
] as const;

const HomePage = () => {
  const { data: products = [], isPending, isError, refetch } = useProducts();
  const { data: categories = [] } = useCategories();

  const featuredProducts = products
    .filter((product) => product.featured)
    .slice(0, 4);
  const homepageProducts =
    featuredProducts.length > 0 ? featuredProducts : products.slice(0, 4);

  return (
    <main>
      {/* HEADER */}
      <header className="relative border-b border-black/10 bg-black/5 py-20">
        <img
          src={"./images/fashion.webp"}
          alt="Fashion"
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-black/70 to-black/70 sm:from-black/90 sm:to-black/20" />
        <Container className="grid items-center gap-6 py-8 md:grid-cols-2 md:gap-10 md:py-10">
          {/* LEFT SIDE - TEXT*/}
          <div className="z-10 space-y-3 text-white">
            <p className="mb-1 text-sm font-medium tracking-wider uppercase">
              New season
            </p>
            <h2 className="text-3xl font-bold md:text-5xl">
              Everyday clothing, made to last
            </h2>
            <p className="max-w-md text-sm md:text-base">
              Simple cuts, durable fabrics, and pieces that work from weekday
              mornings to slower weekends.
            </p>
            {/* CTA BUTTONS */}
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full bg-yellow-500 px-4 py-2 text-sm font-medium tracking-wider text-white uppercase duration-200 hover:bg-yellow-600 sm:px-6 sm:py-3"
              >
                Shop collection
                <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/new"
                className="inline-flex items-center rounded-full bg-neutral-500 px-4 py-2 text-sm font-medium tracking-wider uppercase duration-200 hover:bg-neutral-600 sm:px-6 sm:py-3"
              >
                New In
              </Link>
            </div>
          </div>
        </Container>
      </header>
      {/* FEATURED PRODUCTS */}
      <section className="py-10 sm:py-16">
        <Container className="space-y-6 sm:space-y-8">
          {/* TOP TEXT */}
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium tracking-wider uppercase md:text-base">
                Collection
              </p>
              <h2 className="text-2xl font-bold md:text-4xl">
                Featured pieces
              </h2>
            </div>
            <Link
              to="/products"
              className="hidden items-center gap-2 text-sm font-medium tracking-wider uppercase hover:font-semibold sm:inline-flex"
            >
              View all
              <ArrowRight className="size-4" />
            </Link>
          </div>
          {isError && (
            <div className="bg-white px-8 py-10 text-center shadow-sm ring-1 ring-black/5">
              <p className="text-neutral-800">Failed to load products.</p>
              <button
                type="button"
                onClick={() => refetch()}
                className="mt-5 cursor-pointer bg-neutral-900 px-5 py-2.5 text-sm text-white transition hover:bg-neutral-700"
              >
                Try again
              </button>
            </div>
          )}
          {isPending && (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {Array.from({ length: 4 }, (_, index) => (
                <article key={index}>
                  <Skeleton className="aspect-4/5 w-full rounded-xl" />
                  <div className="space-y-2 py-3 sm:py-4">
                    <Skeleton className="h-4 w-3/4 sm:h-5" />
                    <Skeleton className="h-4 w-1/3 sm:h-5" />
                  </div>
                </article>
              ))}
            </div>
          )}
          {homepageProducts.length > 0 && (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {homepageProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm font-medium tracking-wider uppercase duration-200 sm:hidden"
          >
            View all
            <ArrowRight className="size-4" />
          </Link>
        </Container>
      </section>
      {/* BENEFITS */}
      <section className="border-y border-neutral-200 bg-emerald-950 py-10 text-white sm:py-16">
        <Container className="space-y-6 sm:space-y-8">
          {/* TOP TEXT */}
          <div className="space-y-2">
            <p className="text-sm font-medium tracking-wider uppercase md:text-base">
              Why shop with us
            </p>
            <h2 className="text-2xl font-bold md:text-4xl">
              Built for everyday wear
            </h2>
          </div>
          {/* BENEFITS LIST */}
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {benefits.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-xl bg-white p-6 text-emerald-950 shadow-sm"
              >
                <Icon className="size-6" />
                <h3 className="mt-4 text-sm font-semibold tracking-wider uppercase">
                  {title}
                </h3>
                <p className="mt-2 text-sm text-neutral-600">{text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      {/* CATEGORIES */}
      <section className="py-10 sm:py-16">
        <Container className="space-y-6 sm:space-y-8">
          {/* TOP TEXT */}
          <div className="space-y-2">
            <p className="text-sm font-medium tracking-wider uppercase md:text-base">
              Categories
            </p>
            <h2 className="text-2xl font-bold md:text-4xl">Shop by category</h2>
          </div>
          {/* CATEGORIES LIST */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {categories.map((category) => {
              const image = products.find(
                (product) => product.category?.slug === category.slug,
              )?.images[0];

              return (
                <Link
                  key={category.id}
                  to={`/products?category=${category.slug}`}
                  className="group overflow-hidden rounded-xl bg-neutral-100"
                >
                  <div className="relative aspect-4/5 overflow-hidden">
                    {image ? (
                      <img
                        src={image.url}
                        alt={image.alt}
                        className="absolute size-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="absolute grid size-full place-items-center text-sm text-neutral-500">
                        {category.name}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center justify-between bg-white px-4 py-3">
                    <span className="text-sm font-semibold tracking-wider uppercase">
                      {category.name}
                    </span>
                    <ArrowRight className="size-4" />
                  </div>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>
    </main>
  );
};

export default HomePage;
