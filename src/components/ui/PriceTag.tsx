import { DiscountBadge } from "@/components/ui/BadgeX";

interface PriceTagProps {
  price: number;
  originalPrice?: number;
  showDiscount?: boolean;
  className?: string;
}

export default function PriceTag({
  price,
  originalPrice,
  showDiscount = true,
  className = "",
}: PriceTagProps) {
  const hasDiscount = originalPrice !== undefined && originalPrice > price;

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <span className="text-base font-semibold text-gray-900">
        ${price.toFixed(2)}
      </span>

      {hasDiscount && (
        <>
          <span className="text-sm text-gray-400 line-through">
            ${originalPrice.toFixed(2)}
          </span>

          {showDiscount && (
            <DiscountBadge price={price} originalPrice={originalPrice} />
          )}
        </>
      )}
    </div>
  );
}
