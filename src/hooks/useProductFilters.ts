
  import { useEffect, useMemo, useState } from "react";
  import type { Product, Category } from "@/types/catalog";

  interface UseProductFiltersProps {
    initialProducts: Product[];
    categories?: Category[];
    slug?: string;
    productsPerPage?: number;
  }

  function findCategory(
    categories: Category[],
    slug: string,
  ): Category | undefined {
    for (const category of categories) {
      if (category.slug === slug) return category;

      const found = findCategory(category.children ?? [], slug);
      if (found) return found;
    }

    return undefined;
  }

  function getCategoryIds(category: Category): number[] {
    return [
      category.id,
      ...(category.children ?? []).flatMap(getCategoryIds),
    ];
  }

  export function useProductFilters({
    initialProducts,
    categories = [],
    slug,
    productsPerPage = 12,
  }: UseProductFiltersProps) {
    const [maxPrice, setMaxPrice] = useState(100);
    const [selectedColors, setSelectedColors] = useState<string[]>([]);
    const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
    const [saleOnly, setSaleOnly] = useState(false);
    const [selectedCategories, setSelectedCategories] = useState<string[]>(
      slug ? [slug] : [],
    );
    const [sort, setSort] = useState("recommended");
    const [currentPage, setCurrentPage] = useState(1);

    // Update selected category when the page category changes.
    useEffect(() => {
      setSelectedCategories(slug ? [slug] : []);
    }, [slug]);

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
          product.originalPrice != null &&
          product.originalPrice > product.price;

        const matchesCategory =
          selectedCategories.length === 0 ||
          selectedCategories.some((selectedSlug) => {
            const selectedCategory = findCategory(categories, selectedSlug);

            if (selectedCategory) {
              return getCategoryIds(selectedCategory).includes(
                product.category?.id ?? -1,
              );
            }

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

    // Reset pagination when filters change.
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

    return {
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
    };
  }
