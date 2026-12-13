import type { ReactNode } from "react";

type BadgeVariant =
  | "default"
  | "New In"
  | "Sale"
  | "Success"
  | "Warning"
  | "Danger"
  | "outline";

interface BadgeXProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variants: Record<BadgeVariant, string> = {
  default: "bg-gray-100 text-gray-700",
  "New In": "bg-blue-100 text-blue-700",
  Sale: "bg-red-100 text-red-600",
  Success: "bg-green-100 text-green-700",
  Warning: "bg-yellow-100 text-yellow-700",
  Danger: "bg-red-100 text-red-700",
  outline: "border border-gray-300 text-gray-700",
};

export default function BadgeX({
  children,
  variant = "default",
  className = "",
}: BadgeXProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}

interface DiscountBadgeProps {
  price: number;
  originalPrice: number;
  className?: string;
}

export function DiscountBadge({
  price,
  originalPrice,
  className = "",
}: DiscountBadgeProps) {
  if (originalPrice <= price || originalPrice <= 0) {
    return null;
  }

  const discount = ((originalPrice - price) / originalPrice) * 100;

  return (
    <BadgeX variant="Sale" className={className}>
      -{discount.toFixed(2)}%
    </BadgeX>
  );
}
