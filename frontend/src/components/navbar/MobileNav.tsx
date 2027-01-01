import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import Container from "@/components/Container";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import type { Category } from "@/features/products/types/category.types";
import { useCategories } from "@/features/products/hooks";

const pageLinks = [
  { to: "/new", label: "New In" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

interface MobileNavProps {
  onNavigate: () => void;
}

const MobileNav = ({ onNavigate }: MobileNavProps) => {
  const { data: categories = [] } = useCategories();
  const { pathname, search } = useLocation();
  const selectedCategory = new URLSearchParams(search).get("category");
  const isProductsActive = pathname === "/products";
  const [isProductsOpen, setIsProductsOpen] = useState(
    () => selectedCategory !== null,
  );

  return (
    <div className="border-t border-neutral-200 md:hidden">
      <Container className="py-4">
        <NavigationMenu
          viewport={false}
          className="max-w-none flex-col items-stretch"
        >
          <NavigationMenuList className="w-full flex-col items-stretch gap-1">
            <NavigationMenuItem>
              <button
                type="button"
                aria-expanded={isProductsOpen}
                aria-controls="mobile-product-categories"
                onClick={() => setIsProductsOpen((current) => !current)}
                className={`flex w-full items-center justify-between rounded-lg p-2 text-sm transition-all outline-none hover:bg-muted focus:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 ${
                  isProductsActive ? "font-bold" : "font-medium"
                }`}
              >
                Products
                <ChevronDown
                  className={`size-4 transition-transform duration-200 ${
                    isProductsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isProductsOpen && (
                <ul
                  id="mobile-product-categories"
                  className="mt-1 ml-2 flex flex-col gap-1 border-l border-neutral-200 pl-2"
                >
                  <li>
                    <NavigationMenuLink
                      asChild
                      active={
                        pathname === "/products" && selectedCategory === null
                      }
                      className={
                        pathname === "/products" && selectedCategory === null
                          ? "font-bold"
                          : ""
                      }
                    >
                      <Link to="/products" onClick={onNavigate}>
                        All products
                      </Link>
                    </NavigationMenuLink>
                  </li>
                  {categories.map((category: Category) => (
                    <li key={category.id}>
                      <NavigationMenuLink
                        asChild
                        active={
                          pathname === "/products" &&
                          selectedCategory === category.slug
                        }
                        className={
                          pathname === "/products" &&
                          selectedCategory === category.slug
                            ? "font-bold"
                            : ""
                        }
                      >
                        <Link
                          to={`/products?category=${category.slug}`}
                          onClick={onNavigate}
                        >
                          {category.name}
                        </Link>
                      </NavigationMenuLink>
                    </li>
                  ))}
                </ul>
              )}
            </NavigationMenuItem>

            {pageLinks.map((link) => (
              <NavigationMenuItem key={link.to}>
                <NavigationMenuLink
                  asChild
                  active={pathname === link.to}
                  className={pathname === link.to ? "font-bold" : ""}
                >
                  <Link to={link.to} onClick={onNavigate}>
                    {link.label}
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}

            <NavigationMenuItem>
              <NavigationMenuLink
                asChild
                active={pathname === "/size-guide"}
                className={pathname === "/size-guide" ? "font-bold" : ""}
              >
                <Link to="/size-guide" onClick={onNavigate}>
                  Size guide
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </Container>
    </div>
  );
};

export default MobileNav;
