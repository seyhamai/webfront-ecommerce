import { API_URL } from "@/lib/api";
import type { Slider } from "@/types/slider";

export async function getBanners(): Promise<Slider[]> {
  const response = await fetch(`${API_URL}/sliders`, {
    headers: {
      Accept: "application/json",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch banners.");
  }

  const result = await response.json();

  return Array.isArray(result) ? result : (result.data ?? []);
}
