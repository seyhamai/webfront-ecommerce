"use client";

import { useEffect, useState } from "react";
import type { Product } from "@/types/catalog";

import { getNewArrivals } from "@/services/newArrivals.service";
import { useProductFilters } from "@/hooks/useProductFilters";

import CategoryHeader from "@/components/category/CategoryHeader";
import SortDropdown from "@/components/category/SortDropdown";
import Pagination from "@/components/category/Pagination";
import ProductCard from "@/components/products/ProductCard";
import ButtonX from "@/components/ui/ButtonX";
import SideDrawer from "@/components/ui/SideDrawer";
import FilterDrawer from "@/components/category/FilterDrawer";
import { useSideDrawer } from "@/hooks/useSideDrawer";

import { RiEqualizerLine } from "react-icons/ri";

export default function NewArrivalsPage() {
  // State used only by this page
  const [initialProducts, setInitialProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { open: isFilterOpen, openDrawer, closeDrawer } = useSideDrawer();

  // Shared filtering, sorting, and pagination state
  const {
    maxPrice,
    setMaxPrice,
    selectedColors,
    setSelectedColors,
    selectedSizes,
    setSelectedSizes,
    saleOnly,
    setSaleOnly,
    selectedCategories,
    setSelectedCategories,
    sort,
    setSort,
    currentPage,
    setCurrentPage,
    products,
    paginatedProducts,
    totalPages,
    resetFilters,
  } = useProductFilters({
    initialProducts,
    productsPerPage: 12,
  });

  // Load products
  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await getNewArrivals();
        setInitialProducts(data);
      } catch (error) {
        console.error("Failed to load new arrivals:", error);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  return (
    <main className="mx-auto min-h-screen max-w-[1440px] p-5 md:px-10 lg:px-20">
      <CategoryHeader category="New Arrivals" showShop={false} />

      <section>
        <div className="mb-2 flex w-full items-center justify-between gap-3">
          <p className="text-sm text-gray-500">
            Showing {paginatedProducts.length} of {products.length} products
          </p>

          <div className="flex gap-1.5">
            <ButtonX variant="outline" size="md" onClick={openDrawer}>
              <RiEqualizerLine size={18} />
              Filter
            </ButtonX>

            <SortDropdown value={sort} onChange={setSort} />
          </div>
        </div>

        {loading ? (
          <div className="py-16 text-center text-gray-500">
            Loading new arrivals...
          </div>
        ) : products.length > 0 ? (
          <>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
              {paginatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="mt-8">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </div>
            )}
          </>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-300 py-16 text-center">
            <h2 className="font-semibold">No products found</h2>

            <p className="mt-2 text-sm text-gray-500">
              Try adjusting your filters.
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-full bg-black px-5 py-2 text-sm text-white"
            >
              Reset filters
            </button>
          </div>
        )}
      </section>

      <SideDrawer
        open={isFilterOpen}
        onClose={closeDrawer}
        title="Filters"
        side="right"
        width="w-[90%] max-w-[430px]"
      >
        <FilterDrawer
          products={initialProducts}
          selectedCategories={selectedCategories}
          maxPrice={maxPrice}
          selectedColors={selectedColors}
          selectedSizes={selectedSizes}
          saleOnly={saleOnly}
          onClose={closeDrawer}
          onApply={(filters) => {
            setSelectedCategories(filters.selectedCategories);
            setMaxPrice(filters.maxPrice);
            setSelectedColors(filters.selectedColors);
            setSelectedSizes(filters.selectedSizes);
            setSaleOnly(filters.saleOnly);
            setCurrentPage(1);
          }}
        />
      </SideDrawer>
    </main>
  );
}
