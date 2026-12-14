"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  RiAccountCircleLine,
  RiArrowDownSLine,
  RiMenuLine,
  RiCloseLine,
  RiSearch2Line,
} from "react-icons/ri";
import { FiShoppingCart } from "react-icons/fi";
import { getCategories } from "@/services/category.service";
import type { Category } from "@/types/catalog";
import { useCart } from "@/context/CartContext";
import SideDrawer from "@/components/ui/SideDrawer";
import ModalX from "../ui/ModalX";

export default function Navbar() {
  const [search, setSearch] = useState("");
  const [shopOpen, setShopOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [loginOpen, setLoginOpen] = useState(false);
  const { cartCount, openCart } = useCart();

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const query = search.trim();

    if (query) {
      window.location.href = `/products?search=${encodeURIComponent(query)}`;
    }
  };

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setShopOpen(false);
  };
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch (error) {
        console.error(" fail to load categories", error);
      } finally {
        setCategoriesLoading(false);
      }
    }
    fetchCategories();
  }, []);

  return (
    <header className="relative z-50 border-b border-gray-100 bg-white">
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
            <div
              className="relative"
              onMouseEnter={() => setShopOpen(true)}
              onMouseLeave={() => setShopOpen(false)}
            >
              <button
                type="button"
                onClick={() => setShopOpen(!shopOpen)}
                className="flex items-center gap-1 py-2"
                aria-expanded={shopOpen}
              >
                Shop
                <RiArrowDownSLine
                  className={`text-lg transition-transform ${
                    shopOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {shopOpen && (
                <div className="absolute left-0 top-full z-50 min-w-52 rounded-xl border border-gray-100 bg-white p-2 shadow-lg">
                  <Link
                    href="/category/all"
                    onClick={() => setShopOpen(false)}
                    className="block rounded-lg px-4 py-3 font-medium hover:bg-gray-100"
                  >
                    All Products
                  </Link>

                  {categories.map((category) => (
                    <div key={category.id}>
                      <Link
                        href={`/category/${category.slug}`}
                        onClick={() => setShopOpen(false)}
                        className="block rounded-lg px-4 py-3 font-medium hover:bg-gray-100"
                      >
                        {category.name}
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>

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

            <button
              type="button"
              aria-label="Account"
              onClick={() => setLoginOpen(true)}
            >
              <RiAccountCircleLine className="h-7 w-7" />
            </button>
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
            <div className="border-b border-gray-100">
              <button
                type="button"
                onClick={() => setShopOpen(!shopOpen)}
                className="flex w-full items-center justify-between py-4 text-base font-medium"
                aria-expanded={shopOpen}
              >
                Shop
                <RiArrowDownSLine
                  className={`text-xl transition-transform ${
                    shopOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {shopOpen && (
                <div className="space-y-1 pb-4 pl-4">
                  {categoriesLoading ? (
                    <p className="py-3 text-sm text-gray-400">
                      Loading categories...
                    </p>
                  ) : categories.length > 0 ? (
                    categories.map((category) => (
                      <div key={category.id}>
                        <Link
                          href={`/category/${category.slug}`}
                          onClick={closeMobileMenu}
                          className="block py-3 text-sm font-medium text-black"
                        >
                          {category.name}
                        </Link>
                      </div>
                    ))
                  ) : (
                    <p className="py-3 text-sm text-gray-400">
                      No categories found.
                    </p>
                  )}
                </div>
              )}
            </div>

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
                setLoginOpen(true);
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
      <ModalX
        open={loginOpen}
        onOpenChange={setLoginOpen}
        title="Welcome Back"
        description="Login to your SSTORE account."
        className="max-w-6xl p-5"
      >
        <div className="grid gap-6 md:grid-cols-1">
          {/* Login Form */}
          <div className="space-y-5">
            <div>
              <label className="mb-1 block text-sm font-medium">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-black"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-black"
              />
            </div>

            <button className="w-full rounded-full bg-black py-3 text-sm font-medium text-white hover:bg-gray-800">
              Login
            </button>

            <p className="text-center text-sm text-gray-500">
              Don't have an account?{" "}
              <a href="/register" className="font-medium text-black underline">
                Register
              </a>
            </p>
          </div>
        </div>
      </ModalX>
    </header>
  );
}
