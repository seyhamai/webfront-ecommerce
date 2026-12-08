import { API_URL } from "@/lib/api";
import type { Category } from "@/types/catalog";

type CategoryApiResponse = {
  success: boolean;
  message?: string;
  data: Category[];
};

export async function getCategories(): Promise<Category[]> {
  const response = await fetch(`${API_URL}/categories`, {
    headers: {
      Accept: "application/json",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch categories.");
  }

  const result: CategoryApiResponse = await response.json();

  return result.data;
}
