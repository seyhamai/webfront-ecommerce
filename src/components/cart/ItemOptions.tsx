type ItemOptionsProps = {
  color?: string;
  size?: string;
  colors?: string[];
  sizes?: string[];
  onColorChange?: (color: string) => void;
  onSizeChange?: (size: string) => void;
};

export default function ItemOptions({
  color,
  size,
  colors = [],
  sizes = [],
  onColorChange,
  onSizeChange,
}: ItemOptionsProps) {
  return (
    <div className="mt-3 space-y-2">
      {colors.length > 0 && (
        <label className="flex items-center gap-2 text-xs text-gray-500">
          Color
          <select
            value={color ?? ""}
            onChange={(e) => onColorChange?.(e.target.value)}
            className="w-50 rounded border border-gray-200 px-2 py-1 text-black"
          >
            {colors.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      )}

      {sizes.length > 0 && (
        <label className="flex items-center gap-2 text-xs text-gray-500">
          Size :
          <select
            value={size ?? ""}
            onChange={(e) => onSizeChange?.(e.target.value)}
            className="w-50 rounded border border-gray-200 px-2 py-1 text-black"
          >
            {sizes.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      )}
    </div>
  );
}
