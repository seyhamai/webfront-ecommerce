import { FiMinus, FiPlus } from "react-icons/fi";

type QuantitySelectorProps = {
  quantity: number;
  onDecrease: () => void;
  onIncrease: () => void;
  min?: number;
  max?: number;
};

export default function QuantitySelector({
  quantity,
  onDecrease,
  onIncrease,
  min = 1,
  max,
}: QuantitySelectorProps) {
  return (
    <div className="flex items-center gap-3 rounded-md border border-gray-200 px-3 py-2">
      <button
        type="button"
        onClick={onDecrease}
        disabled={quantity <= min}
        className="text-gray-600 disabled:opacity-30"
      >
        <FiMinus size={12} />
      </button>

      <span className="min-w-4 text-center text-sm">{quantity}</span>

      <button
        type="button"
        onClick={onIncrease}
        disabled={max !== undefined && quantity >= max}
        className="text-gray-600 disabled:opacity-30"
      >
        <FiPlus size={12} />
      </button>
    </div>
  );
}
