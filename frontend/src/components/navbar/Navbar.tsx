import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Heart, ShoppingBag } from "lucide-react";
import { Container } from "@/components";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import useFavoriteIds from "@/features/favorites/hooks/useFavorites";
import { useCategories } from "@/features/products/hooks";
import { MobileMenuButton, MobileNav } from "./index";

const Navbar = () => {
  const { data: categories = [] } = useCategories();
  const favoriteIds = useFavoriteIds();
  const { pathname, search } = useLocation();
  const selectedCategory = new URLSearchParams(search).get("category");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <nav className="border-b border-black/10 bg-white">
      <Container className="flex w-full items-center justify-between gap-4">
        {/* LOGO */}
        <Link to="/" onClick={closeMobileMenu}>
          <img
            src="./images/logo.png"
            alt="Wearland logo"
            className="size-18 object-contain object-center"
          />
        </Link>

        {/* DESKTOP MENU */}
        <NavigationMenu className="hidden md:flex" viewport>
          <NavigationMenuList>
            <NavigationMenuItem value="shop">
              <NavigationMenuTrigger
                className={`tracking-wider uppercase ${
                  pathname === "/products" || pathname === "/size-guide"
                    ? "font-bold"
                    : ""
                }`}
              >
                Shop
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-56 gap-1">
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
                      <Link to="/products">All products</Link>
                    </NavigationMenuLink>
                  </li>
                  {categories.map((category) => (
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
                        <Link to={`/products?category=${category.slug}`}>
                          {category.name}
                        </Link>
                      </NavigationMenuLink>
                    </li>
                  ))}
                  <li>
                    <NavigationMenuLink
                      asChild
                      active={pathname === "/size-guide"}
                      className={pathname === "/size-guide" ? "font-bold" : ""}
                    >
                      <Link to="/size-guide">Size guide</Link>
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink
                asChild
                active={pathname === "/new"}
                className={`${navigationMenuTriggerStyle()} tracking-wider uppercase ${
                  pathname === "/new" ? "font-bold" : ""
                }`}
              >
                <Link to="/new">New In</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink
                asChild
                active={pathname === "/about"}
                className={`${navigationMenuTriggerStyle()} tracking-wider uppercase ${
                  pathname === "/about" ? "font-bold" : ""
                }`}
              >
                <Link to="/about">About</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink
                asChild
                active={pathname === "/contact"}
                className={`${navigationMenuTriggerStyle()} tracking-wider uppercase ${
                  pathname === "/contact" ? "font-bold" : ""
                }`}
              >
                <Link to="/contact">Contact</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        {/* FUNCTIONS */}
        <div className="flex items-center gap-1">
          <Link
            to="/favorites"
            onClick={closeMobileMenu}
            aria-label={
              favoriteIds.length > 0
                ? `Favorites (${favoriteIds.length})`
                : "Favorites"
            }
            className={`relative flex size-10 items-center justify-center rounded-full transition ${
              pathname === "/favorites"
                ? "bg-black/10 text-white"
                : "text-black"
            }`}
          >
            <Heart
              className={`size-6 ${
                pathname === "/favorites" || favoriteIds.length > 0
                  ? "fill-red-700 text-red-700"
                  : ""
              }`}
            />
            {favoriteIds.length > 0 && (
              <span className="absolute top-1 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] leading-none font-semibold text-white">
                {favoriteIds.length > 99 ? "99+" : favoriteIds.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            aria-label="Cart"
            className="flex size-10 cursor-pointer items-center justify-center rounded-full text-black"
          >
            <ShoppingBag className="size-6" />
          </button>

          <MobileMenuButton
            isOpen={isMobileMenuOpen}
            onToggle={() => setIsMobileMenuOpen((current) => !current)}
          />
        </div>
      </Container>

      {isMobileMenuOpen && <MobileNav onNavigate={closeMobileMenu} />}
    </nav>
  );
};

export default Navbar;
