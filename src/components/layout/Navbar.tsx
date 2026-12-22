"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  RiAccountCircleLine,
  RiMenuLine,
  RiCloseLine,
  RiSearch2Line,
} from "react-icons/ri";
import { FiShoppingCart } from "react-icons/fi";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import LoginFormModal from "@/components/auth/LoginFormModal";
import SideDrawer from "@/components/ui/SideDrawer";

export default function Navbar() {
  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const { cartCount, openCart } = useCart();
  const { isAuthenticated, logout, openLoginModal } = useAuth();

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const query = search.trim();

    if (query) {
      window.location.href = `/products?search=${encodeURIComponent(query)}`;
    }
  };

  const closeMobileMenu = () => {
    setMobileOpen(false);
  };
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <header className="sticky top-0 z-70 border-b border-gray-100 bg-white">
      <nav className="mx-auto grid max-w-[1440px] grid-cols-[auto_1fr_auto] items-center gap-3 px-4 py-4 sm:px-8 lg:grid-cols-[2fr_1fr] lg:gap-3 lg:px-20">
        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(!mobileOpen);
            setMobileSearchOpen(false);
          }}
          className="shrink-0 text-2xl text-black lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <RiCloseLine /> : <RiMenuLine />}
        </button>

        <div className="flex min-w-0 items-center gap-9  lg:col-span-1 lg:flex lg:justify-evenly">
          {/* Logo */}
          <Link
            href="/"
            className="shrink-0 text-xl font-black tracking-tight text-black sm:text-2xl lg:text-3xl"
          >
            SSTORE.CO
          </Link>

          {/* Desktop menu */}
          <div className="hidden shrink-0 items-center gap-5 text-sm text-black lg:flex">
            <Link href="/category" className="py-2 hover:text-gray-500">
              Shop
            </Link>

            <Link href="/on-sale" className="py-2 hover:text-gray-500">
              On Sale
            </Link>

            <Link href="/new-arrivals" className="py-2 hover:text-gray-500">
              New Arrivals
            </Link>
          </div>
        </div>
        {/* Desktop search */}
        <div className="flex lg:gap-2 lg:justify-evenly">
          <form
            onSubmit={handleSearch}
            className="hidden shadow-sm min-w-0 items-center rounded-xl bg-white px-2 py-3 lg:flex"
          >
            <RiSearch2Line className="mr-3 shrink-0 text-xl text-gray-600" />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products..."
              aria-label="Search products"
              className="w-full min-w-0 bg-transparent text-sm text-black outline-none placeholder:text-gray-500"
            />
          </form>

          {/* Right side actions */}
          <div className="ml-auto flex shrink-0 items-center justify-end gap-3 text-xl text-black sm:gap-4 lg:ml-0">
            {/* Mobile search icon */}
            <button
              type="button"
              onClick={() => {
                setMobileSearchOpen(!mobileSearchOpen);
                setMobileOpen(false);
              }}
              className="text-xl lg:hidden"
              aria-label="Search products"
              aria-expanded={mobileSearchOpen}
            >
              {mobileSearchOpen ? <RiCloseLine /> : <RiSearch2Line />}
            </button>

            {/* Cart */}
            <button
              type="button"
              onClick={openCart}
              aria-label="Open cart"
              className="relative"
            >
              <FiShoppingCart className="text-2xl" />

              {isMounted && cartCount > 0 && (
                <span className="absolute -right-2 -top-2 rounded-full bg-black px-1.5 text-xs text-white">
                  {cartCount}
                </span>
              )}
            </button>

            {isAuthenticated ? (
              <details className="relative">
                <summary
                  aria-label="Account menu"
                  className="cursor-pointer list-none [&::-webkit-details-marker]:hidden"
                >
                  <RiAccountCircleLine className="h-7 w-7" />
                </summary>

                <div className="absolute -right-25 top-10 z-50 w-50 rounded-lg border border-gray-100 bg-white py-2 shadow-lg ">
                  <Link
                    href="/account"
                    className="block px-4 py-2 text-sm hover:bg-gray-50"
                  >
                    My Account
                  </Link>
                  <Link
                    href="/shop"
                    className="block px-4 py-2 text-sm hover:bg-gray-50"
                  >
                    My Shop
                  </Link>
                  <Link
                    href="/settings"
                    className="block px-4 py-2 text-sm hover:bg-gray-50"
                  >
                    Setting
                  </Link>
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        await logout();
                      } catch (error) {
                        console.error("Logout failed:", error);
                      }
                    }}
                    className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                  >
                    Logout
                  </button>
                </div>
              </details>
            ) : (
              <button
                type="button"
                aria-label="Account"
                onClick={openLoginModal}
              >
                <RiAccountCircleLine className="h-7 w-7" />
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile search input */}
      {mobileSearchOpen && (
        <div className="border-t border-gray-100 bg-white px-4 py-3 lg:hidden">
          <form
            onSubmit={handleSearch}
            className="flex items-center rounded-full bg-[#f0f0f0] px-4 py-3"
          >
            <RiSearch2Line className="mr-3 shrink-0 text-xl text-gray-600" />

            <input
              type="search"
              autoFocus
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products..."
              aria-label="Search products"
              className="w-full min-w-0 bg-transparent text-sm text-black outline-none placeholder:text-gray-400"
            />
          </form>
        </div>
      )}

      {/* Mobile menu backdrop */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={closeMobileMenu}
          className="fixed inset-0 top-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <SideDrawer
        open={mobileOpen}
        onClose={closeMobileMenu}
        side="left"
        title="SSTORE.CO"
      >
        <div className="flex h-full flex-col justify-between px-5 py-6">
          {/* Navigation */}
          <div className="space-y-2">
            <Link
              href="/category"
              onClick={closeMobileMenu}
              className="block border-b border-gray-100 py-4 text-base font-medium"
            >
              Shop
            </Link>

            <Link
              href="/on-sale"
              onClick={closeMobileMenu}
              className="block border-b border-gray-100 py-4 text-base font-medium"
            >
              On Sale
            </Link>

            <Link
              href="/new-arrivals"
              onClick={closeMobileMenu}
              className="block border-b border-gray-100 py-4 text-base font-medium"
            >
              New Arrivals
            </Link>
          </div>

          {/* Bottom links */}
          <div className="border-t border-gray-100 pt-5">
            <button
              type="button"
              onClick={() => {
                closeMobileMenu();
                openLoginModal();
              }}
              className="flex w-full items-center gap-3 py-3 text-sm text-left"
            >
              <RiAccountCircleLine className="text-xl" />
              My Account
            </button>

            <Link
              href="/cart"
              onClick={closeMobileMenu}
              className="flex items-center gap-3 py-3 text-sm"
            >
              <FiShoppingCart className="text-xl" />
              My Cart ({cartCount})
            </Link>
          </div>
        </div>
      </SideDrawer>
      <LoginFormModal />
    </header>
  );
}
