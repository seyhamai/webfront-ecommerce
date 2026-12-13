"use client";

import CategoryHeader from "@/components/category/CategoryHeader";
import FilterDrawer from "@/components/category/FilterDrawer";
import Pagination from "@/components/category/Pagination";
import SortDropdown from "@/components/category/SortDropdown";
import ProductCard from "@/components/products/ProductCard";
import ButtonX from "@/components/ui/ButtonX";
import SideDrawer from "@/components/ui/SideDrawer";
import { useProductFilters } from "@/hooks/useProductFilters";
import { useSideDrawer } from "@/hooks/useSideDrawer";
import { getOnSale } from "@/services/onSale.service";
import { Product } from "@/types/catalog";
import { useEffect, useState } from "react";
import { RiEqualizerLine } from "react-icons/ri";

export default function OnSalePage() {
  const [initialProducts, setInitialProducts] = useState<Product[]>([]);
  const { open: isFilterOpen, openDrawer, closeDrawer } = useSideDrawer();
  const [loading, setLoading] = useState(true);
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
    productsPerPage: 15,
  });

  useEffect(() => {
    async function loadProductsOnSale() {
      try {
        const data = await getOnSale();
        setInitialProducts(data);
      } catch (error) {
        console.error(`Cannot load product On sale`, error);
      } finally {
        setLoading(false);
      }
    }
    loadProductsOnSale();
  }, []);
  return (
    <main className="mx-auto min-h-screen max-w-360  p-3 md:px-10 lg:px-15 ">
      <CategoryHeader category="On Sale" />
      <section>
        <div className="mb-2 flex w-full justify-between items-center gap-3">
          <p className="text-sm text-gray-500">
            Show{paginatedProducts.length} Of {products.length} Products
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
