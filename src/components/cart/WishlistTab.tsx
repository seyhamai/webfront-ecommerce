"use client";

import { useState } from "react";
import Image from "next/image";
import { FiHeart } from "react-icons/fi";

import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import type { ProductVariant } from "@/types/catalog";
import Empty from "../ui/Empty";
import ItemCard from "./ItemCard";

export default function WishlistTab() {
  const { addToCart } = useCart();

  const { wishlistItems, removeFromWishlist } = useWishlist();

  const [wishlistColors, setWishlistColors] = useState<Record<number, string>>(
    {},
  );

  const [wishlistSizes, setWishlistSizes] = useState<Record<number, string>>(
    {},
  );

  const getColors = (variants: ProductVariant[] = []) => [
    ...new Set(
      variants
        .filter((variant) => variant.color)
        .map((variant) => variant.color!.name),
    ),
  ];

  const getSizes = (variants: ProductVariant[] = [], color: string) => [
    ...new Set(
      variants
        .filter(
          (variant) =>
            variant.color?.name === color &&
            variant.size &&
            variant.stock_quantity > 0,
        )
        .map((variant) => variant.size!.name),
    ),
  ];

  return (
    <>
      {wishlistItems.length === 0 ? (
        <Empty
          message="Your wishlist is empty"
          description="Save your favorite products to find them here."
        />
      ) : (
        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-5 py-6 sm:px-8">
          {wishlistItems.map((item) => {
            const variants = item.variants ?? [];
            const colors = getColors(variants);

            const selectedColor = wishlistColors[item.id] ?? colors[0] ?? "";

            const availableSizes = getSizes(variants, selectedColor);

            const selectedSize =
              wishlistSizes[item.id] ?? availableSizes[0] ?? "";

            const selectedVariant = variants.find(
              (variant) =>
                variant.color?.name === selectedColor &&
                variant.size?.name === selectedSize,
            );

            return (
              <ItemCard
                image={item.image}
                name={item.name}
                price={selectedVariant ? selectedVariant.price : item.price} // Use variant price if available
                colors={colors}
                sizes={availableSizes}
                color={selectedColor}
                size={selectedSize}
                stock={selectedVariant?.stock_quantity} // Pass selected variant stock
                onColorChange={(newColor) => {
                  const newSizes = getSizes(variants, newColor);

                  setWishlistColors((prev) => ({
                    ...prev,
                    [item.id]: newColor,
                  }));

                  setWishlistSizes((prev) => ({
                    ...prev,
                    [item.id]: newSizes[0] ?? "",
                  }));
                }}
                onSizeChange={(newSize) => {
                  setWishlistSizes((prev) => ({
                    ...prev,
                    [item.id]: newSize,
                  }));
                }}
                headerAction={
                  <button
                    type="button"
                    onClick={() => removeFromWishlist(item.id)}
                    aria-label="Remove from wishlist"
                    className="shrink-0 text-red-500 hover:text-red-700 transition-colors"
                  >
                    <FiHeart size={18} fill="currentColor" />
                  </button>
                }
                footerAction={
                  <button
                    type="button"
                    disabled={
                      !selectedVariant || selectedVariant.stock_quantity <= 0
                    }
                    onClick={() => {
                      if (!selectedVariant) return;

                      addToCart({
                        id: String(item.id),
                        name: item.name,
                        price: selectedVariant.price,
                        oldPrice: item.originalPrice,
                        image: item.image,
                        color: selectedColor,
                        size: selectedSize,
                        quantity: 1,
                        stock: selectedVariant.stock_quantity,
                        variants,
                      });
                    }}
                    className="w-full rounded-md bg-black py-2.5 text-xs font-semibold text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-300 transition-colors"
                  >
                    {!selectedVariant
                      ? "Select a variant"
                      : selectedVariant.stock_quantity <= 0
                        ? "Out of Stock"
                        : "Add to Cart"}
                  </button>
                }
              />
            );
          })}
        </div>
      )}
    </>
  );
}
