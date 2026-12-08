import { FiShoppingBag } from "react-icons/fi";
import type { IconType } from "react-icons";

type EmptyProps = {
  message: string;
  description?: string;
  icon?: IconType;
};

export default function Empty({
  message,
  description = "Browse our products and add your favorites.",
  icon: Icon = FiShoppingBag,
}: EmptyProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-5 text-center">
      <Icon className="mb-4 text-3xl text-gray-300" />

      <p className="text-sm font-semibold text-black">{message}</p>

      <p className="mt-2 text-sm text-gray-500">{description}</p>
    </div>
  );
}
