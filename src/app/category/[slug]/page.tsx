import { notFound } from "next/navigation";
import CategoryContent from "./categorypage";
import { getProducts } from "@/services/product.service";
import { getCategories } from "@/services/category.service";
import type { Category } from "@/types/catalog";

const categories = {
  men: "Men",
  women: "Women",
  kids: "Kids",
  accessories: "Accessories",
} as const;

type CategorySlug = keyof typeof categories;

export function generateStaticParams() {
  return [
    { slug: "all" },
    ...Object.keys(categories).map((slug) => ({ slug })),
  ];
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const products = await getProducts();

  if (slug === "all") {
    return (
      <CategoryContent category="All Products" initialProducts={products} />
    );
  }

  if (!Object.hasOwn(categories, slug)) {
    notFound();
  }

  const categorySlug = slug as CategorySlug;
  const categoryTree: Category[] = await getCategories();

  return (
    <CategoryContent
      category={categories[categorySlug]}
      slug={categorySlug}
      categories={categoryTree}
      initialProducts={products}
    />
  );
}
