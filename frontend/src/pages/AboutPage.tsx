import { Link } from "react-router-dom";
import {
  ArrowRight,
  Layers,
  Repeat,
  Shirt,
  type LucideIcon,
} from "lucide-react";
import { Container } from "../components";
import { Skeleton } from "../components/ui/skeleton";
import { useProducts } from "../features/products/hooks";
import type { Product } from "../features/products/types/product.types";

interface Value {
  icon: LucideIcon;
  title: string;
  text: string;
}

interface Note {
  label: string;
  title: string;
  text: string;
}

const values: Value[] = [
  {
    icon: Shirt,
    title: "Simple cuts",
    text: "Clean shapes that sit easily on the body and stay current beyond a single season.",
  },
  {
    icon: Layers,
    title: "Durable fabrics",
    text: "Cloth chosen to keep its colour, weight, and structure through regular wear.",
  },
  {
    icon: Repeat,
    title: "Easy to mix",
    text: "T-shirts, hoodies, jeans, and accessories designed to work together in one wardrobe.",
  },
] as const;

const notes: Note[] = [
  {
    label: "01",
    title: "Made for daily wear",
    text: "The collection covers the pieces people actually reach for: soft tees, heavyweight hoodies, straight jeans, and small accessories.",
  },
  {
    label: "02",
    title: "Quiet details",
    text: "We keep branding low and construction straightforward, so the clothes stay useful after the first few wears.",
  },
  {
    label: "03",
    title: "A smaller edit",
    text: "Fewer styles, clearer choices. Each piece is meant to pair with what you already own.",
  },
] as const;

/** Picks distinct catalog photos for the story and gallery blocks. */
const pickAboutImages = (products: Product[]) => {
  const withImages = products.filter((product) => product.images[0]);
  const featured = withImages.filter((product) => product.featured);
  const pool = [
    ...featured,
    ...withImages.filter(
      (product) => !featured.some((item) => item.id === product.id),
    ),
  ];

  const story = pool[0];
  const gallery = pool
    .filter((product) => product.id !== story?.id)
    .slice(0, 4);

  return {
    story,
    gallery: gallery.length > 0 ? gallery : pool.slice(0, 4),
  };
};

const AboutPage = () => {
  const { data: products = [], isPending } = useProducts();
  const { story, gallery } = pickAboutImages(products);

  return (
    <main>
      <header className="relative border-b border-black/10 bg-black/5 py-20">
        <img
          src="/images/fashion.webp"
          alt="Fashion"
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-black/70 to-black/70 sm:from-black/90 sm:to-black/20" />
        <Container className="grid items-center gap-6 py-8 md:grid-cols-2 md:gap-10 md:py-10">
          <div className="z-10 space-y-3 text-white">
            <p className="mb-1 text-sm font-medium tracking-wider uppercase">
              About
            </p>
            <h1 className="text-3xl font-bold md:text-5xl">
              Clothes for ordinary days
            </h1>
            <p className="max-w-md text-sm md:text-base">
              We make everyday clothing with simple cuts, durable fabrics, and
              pieces that move from weekday mornings to slower weekends.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-yellow-500 px-4 py-2 text-sm font-medium tracking-wider text-white uppercase duration-200 hover:bg-yellow-400 sm:px-6 sm:py-3"
              >
                Contact with us <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center rounded-full bg-emerald-800 px-4 py-2 text-sm font-medium tracking-wider text-white uppercase duration-200 hover:bg-emerald-700 sm:px-6 sm:py-3"
              >
                collection
              </Link>
            </div>
          </div>
        </Container>
      </header>

      <section className="py-10 sm:py-16">
        <Container className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
          <div className="mx-auto w-full max-w-xs overflow-hidden rounded-xl bg-neutral-100 sm:max-w-sm">
            {isPending ? (
              <Skeleton className="aspect-4/5 w-full rounded-xl" />
            ) : story?.images[0] ? (
              <div className="relative aspect-4/5 overflow-hidden">
                <img
                  src={story.images[0].url}
                  alt={story.images[0].alt}
                  className="absolute size-full object-cover"
                />
              </div>
            ) : (
              <div className="grid aspect-4/5 place-items-center text-sm text-neutral-500">
                Collection preview
              </div>
            )}
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium tracking-wider uppercase md:text-base">
              Our approach
            </p>
            <h2 className="text-2xl font-bold md:text-4xl">
              A wardrobe that stays in rotation
            </h2>
            <p className="pt-2 text-sm text-neutral-600 md:text-base">
              The store began with a short list of clothes we wanted to wear
              ourselves: honest fabrics, familiar fits, and colours that sit
              next to each other without effort.
            </p>
            <p className="text-sm text-neutral-600 md:text-base">
              Every piece is chosen to last through regular washing and to mix
              with the rest of the collection, so getting dressed stays simple.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-y border-neutral-200 bg-emerald-950 py-10 text-white sm:py-16">
        <Container className="space-y-6 sm:space-y-8">
          <div className="space-y-2">
            <p className="text-sm font-medium tracking-wider uppercase md:text-base">
              What we care about
            </p>
            <h2 className="text-2xl font-bold md:text-4xl">
              Built around the everyday
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3 md:gap-6">
            {values.map(({ icon: Icon, title, text }) => (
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

      <section className="py-10 sm:py-16">
        <Container className="space-y-6 sm:space-y-8">
          <div className="space-y-2">
            <p className="text-sm font-medium tracking-wider uppercase md:text-base">
              The collection
            </p>
            <h2 className="text-2xl font-bold md:text-4xl">How we edit it</h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {notes.map((note) => (
              <article
                key={note.label}
                className="border-t border-neutral-200 pt-5"
              >
                <p className="text-xs font-medium tracking-wider text-neutral-500 uppercase">
                  {note.label}
                </p>
                <h3 className="mt-3 text-lg font-semibold">{note.title}</h3>
                <p className="mt-2 text-sm text-neutral-600">{note.text}</p>
              </article>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {isPending
              ? Array.from({ length: 4 }, (_, index) => (
                  <Skeleton
                    key={index}
                    className="aspect-4/5 w-full rounded-xl"
                  />
                ))
              : gallery.map((product) => (
                  <Link
                    key={product.id}
                    to="/products"
                    className="group overflow-hidden rounded-xl bg-neutral-100"
                  >
                    <div className="relative aspect-4/5 overflow-hidden">
                      <img
                        src={product.images[0].url}
                        alt={product.images[0].alt}
                        className="absolute size-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex items-center justify-between bg-white px-4 py-3">
                      <span className="text-sm font-semibold tracking-wider uppercase">
                        {product.name}
                      </span>
                      <ArrowRight className="size-4" />
                    </div>
                  </Link>
                ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-neutral-200 bg-black/5 py-10 sm:py-16">
        <Container className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-2">
            <p className="text-sm font-medium tracking-wider uppercase md:text-base">
              Visit the shop
            </p>
            <h2 className="text-2xl font-bold md:text-4xl">
              Find a piece for the week ahead
            </h2>
            <p className="max-w-lg text-sm text-neutral-600 md:text-base">
              Browse the full collection, or write to us if you need help with
              fit, fabric, or an order.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-800 px-4 py-2 text-sm font-medium tracking-wider text-white uppercase duration-200 hover:bg-emerald-700 sm:px-6 sm:py-3"
            >
              Shop collection
              <ArrowRight className="size-4" />
            </Link>
            <Link
              to="/size-guide"
              className="inline-flex items-center rounded-full bg-black px-4 py-2 text-sm font-medium tracking-wider text-white uppercase duration-200 hover:bg-black/80 sm:px-6 sm:py-3"
            >
              Size guide
            </Link>
          </div>
        </Container>
      </section>
    </main>
  );
};

export default AboutPage;
