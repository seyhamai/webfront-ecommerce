"use client";

import type { InputHTMLAttributes } from "react";

interface CheckboxXProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
> {
  label?: string;
  description?: string;
}

export default function CheckboxX({
  label,
  description,
  className = "",
  id,
  ...props
}: CheckboxXProps) {
  const checkboxId =
    id || `checkbox-${label?.toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <label
      htmlFor={checkboxId}
      className={`inline-flex cursor-pointer items-start gap-2.5 ${className}`}
    >
      <input
        {...props}
        id={checkboxId}
        type="checkbox"
        className="mt-0.5 size-4 shrink-0 cursor-pointer accent-black"
      />

      {(label || description) && (
        <span className="flex flex-col gap-0.5">
          {label && (
            <span className="text-sm font-medium text-gray-800">{label}</span>
          )}
          {description && (
            <span className="text-xs text-gray-500">{description}</span>
          )}
        </span>
      )}
    </label>
  );
}
