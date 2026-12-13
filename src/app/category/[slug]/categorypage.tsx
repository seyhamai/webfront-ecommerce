"use client";
import type { Product, Category } from "@/types/catalog";

import { useProductFilters } from "@/hooks/useProductFilters";

import CategoryHeader from "@/components/category/CategoryHeader";
import SortDropdown from "@/components/category/SortDropdown";
import Pagination from "@/components/category/Pagination";
import ProductCard from "@/components/products/ProductCard";
import ButtonX from "@/components/ui/ButtonX";
import SideDrawer from "@/components/ui/SideDrawer";
import FilterDrawer from "@/components/category/FilterDrawer";

import { RiEqualizerLine } from "react-icons/ri";
import { useSideDrawer } from "@/hooks/useSideDrawer";

type CategorySlug = "men" | "women" | "kids" | "accessories";

interface Props {
  category: string;
  slug?: CategorySlug;
  categories?: Category[];
  initialProducts: Product[];
}

export default function CategoryContent({
  category,
  slug,
  categories = [],
  initialProducts,
}: Props) {
  const { open: isFilterOpen, openDrawer, closeDrawer } = useSideDrawer();

  const {
    maxPrice,
    selectedColors,
    selectedSizes,
    saleOnly,
    selectedCategories,
    sort,
    setSort,
    currentPage,
    setCurrentPage,
    products,
    paginatedProducts,
    totalPages,
    resetFilters,
    setMaxPrice,
    setSelectedColors,
    setSelectedSizes,
    setSaleOnly,
    setSelectedCategories,
  } = useProductFilters({
    initialProducts,
    categories,
    slug,
    productsPerPage: 12,
  });

  return (
    <main className="mx-auto max-w-[1440px] p-5 md:px-10 lg:px-20">
      <CategoryHeader category={category} />

      <div className="grid grid-cols-1 gap-8">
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

          {products.length > 0 ? (
            <>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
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
      </div>
    </main>
  );
}
