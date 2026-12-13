"use client";

import type { Product } from "@/types/catalog";
import Tabs, { type TabItem } from "@/components/ui/Tabs";
import ButtonX from "@/components/ui/ButtonX";
import { useFilterDrawer } from "@/hooks/useFilterDrawer";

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
  products,
  selectedCategories,
  maxPrice,
  selectedColors,
  selectedSizes,
  saleOnly,
  onApply,
  onClose,
}: FilterDrawerProps) {
  const filter = useFilterDrawer({
    products,
    selectedCategories,
    maxPrice,
    selectedColors,
    selectedSizes,
    saleOnly,
  });

  function applyFilters() {
    onApply({
      selectedCategories: filter.draftCategories,
      maxPrice: filter.draftMaxPrice,
      selectedColors: filter.draftColors,
      selectedSizes: filter.draftSizes,
      saleOnly: filter.draftSaleOnly,
    });

    onClose();
  }

  const tabs: TabItem[] = [
    {
      label: "Category",
      content: (
        <div className="p-5">
          <h3 className="mb-4 font-semibold">Select categories</h3>

          {filter.loadingCategories ? (
            <p className="text-sm text-gray-500">Loading categories...</p>
          ) : (
            <div className="space-y-3">
              {filter.categories.map((category) => {
                const isExpanded = filter.expandedCategories.includes(
                  category.id,
                );

                return (
                  <div
                    key={category.id}
                    className="border-b border-gray-200 pb-3"
                  >
                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => filter.toggleCategory(category.id)}
                        className="flex flex-1 items-center justify-between py-2 text-left text-sm font-semibold"
                      >
                        {category.name}
                        <span className="mr-3 text-gray-400">
                          {isExpanded ? "−" : "+"}
                        </span>
                      </button>

                      <input
                        type="checkbox"
                        checked={filter.draftCategories.includes(category.slug)}
                        onChange={() =>
                          filter.toggleValue(
                            category.slug,
                            filter.draftCategories,
                            filter.setDraftCategories,
                          )
                        }
                        className="h-4 w-4 accent-black"
                      />
                    </div>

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
                              checked={filter.draftCategories.includes(
                                child.slug,
                              )}
                              onChange={() =>
                                filter.toggleValue(
                                  child.slug,
                                  filter.draftCategories,
                                  filter.setDraftCategories,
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
            <span className="font-semibold">${filter.draftMaxPrice}</span>
          </div>

          <input
            type="range"
            min={10}
            max={150}
            step={5}
            value={filter.draftMaxPrice}
            onChange={(event) =>
              filter.setDraftMaxPrice(Number(event.target.value))
            }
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
            {filter.availableColors.map((color) => {
              const selected = filter.draftColors.includes(color.name);

              return (
                <button
                  key={color.id}
                  type="button"
                  onClick={() =>
                    filter.toggleValue(
                      color.name,
                      filter.draftColors,
                      filter.setDraftColors,
                    )
                  }
                  aria-pressed={selected}
                  className={`flex items-center gap-2 rounded-full border px-3 py-2 text-sm ${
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
        </div>
      ),
    },
    {
      label: "Size",
      content: (
        <div className="p-5">
          <h3 className="mb-4 font-semibold">Select sizes</h3>

          <div className="flex flex-wrap gap-2">
            {filter.availableSizes.map((size) => {
              const selected = filter.draftSizes.includes(size.name);

              return (
                <button
                  key={size.id}
                  type="button"
                  onClick={() =>
                    filter.toggleValue(
                      size.name,
                      filter.draftSizes,
                      filter.setDraftSizes,
                    )
                  }
                  aria-pressed={selected}
                  className={`min-w-12 rounded-lg border px-3 py-2 text-sm ${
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
        </div>
      ),
    },
  ];

  return (
    <div className="flex min-h-full flex-col">
      <Tabs
        tabs={tabs}
        activeTab={filter.activeTab}
        onTabChange={filter.setActiveTab}
        className="min-h-0 flex-1"
      />

      <div className="border-t border-gray-200 px-5 py-5">
        <label className="flex cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={filter.draftSaleOnly}
            onChange={(event) => filter.setDraftSaleOnly(event.target.checked)}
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
          onClick={filter.resetDraftFilters}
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
