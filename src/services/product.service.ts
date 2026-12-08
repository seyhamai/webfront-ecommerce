import type { Product, ProductData, ProductResponse } from "@/types/catalog";
import { API_URL } from "@/lib/api";
function mapProduct(product: ProductData): Product {
  const images = (product.images ?? []).map((image) => ({
    ...image,
    url: image.url.replace("localhost:8000", "127.0.0.1:8000"),
  }));

  const primaryImage =
    images.find((image) => image.type === "primary_portrait") ?? images[0];

  return {
    id: product.id,
    name: product.name,
    slug: product.slug,
    sku: product.sku,
    description: product.description ?? "",
    price: product.price,
    image: primaryImage?.url ?? "/images/placeholder.png",
    originalPrice: product.compare_at_price ?? undefined,
    discount:
      product.compare_at_price && product.compare_at_price > product.price
        ? Math.round(
            ((product.compare_at_price - product.price) /
              product.compare_at_price) *
              100,
          )
        : undefined,
    stock: product.stock_quantity,
    isFeatured: product.is_featured,
    category: product.category,
    images,
    variants: product.variants ?? [],
  };
}

export async function getProducts(): Promise<Product[]> {
  const allProducts: ProductData[] = [];
  let currentPage = 1;
  let lastPage = 1;

  do {
    const response = await fetch(`${API_URL}/products?page=${currentPage}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch products: ${response.status}`);
    }

    const result: ProductResponse = await response.json();

    allProducts.push(...result.data.data);
    lastPage = result.data.last_page;
    currentPage++;
  } while (currentPage <= lastPage);

  return allProducts.map(mapProduct);
}

export async function getProductsByCategory(
  categorySlug: string,
): Promise<Product[]> {
  const products = await getProducts();

  return products.filter((product) => product.category?.slug === categorySlug);
}

export async function getNewArrivals(): Promise<Product[]> {
  const products = await getProducts();

  return [...products].sort((a, b) => b.id - a.id).slice(0, 4);
}

export async function getTopSelling(): Promise<Product[]> {
  const products = await getProducts();

  return [...products].sort((a, b) => b.stock - a.stock).slice(0, 4);
}
