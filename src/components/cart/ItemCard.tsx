import type { ReactNode } from "react";
import QuantitySelector from "../ui/QuantitySelector";
import ItemOptions from "./ItemOptions";

type ItemCardProps = {
  image?: string;
  name: string;
  price: number;
  color?: string;
  size?: string;
  colors?: string[];
  sizes?: string[];
  quantity?: number;
  stock?: number;
  onColorChange?: (color: string) => void;
  onSizeChange?: (size: string) => void;
  onDecrease?: () => void;
  onIncrease?: () => void;
  headerAction?: ReactNode;
  footerAction?: ReactNode;
  children?: ReactNode;
};

export default function ItemCard({
  image,
  name,
  price,
  color,
  size,
  colors,
  sizes,
  quantity,
  stock,
  onColorChange,
  onSizeChange,
  onDecrease,
  onIncrease,
  headerAction,
  footerAction,
  children,
}: ItemCardProps) {
  return (
    <article className="flex gap-4 border-b border-gray-200 pb-5">
      <div className="h-25 w-35 shrink-0 overflow-hidden bg-gray-100 rounded-lg">
        {image && (
          <img src={image} alt={name} className="h-full w-full object-cover" />
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-sm font-semibold text-black">{name}</h3>
          {headerAction || children}
        </div>

        {(colors && colors.length > 0) || (sizes && sizes.length > 0) ? (
          <ItemOptions
            color={color}
            size={size}
            colors={colors}
            sizes={sizes}
            onColorChange={onColorChange}
            onSizeChange={onSizeChange}
          />
        ) : (
          <div className="mt-1 space-y-0.5 text-xs text-gray-500">
            {color && (
              <p>
                Color<span className="font-medium text-black">{color}</span>
              </p>
            )}
            
            {size && (
              <p>
                Size<span className="font-medium text-black">{size}</span>
              </p>
            )}
          </div>
        )}

        {stock !== undefined && (
          <p
            className={`mt-2 text-xs ${stock > 0 ? "text-gray-500" : "text-red-500"}`}
          >
            {stock > 0 ? `${stock} available` : "Out of stock"}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          {quantity !== undefined && onDecrease && onIncrease ? (
            <QuantitySelector
              quantity={quantity}
              onDecrease={onDecrease}
              onIncrease={onIncrease}
              max={stock}
            />
          ) : (
            <span className="text-sm font-bold text-black">
              ${price.toFixed(2)}
            </span>
          )}

          {quantity !== undefined && (
            <span className="text-sm font-bold text-black">
              ${(price * quantity).toFixed(2)}
            </span>
          )}
        </div>

        {footerAction && <div className="mt-3">{footerAction}</div>}
      </div>
    </article>
  );
}
