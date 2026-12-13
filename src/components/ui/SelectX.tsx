"use client";

import type { SelectHTMLAttributes } from "react";

interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

interface SelectXProps extends Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  "size"
> {
  label?: string;
  placeholder?: string;
  options: SelectOption[];
}

export default function SelectX({
  label,
  placeholder = "Select an option",
  options,
  className = "",
  id,
  ...props
}: SelectXProps) {
  const selectId = id || `select-${label?.toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label && (
        <label htmlFor={selectId} className="text-sm font-medium text-gray-800">
          {label}
        </label>
      )}

      <select
        {...props}
        id={selectId}
        className="w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-800 outline-none transition focus:border-black focus:ring-1 focus:ring-black"
      >
        <option value="" disabled>
          {placeholder}
        </option>

        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            disabled={option.disabled}
          >
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
