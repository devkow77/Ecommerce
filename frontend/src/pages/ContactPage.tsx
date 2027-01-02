import { type FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  Phone,
  type LucideIcon,
} from "lucide-react";
import { Container } from "../components";

interface StoreDetail {
  icon: LucideIcon;
  title: string;
  lines: string[];
  href?: string;
}

interface FormValues {
  name: string;
  email: string;
  phone: string;
  topic: string;
  orderNumber: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const STORE = {
  name: "Velora",
  street: "Marszałkowska 140",
  city: "00-061 Warsaw",
  country: "Poland",
  phone: "+48 22 100 20 30",
  email: "velora@example.com",
  mapsQuery: "Marszałkowska 140, Warszawa",
  mapsLat: 52.2371749,
  mapsLng: 21.0079191,
} as const;

const storeDetails: StoreDetail[] = [
  {
    icon: MapPin,
    title: "Store address",
    lines: [STORE.street, `${STORE.city}, ${STORE.country}`],
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(STORE.mapsQuery)}`,
  },
  {
    icon: Phone,
    title: "Phone",
    lines: [STORE.phone, "Call during opening hours"],
    href: `tel:${STORE.phone.replace(/\s/g, "")}`,
  },
  {
    icon: Mail,
    title: "Email",
    lines: [STORE.email, "We reply within one working day"],
    href: `mailto:${STORE.email}`,
  },
  {
    icon: Clock,
    title: "Opening hours",
    lines: ["Mon–Fri 10:00–19:00", "Sat 10:00–16:00", "Sun closed"],
  },
] as const;

const topics = [
  { value: "order", label: "Order status" },
  { value: "returns", label: "Returns and exchanges" },
  { value: "product", label: "Product or size advice" },
  { value: "shipping", label: "Shipping" },
  { value: "other", label: "Something else" },
] as const;

const emptyForm: FormValues = {
  name: "",
  email: "",
  phone: "",
  topic: "",
  orderNumber: "",
  message: "",
};

const fieldClass =
  "w-full rounded-lg border border-neutral-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-neutral-400 focus:ring-2 focus:ring-black/5";
const labelClass =
  "text-xs font-medium tracking-wider text-neutral-500 uppercase";

const mapsEmbedSrc = `https://maps.google.com/maps?q=${STORE.mapsLat},${STORE.mapsLng}&hl=en&z=16&output=embed`;
const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(STORE.mapsQuery)}`;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Returns field errors for an empty, invalid, or too-short contact form. */
const validateForm = (values: FormValues): FormErrors => {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Enter your name.";
  }

  if (!emailPattern.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.topic) {
    errors.topic = "Choose a topic.";
  }

  if (values.message.trim().length < 10) {
    errors.message = "Write at least 10 characters so we can help.";
  }

  return errors;
};

const apiUrl = import.meta.env.VITE_API_URL ?? "http://localhost:4000";

const ContactPage = () => {
  const [values, setValues] = useState<FormValues>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateForm(values);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setIsSending(true);
    setSubmitError("");

    try {
      const response = await fetch(`${apiUrl}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          topic: values.topic,
          orderNumber: values.orderNumber.trim(),
          message: values.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error("Could not send the message.");
      }

      setIsSent(true);
    } catch {
      setSubmitError("Could not send your message. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  const resetForm = () => {
    setValues(emptyForm);
    setErrors({});
    setIsSent(false);
    setSubmitError("");
  };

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
              Contact
            </p>
            <h1 className="text-3xl font-bold md:text-5xl">
              We are here to help
            </h1>
            <p className="max-w-md text-sm md:text-base">
              Write to us about an order, a return, or a size question. You can
              also visit the store on Marszałkowska in Warsaw.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="#contact-form"
                className="inline-flex items-center gap-2 rounded-full bg-yellow-500 px-4 py-2 text-sm font-medium tracking-wider text-white uppercase duration-200 hover:bg-yellow-400 sm:px-6 sm:py-3"
              >
                Send a message
                <ArrowRight className="size-4" />
              </a>
              <a
                href={mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full bg-emerald-800 px-4 py-2 text-sm font-medium tracking-wider text-white uppercase duration-200 hover:bg-emerald-700 sm:px-6 sm:py-3"
              >
                Open in Maps
              </a>
            </div>
          </div>
        </Container>
      </header>

      <section className="py-10 sm:py-16">
        <Container className="space-y-6 sm:space-y-8">
          <div className="space-y-2">
            <p className="text-sm font-medium tracking-wider uppercase md:text-base">
              Store details
            </p>
            <h2 className="text-2xl font-bold md:text-4xl">Visit or write</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {storeDetails.map(({ icon: Icon, title, lines, href }) => {
              const content = (
                <>
                  <Icon className="size-6" />
                  <h3 className="mt-4 text-sm font-semibold tracking-wider uppercase">
                    {title}
                  </h3>
                  <div className="mt-2 space-y-1 text-sm text-neutral-600">
                    {lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </>
              );

              if (href) {
                return (
                  <a
                    key={title}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5 transition hover:ring-black/15"
                  >
                    {content}
                  </a>
                );
              }

              return (
                <article
                  key={title}
                  className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5"
                >
                  {content}
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section
        id="contact-form"
        className="scroll-mt-28 border-y border-neutral-200 bg-emerald-950 py-10 text-white sm:py-16"
      >
        <Container className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
          <div className="space-y-4">
            <p className="text-sm font-medium tracking-wider uppercase md:text-base">
              Customer care
            </p>
            <h2 className="text-2xl font-bold md:text-4xl">
              Tell us how we can help
            </h2>
            <p className="text-sm text-white/80 md:text-base">
              Use the form for orders, returns, and product questions. Include
              an order number if you have one, so we can find it quickly.
            </p>
            <ul className="space-y-3 border-t border-white/20 pt-4 text-sm text-white/80">
              <li>Free shipping on orders from 200 zł across Poland.</li>
              <li>Unworn pieces can be returned within 30 days.</li>
              <li>
                Need measurements first? Check the{" "}
                <Link
                  to="/size-guide"
                  className="font-medium text-white underline"
                >
                  size guide
                </Link>
                .
              </li>
            </ul>
          </div>

          <div className="rounded-xl bg-white p-5 text-neutral-900 shadow-sm ring-1 ring-black/5 sm:p-8">
            {isSent ? (
              <div className="space-y-4">
                <p className="text-sm font-medium tracking-wider uppercase">
                  Message sent
                </p>
                <h3 className="text-xl font-bold">Thank you, {values.name}.</h3>
                <p className="text-sm text-neutral-600">
                  We received your note and will reply to {values.email} within
                  one working day.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="cursor-pointer rounded-full bg-neutral-900 px-5 py-2.5 text-sm text-white transition hover:bg-neutral-700"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form className="space-y-4" onSubmit={handleSubmit} noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="space-y-1.5">
                    <span className={labelClass}>Name</span>
                    <input
                      type="text"
                      name="name"
                      autoComplete="name"
                      value={values.name}
                      onChange={(event) =>
                        updateField("name", event.target.value)
                      }
                      aria-invalid={Boolean(errors.name)}
                      className={fieldClass}
                    />
                    {errors.name && (
                      <p className="text-xs text-red-700">{errors.name}</p>
                    )}
                  </label>
                  <label className="space-y-1.5">
                    <span className={labelClass}>Email</span>
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(event) =>
                        updateField("email", event.target.value)
                      }
                      aria-invalid={Boolean(errors.email)}
                      className={fieldClass}
                    />
                    {errors.email && (
                      <p className="text-xs text-red-700">{errors.email}</p>
                    )}
                  </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="space-y-1.5">
                    <span className={labelClass}>Phone (optional)</span>
                    <input
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      value={values.phone}
                      onChange={(event) =>
                        updateField("phone", event.target.value)
                      }
                      className={fieldClass}
                    />
                  </label>
                  <label className="space-y-1.5">
                    <span className={labelClass}>Topic</span>
                    <select
                      name="topic"
                      value={values.topic}
                      onChange={(event) =>
                        updateField("topic", event.target.value)
                      }
                      aria-invalid={Boolean(errors.topic)}
                      className={fieldClass}
                    >
                      <option value="">Choose a topic</option>
                      {topics.map((topic) => (
                        <option key={topic.value} value={topic.value}>
                          {topic.label}
                        </option>
                      ))}
                    </select>
                    {errors.topic && (
                      <p className="text-xs text-red-700">{errors.topic}</p>
                    )}
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className={labelClass}>Order number (optional)</span>
                  <input
                    type="text"
                    name="orderNumber"
                    value={values.orderNumber}
                    onChange={(event) =>
                      updateField("orderNumber", event.target.value)
                    }
                    className={fieldClass}
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className={labelClass}>Message</span>
                  <textarea
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={(event) =>
                      updateField("message", event.target.value)
                    }
                    aria-invalid={Boolean(errors.message)}
                    className={`${fieldClass} resize-y`}
                  />
                  {errors.message && (
                    <p className="text-xs text-red-700">{errors.message}</p>
                  )}
                </label>

                {submitError && (
                  <p className="text-sm text-red-700">{submitError}</p>
                )}

                <button
                  type="submit"
                  disabled={isSending}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-yellow-500 px-5 py-2.5 text-sm font-medium tracking-wider text-white uppercase duration-200 hover:bg-yellow-400 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSending ? "Sending..." : "Send message"}
                  {!isSending && <ArrowRight className="size-4" />}
                </button>
              </form>
            )}
          </div>
        </Container>
      </section>

      <section className="py-10 sm:py-16">
        <Container className="space-y-6 sm:space-y-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <p className="text-sm font-medium tracking-wider uppercase md:text-base">
                Location
              </p>
              <h2 className="text-2xl font-bold md:text-4xl">Find the store</h2>
              <p className="max-w-lg text-sm text-neutral-600 md:text-base">
                {STORE.street}, {STORE.city}. Pickup is available during opening
                hours if you order online.
              </p>
            </div>
            <a
              href={mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium tracking-wider uppercase hover:font-semibold"
            >
              Directions
              <ArrowRight className="size-4" />
            </a>
          </div>
          <div className="relative overflow-hidden rounded-xl bg-neutral-100 ring-1 ring-black/5">
            <iframe
              title={`${STORE.name} store location on Google Maps`}
              src={mapsEmbedSrc}
              className="h-72 w-full border-0 sm:h-96"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <p className="pointer-events-none absolute top-1/2 left-1/2 z-10 -translate-y-[1.15rem] translate-x-3 text-sm font-medium text-[#c5221f] [text-shadow:0_0_3px_#fff,0_0_6px_#fff]">
              Velora Shop
            </p>
          </div>
        </Container>
      </section>
    </main>
  );
};

export default ContactPage;
