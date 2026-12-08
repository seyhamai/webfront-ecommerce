"use client";

import Link from "next/link";
import { FiCheck } from "react-icons/fi";

import SideDrawer from "@/components/ui/SideDrawer";
import { useCart } from "@/context/CartContext";
import ItemCard from "./ItemCard";

export default function AddToCartPreviewDrawer() {
  const { previewOpen, closePreview, lastAddedItem, updateQuantity, openCart } =
    useCart();

  if (!lastAddedItem) return null;

  return (
    <SideDrawer
      open={previewOpen}
      onClose={closePreview}
      side="right"
      title="Added to your bag"
      width="w-[95%] max-w-[550px]"
    >
      <div className="flex h-full flex-col bg-white p-5 sm:p-7">
        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 text-green-600">
            <FiCheck size={18} />
          </span>
          <p className="text-sm font-semibold text-green-700">
            Successfully added to your bag!
          </p>
        </div>

        <div className="flex-1 overflow-y-auto">
          <ItemCard
            image={lastAddedItem.image}
            name={lastAddedItem.name}
            price={lastAddedItem.price}
            color={lastAddedItem.color}
            size={lastAddedItem.size}
            quantity={lastAddedItem.quantity}
            stock={lastAddedItem.stock}
            onDecrease={() =>
              updateQuantity(
                lastAddedItem.id,
                lastAddedItem.color,
                lastAddedItem.size,
                lastAddedItem.quantity - 1,
              )
            }
            onIncrease={() =>
              updateQuantity(
                lastAddedItem.id,
                lastAddedItem.color,
                lastAddedItem.size,
                lastAddedItem.quantity + 1,
              )
            }
          />
        </div>

        <div className="mt-4 space-y-2 pt-2">
          <button
            type="button"
            onClick={() => {
              closePreview();
              openCart();
            }}
            className="w-full rounded-md border border-gray-300 py-3.5 text-center text-sm font-semibold text-black transition hover:bg-gray-100"
          >
            View Cart
          </button>

          <Link
            href="/checkout"
            onClick={closePreview}
            className="block w-full rounded-md text-center bg-black py-3.5 text-sm font-semibold text-white transition hover:bg-gray-800"
          >
            Checkout
          </Link>
        </div>
      </div>
    </SideDrawer>
  );
}
