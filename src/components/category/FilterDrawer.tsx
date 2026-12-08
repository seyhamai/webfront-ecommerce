"use client";

import { useEffect, useState } from "react";
import { getCategories } from "@/services/category.service";
import type { Category, Product } from "@/types/catalog";
import Tabs, { type TabItem } from "@/components/ui/Tabs";
import ButtonX from "@/components/ui/ButtonX";

interface FilterDrawerProps {
  products: Product[];
  selectedCategories: string[];
  maxPrice: number;
  selectedColors: string[];
  selectedSizes: string[];
  saleOnly: boolean;
  onApply: (filters: {
    selectedCategories: string[];
    maxPrice: number;
    selectedColors: string[];
    selectedSizes: string[];
    saleOnly: boolean;
  }) => void;
  onClose: () => void;
}

export default function FilterDrawer({
  products = [],
  selectedCategories,
  maxPrice,
  selectedColors,
  selectedSizes,
  saleOnly,
  onApply,
  onClose,
}: FilterDrawerProps) {
  const [activeTab, setActiveTab] = useState("Category");

  // Category data from API
  const [categories, setCategories] = useState<Category[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(true);

  // Temporary filter values
  const [draftCategories, setDraftCategories] =
    useState<string[]>(selectedCategories);
  const [draftMaxPrice, setDraftMaxPrice] = useState(maxPrice);
  const [draftColors, setDraftColors] = useState<string[]>(selectedColors);
  const [draftSizes, setDraftSizes] = useState<string[]>(selectedSizes);
  const [draftSaleOnly, setDraftSaleOnly] = useState(saleOnly);
  const [expandedCategories, setExpandedCategories] = useState<number[]>([]);
  // Fetch categories directly from the service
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

  // Refresh temporary values when applied filters change
  useEffect(() => {
    setDraftCategories(selectedCategories);
    setDraftMaxPrice(maxPrice);
    setDraftColors(selectedColors);
    setDraftSizes(selectedSizes);
    setDraftSaleOnly(saleOnly);
  }, [selectedCategories, maxPrice, selectedColors, selectedSizes, saleOnly]);

  // Only show main categories
  const mainCategories = categories;
  const availableColors = Array.from(
    products.reduce((map, product) => {
      (product.variants ?? []).forEach((variant) => {
        if (variant.color) {
          map.set(variant.color.id, variant.color);
        }
      });

      return map;
    }, new Map<number, NonNullable<Product["variants"]>[number]["color"]>()),
  )
    .map(([, color]) => color)
    .filter((color): color is NonNullable<typeof color> => color !== null);

  const availableSizes = Array.from(
    products.reduce((map, product) => {
      (product.variants ?? []).forEach((variant) => {
        if (variant.size) {
          map.set(variant.size.id, variant.size);
        }
      });

      return map;
    }, new Map<number, NonNullable<Product["variants"]>[number]["size"]>()),
  )
    .map(([, size]) => size)
    .filter((size): size is NonNullable<typeof size> => size !== null);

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

  function resetDraftFilters() {
    setDraftCategories([]);
    setDraftMaxPrice(150);
    setDraftColors([]);
    setDraftSizes([]);
    setDraftSaleOnly(false);
  }

  function applyFilters() {
    onApply({
      selectedCategories: draftCategories,
      maxPrice: draftMaxPrice,
      selectedColors: draftColors,
      selectedSizes: draftSizes,
      saleOnly: draftSaleOnly,
    });

    onClose();
  }
  function toggleCategory(categoryId: number) {
    setExpandedCategories((previous) =>
      previous.includes(categoryId)
        ? previous.filter((id) => id !== categoryId)
        : [...previous, categoryId],
    );
  }

  const tabs: TabItem[] = [
    {
      label: "Category",
      content: (
        <div className="p-5">
          <h3 className="mb-4 font-semibold">Select categories</h3>

          {loadingCategories ? (
            <p className="text-sm text-gray-500">Loading categories...</p>
          ) : (
            <div className="space-y-3">
              {mainCategories.map((category) => {
                const isExpanded = expandedCategories.includes(category.id);

                return (
                  <div
                    key={category.id}
                    className="border-b border-gray-200 pb-3"
                  >
                    {/* Main category row */}
                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => toggleCategory(category.id)}
                        className="flex flex-1 items-center justify-between py-2 text-left text-sm font-semibold"
                      >
                        {category.name}

                        <span className="mr-3 text-gray-400">
                          {isExpanded ? "−" : "+"}
                        </span>
                      </button>

                      <input
                        type="checkbox"
                        checked={draftCategories.includes(category.slug)}
                        onChange={() =>
                          toggleValue(
                            category.slug,
                            draftCategories,
                            setDraftCategories,
                          )
                        }
                        className="h-4 w-4 accent-black"
                      />
                    </div>

                    {/* Child categories */}
                    {isExpanded && category.children?.length > 0 && (
                      <div className="ml-4 mt-2 space-y-3 border-l border-gray-200 pl-4">
                        {category.children.map((child) => (
                          <label
                            key={child.id}
                            className="flex cursor-pointer items-center justify-between text-sm"
                          >
                            <span>{child.name}</span>

                            <input
                              type="checkbox"
                              checked={draftCategories.includes(child.slug)}
                              onChange={() =>
                                toggleValue(
                                  child.slug,
                                  draftCategories,
                                  setDraftCategories,
                                )
                              }
                              className="h-4 w-4 accent-black"
                            />
                          </label>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ),
    },
    {
      label: "Price",
      content: (
        <div className="p-5">
          <h3 className="mb-4 font-semibold">Price range</h3>

          <div className="mb-3 flex justify-between text-sm">
            <span className="text-gray-500">Maximum price</span>
            <span className="font-semibold">${draftMaxPrice}</span>
          </div>

          <input
            type="range"
            min={10}
            max={150}
            step={5}
            value={draftMaxPrice}
            onChange={(event) => setDraftMaxPrice(Number(event.target.value))}
            className="w-full accent-black"
          />

          <div className="mt-2 flex justify-between text-xs text-gray-400">
            <span>$10</span>
            <span>$150</span>
          </div>
        </div>
      ),
    },
    {
      label: "Color",
      content: (
        <div className="p-5">
          <h3 className="mb-4 font-semibold">Select colors</h3>

          <div className="flex flex-wrap gap-3">
            {availableColors.map((color) => {
              const selected = draftColors.includes(color.name);

              return (
                <button
                  key={color.id}
                  type="button"
                  onClick={() =>
                    toggleValue(color.name, draftColors, setDraftColors)
                  }
                  aria-pressed={selected}
                  className={`flex items-center gap-2 rounded-full border px-3 py-2 text-sm transition ${
                    selected
                      ? "border-black bg-gray-100"
                      : "border-gray-200 hover:border-black"
                  }`}
                >
                  <span
                    className="h-5 w-5 rounded-full border border-gray-300"
                    style={{
                      backgroundColor: color.hex_code || "transparent",
                    }}
                  />
                  {color.name}
                </button>
              );
            })}
          </div>

          {availableColors.length === 0 && (
            <p className="text-sm text-gray-500">No colors available.</p>
          )}
        </div>
      ),
    },
    {
      label: "Size",
      content: (
        <div className="p-5">
          <h3 className="mb-4 font-semibold">Select sizes</h3>

          <div className="flex flex-wrap gap-2">
            {availableSizes.map((size) => {
              const selected = draftSizes.includes(size.name);

              return (
                <button
                  key={size.id}
                  type="button"
                  onClick={() =>
                    toggleValue(size.name, draftSizes, setDraftSizes)
                  }
                  aria-pressed={selected}
                  className={`min-w-12 rounded-lg border px-3 py-2 text-sm transition ${
                    selected
                      ? "border-black bg-black text-white"
                      : "border-gray-300 hover:border-black"
                  }`}
                >
                  {size.name}
                </button>
              );
            })}
          </div>

          {availableSizes.length === 0 && (
            <p className="text-sm text-gray-500">No sizes available.</p>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="flex min-h-full flex-col">
      <Tabs
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        className="min-h-0 flex-1"
      />

      <div className="border-t border-gray-200 px-5 py-5">
        <label className="flex cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={draftSaleOnly}
            onChange={(event) => setDraftSaleOnly(event.target.checked)}
            className="h-4 w-4 accent-black"
          />
          On sale only
        </label>
      </div>

      <div className="sticky bottom-0 flex shrink-0 gap-3 border-t border-gray-200 bg-white p-5">
        <ButtonX
          variant="outline"
          size="md"
          fullWidth
          onClick={resetDraftFilters}
        >
          Reset
        </ButtonX>

        <ButtonX variant="primary" size="md" fullWidth onClick={applyFilters}>
          Apply Filters
        </ButtonX>
      </div>
    </div>
  );
}
