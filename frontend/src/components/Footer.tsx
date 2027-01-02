import { Link } from "react-router-dom";
import { Container } from "@/components";

interface Link {
  to: string;
  label: string;
}

const shopLinks: Link[] = [
  { to: "/products", label: "All products" },
  { to: "/new", label: "New In" },
  { to: "/favorites", label: "Favorites" },
] as const;

const helpLinks: Link[] = [
  { to: "/size-guide", label: "Size guide" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

const Footer = () => {
  return (
    <footer className="border-t border-emerald-950/10 bg-emerald-950/5 text-neutral-600">
      <Container className="grid gap-10 py-12 md:grid-cols-[2fr_1fr_1fr]">
        {/* FIRST COLUMN */}
        <div className="space-y-4">
          <Link
            to="/"
            className="flex items-center gap-2 text-sm font-semibold uppercase md:text-base"
          >
            <img
              src="/images/logo.png"
              alt="Wearland logo"
              className="size-18 object-contain object-center"
            />
          </Link>
          <p className="max-w-sm text-sm">
            Everyday clothing with simple cuts, durable fabrics, and pieces that
            mix easily into a regular wardrobe.
          </p>
        </div>
        {/* SECOND COLUMN */}
        <div>
          <p className="text-xs font-medium tracking-wider uppercase">Shop</p>
          <ul className="mt-4 space-y-2 text-sm">
            {shopLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="hover:text-black">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        {/* THIRD COLUMN */}
        <div>
          <p className="text-xs font-medium tracking-wider uppercase">Help</p>
          <ul className="mt-4 space-y-2 text-sm">
            {helpLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="hover:text-black">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-neutral-200">
        <Container className="flex flex-col gap-2 py-5 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Velora store. All rights reserved.
            Website is only for educational purposes. Made by{" "}
            <a
              href="https://github.com/devkow77"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold"
            >
              devkow77
            </a>
          </p>
          <p>velora@example.com</p>
        </Container>
      </div>
    </footer>
  );
};

export default Footer;
