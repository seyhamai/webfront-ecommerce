import Link from "next/link";
import type { Product } from "@/types/catalog";

interface ProductCardProps {
  product: Product;
  imageHeight?: string;
}

export default function ProductCard({
  product,
  imageHeight = "h-[280px] sm:h-[300px] lg:h-[320px]",
}: ProductCardProps) {
  const primaryImage =
    product.images?.[0]?.url || product.image || "/images/placeholder.png";

  const secondaryImage = product.images?.[1]?.url;

  const isOnSale =
    product.originalPrice != null && product.originalPrice > product.price;

  return (
    <Link
      href={`/products/${product.slug ?? product.id}`}
      className="group block min-w-0"
    >
      <div
        className={`relative ${imageHeight} w-full overflow-hidden rounded-2xl bg-[#f0eeed]`}
      >
        <img
          src={primaryImage}
          alt={product.name}
          className={`absolute inset-0 h-full w-full object-contain p-4 mix-blend-multiply transition-opacity duration-300 ${
            secondaryImage ? "group-hover:opacity-0" : ""
          }`}
        />

        {secondaryImage && (
          <img
            src={secondaryImage}
            alt={`${product.name} alternate view`}
            className="absolute inset-0 h-full w-full object-contain p-4 opacity-0 mix-blend-multiply transition-opacity duration-300 group-hover:opacity-100"
          />
        )}

        {isOnSale && (
          <span className="absolute right-2 top-2 z-10 rounded-full bg-red-200 px-2.5 py-1 text-xs font-medium text-red-700">
            Sale
          </span>
        )}
      </div>

      <h3 className="mt-3 min-h-5 truncate text-sm font-bold text-black">
        {product.name}
      </h3>

      <div className="mt-1 flex min-h-6 items-center gap-2">
        <span className="font-bold text-black">${product.price}</span>

        {isOnSale && (
          <span className="text-sm text-gray-400 line-through">
            ${product.originalPrice}
          </span>
        )}
      </div>
    </Link>
  );
}
