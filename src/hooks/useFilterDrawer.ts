"use client";

import { useEffect, useMemo, useState } from "react";
import { getCategories } from "@/services/category.service";
import type { Category, Product } from "@/types/catalog";

interface Props {
  products: Product[];
  selectedCategories: string[];
  maxPrice: number;
  selectedColors: string[];
  selectedSizes: string[];
  saleOnly: boolean;
}

export function useFilterDrawer({
  products,
  selectedCategories,
  maxPrice,
  selectedColors,
  selectedSizes,
  saleOnly,
}: Props) {
  const [activeTab, setActiveTab] = useState("Category");

  const [categories, setCategories] = useState<Category[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(true);

  // Temporary filter states
  const [draftCategories, setDraftCategories] =
    useState<string[]>(selectedCategories);
  const [draftMaxPrice, setDraftMaxPrice] = useState(maxPrice);
  const [draftColors, setDraftColors] = useState<string[]>(selectedColors);
  const [draftSizes, setDraftSizes] = useState<string[]>(selectedSizes);
  const [draftSaleOnly, setDraftSaleOnly] = useState(saleOnly);

  const [expandedCategories, setExpandedCategories] = useState<number[]>([]);

  // Fetch categories
  useEffect(() => {
    async function loadCategories() {
      try {
        setLoadingCategories(true);

        const data = await getCategories();

        setCategories(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Category API error:", error);
      } finally {
        setLoadingCategories(false);
      }
    }

    loadCategories();
  }, []);

  // Sync draft filters with applied filters
  useEffect(() => {
    setDraftCategories(selectedCategories);
    setDraftMaxPrice(maxPrice);
    setDraftColors(selectedColors);
    setDraftSizes(selectedSizes);
    setDraftSaleOnly(saleOnly);
  }, [selectedCategories, maxPrice, selectedColors, selectedSizes, saleOnly]);

  // Available colors
  const availableColors = useMemo(() => {
    const map = new Map<
      number,
      NonNullable<Product["variants"]>[number]["color"]
    >();

    products.forEach((product) => {
      (product.variants ?? []).forEach((variant) => {
        if (variant.color) {
          map.set(variant.color.id, variant.color);
        }
      });
    });

    return Array.from(map.values()).filter(
      (color): color is NonNullable<typeof color> => color !== null,
    );
  }, [products]);

  // Available sizes
  const availableSizes = useMemo(() => {
    const map = new Map<
      number,
      NonNullable<Product["variants"]>[number]["size"]
    >();

    products.forEach((product) => {
      (product.variants ?? []).forEach((variant) => {
        if (variant.size) {
          map.set(variant.size.id, variant.size);
        }
      });
    });

    return Array.from(map.values()).filter(
      (size): size is NonNullable<typeof size> => size !== null,
    );
  }, [products]);

  // Toggle selected values
  function toggleValue(
    value: string,
    selected: string[],
    setSelected: (values: string[]) => void,
  ) {
    setSelected(
      selected.includes(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value],
    );
  }

  function toggleCategory(categoryId: number) {
    setExpandedCategories((previous) =>
      previous.includes(categoryId)
        ? previous.filter((id) => id !== categoryId)
        : [...previous, categoryId],
    );
  }

  function resetDraftFilters() {
    setDraftCategories([]);
    setDraftMaxPrice(150);
    setDraftColors([]);
    setDraftSizes([]);
    setDraftSaleOnly(false);
  }

  return {
    activeTab,
    setActiveTab,

    categories,
    loadingCategories,

    draftCategories,
    setDraftCategories,

    draftMaxPrice,
    setDraftMaxPrice,

    draftColors,
    setDraftColors,

    draftSizes,
    setDraftSizes,

    draftSaleOnly,
    setDraftSaleOnly,

    expandedCategories,

    availableColors,
    availableSizes,

    toggleValue,
    toggleCategory,
    resetDraftFilters,
  };
}
