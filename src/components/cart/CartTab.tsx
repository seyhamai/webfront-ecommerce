"use client";

import Link from "next/link";
import { FiTrash2, FiHeart } from "react-icons/fi";

import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import type { ProductVariant, Product } from "@/types/catalog";
import Empty from "../ui/Empty";
import ItemCard from "./ItemCard";

export default function CartTab() {
  const {
    cartItems,
    cartCount,
    subtotal,
    closeCart,
    updateQuantity,
    removeFromCart,
    changeCartVariant,
  } = useCart();

  const { toggleWishlist } = useWishlist();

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
      {cartItems.length === 0 ? (
        <Empty message="Your cart is empty." />
      ) : (
        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-5 py-6 sm:px-8">
          {cartItems.map((item) => {
            const variants = item.variants ?? [];
            const colors = getColors(variants);
            const sizes = getSizes(variants, item.color);

            const selectedVariant = variants.find(
              (variant) =>
                variant.color?.name === item.color &&
                variant.size?.name === item.size,
            );

            const stock = selectedVariant?.stock_quantity ?? item.stock ?? 0;

            return (
              <ItemCard
                key={`${item.id}-${item.color}-${item.size}`}
                image={item.image}
                name={item.name}
                price={item.price}
                color={item.color}
                size={item.size}
                colors={colors}
                sizes={sizes}
                quantity={item.quantity}
                stock={stock}
                onColorChange={(newColor) => {
                  const newSizes = getSizes(variants, newColor);
                  const newSize = newSizes.includes(item.size)
                    ? item.size
                    : newSizes[0];

                  if (newSize) {
                    changeCartVariant(
                      item.id,
                      item.color,
                      item.size,
                      newColor,
                      newSize,
                    );
                  }
                }}
                onSizeChange={(newSize) =>
                  changeCartVariant(
                    item.id,
                    item.color,
                    item.size,
                    item.color,
                    newSize,
                  )
                }
                onDecrease={() =>
                  updateQuantity(
                    item.id,
                    item.color,
                    item.size,
                    item.quantity - 1,
                  )
                }
                onIncrease={() =>
                  updateQuantity(
                    item.id,
                    item.color,
                    item.size,
                    item.quantity + 1,
                  )
                }
              >
                <div className="flex shrink-0 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const product: Product = {
                        id: Number(item.id),
                        name: item.name,
                        description: "",
                        price: item.price,
                        image: item.image ?? "",
                        originalPrice: item.oldPrice,
                        stock: item.stock ?? 0,
                        variants,
                      };

                      toggleWishlist(product);
                    }}
                    aria-label="Add to wishlist"
                    className="text-gray-500 hover:text-red-500"
                  >
                    <FiHeart size={18} />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      removeFromCart(item.id, item.color, item.size)
                    }
                    aria-label="Remove item"
                    className="text-gray-500 hover:text-red-500"
                  >
                    <FiTrash2 size={17} />
                  </button>
                </div>
              </ItemCard>
            );
          })}
        </div>
      )}

      {cartItems.length > 0 && (
        <div className="shrink-0 space-y-3 border-t border-gray-200 bg-white px-5 py-5 sm:px-8">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">
              Subtotal ({cartCount} items)
            </span>
            <span className="text-lg font-bold text-black">
              ${subtotal.toFixed(2)}
            </span>
          </div>

          <p className="text-xs text-gray-400">
            Shipping and taxes calculated at checkout.
          </p>

          <Link
            href="/checkout"
            onClick={closeCart}
            className="block w-full rounded-md bg-black py-3.5 text-center text-sm font-semibold text-white hover:bg-gray-800"
          >
            Checkout
          </Link>
        </div>
      )}
    </>
  );
}
