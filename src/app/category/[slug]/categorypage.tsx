"use client";

import { useEffect, useMemo, useState } from "react";
import type { Product, Category } from "@/types/catalog";

import CategoryHeader from "@/components/category/CategoryHeader";
import SortDropdown from "@/components/category/SortDropdown";
import Pagination from "@/components/category/Pagination";
import ProductCard from "@/components/products/ProductCard";
import ButtonX from "@/components/ui/ButtonX";
import SideDrawer from "@/components/ui/SideDrawer";
import FilterDrawer from "@/components/category/FilterDrawer";
import { RiEqualizerLine } from "react-icons/ri";

type CategorySlug = "men" | "women" | "kids" | "accessories";

interface Props {
  category: string;
  slug?: CategorySlug;
  categories?: Category[];
  initialProducts: Product[];
}

// Find a category anywhere in the nested category tree.
function findCategory(
  categories: Category[],
  slug: string,
): Category | undefined {
  for (const category of categories) {
    if (category.slug === slug) {
      return category;
    }

    const found = findCategory(category.children ?? [], slug);

    if (found) {
      return found;
    }
  }

  return undefined;
}

// Get the selected category ID and all its child category IDs.
function getCategoryIds(category: Category): number[] {
  return [
    category.id,
    ...(category.children ?? []).flatMap((child) => getCategoryIds(child)),
  ];
}

export default function CategoryContent({
  category,
  slug,
  categories = [],
  initialProducts,
}: Props) {
  const [maxPrice, setMaxPrice] = useState(100);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [saleOnly, setSaleOnly] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    slug ? [slug] : [],
  );
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const productsPerPage = 12;
  const [sort, setSort] = useState("recommended");
  const [currentPage, setCurrentPage] = useState(1);

  const selectedCategoryIds = useMemo(() => {
    if (!slug) return [];

    const selectedCategory = findCategory(categories, slug);

    return selectedCategory ? getCategoryIds(selectedCategory) : [];
  }, [categories, slug]);

  // Filter and sort products.
  const products = useMemo(() => {
    const result = initialProducts.filter((product) => {
      const productColors = (product.variants ?? [])
        .map((variant) => variant.color?.name)
        .filter((color): color is string => Boolean(color));

      const productSizes = (product.variants ?? [])
        .map((variant) => variant.size?.name)
        .filter((size): size is string => Boolean(size));

      const isOnSale =
        product.originalPrice != null && product.originalPrice > product.price;

      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.some((selectedSlug) => {
          const selectedCategory = findCategory(categories, selectedSlug);

          // If category tree is available, include the selected category
          // and all its child categories.
          if (selectedCategory) {
            const categoryIds = getCategoryIds(selectedCategory);

            return categoryIds.includes(product.category?.id ?? -1);
          }

          // Fallback: match the product's own category slug.
          return product.category?.slug === selectedSlug;
        });

      return (
        matchesCategory &&
        product.price <= maxPrice &&
        (selectedColors.length === 0 ||
          selectedColors.some((color) => productColors.includes(color))) &&
        (selectedSizes.length === 0 ||
          selectedSizes.some((size) => productSizes.includes(size))) &&
        (!saleOnly || isOnSale)
      );
    });

    if (sort === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "price-high") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [
    initialProducts,
    categories,
    selectedCategories,
    maxPrice,
    selectedColors,
    selectedSizes,
    saleOnly,
    sort,
  ]);

  // Pagination.
  const totalPages = Math.ceil(products.length / productsPerPage);

  const paginatedProducts = products.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage,
  );

  // Reset to page 1 when filters change.
  useEffect(() => {
    setCurrentPage(1);
  }, [slug, maxPrice, selectedColors, selectedSizes, saleOnly, sort]);

  // Reset all filters.
  function resetFilters() {
    setSelectedCategories(slug ? [slug] : []);
    setMaxPrice(100);
    setSelectedColors([]);
    setSelectedSizes([]);
    setSaleOnly(false);
    setSort("recommended");
    setCurrentPage(1);
  }

  return (
    <main className="mx-auto max-w-[1440px] p-5 md:px-10 lg:px-20">
      <CategoryHeader category={category} />

      <div className="grid grid-cols-1 gap-8">
        <section>
          <div className="w-full  mb-2 flex items-center justify-between gap-3">
            <p className="text-sm text-gray-500">
              Showing {paginatedProducts.length} of {products.length} products
            </p>
            <div className="flex gap-1.5">
              <ButtonX
                variant="outline"
                size="md"
                onClick={() => setIsFilterOpen(true)}
              >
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
          onClose={() => setIsFilterOpen(false)}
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
            onClose={() => setIsFilterOpen(false)}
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
