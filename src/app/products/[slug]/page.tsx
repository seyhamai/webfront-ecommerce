import Link from "next/link";
import { notFound } from "next/navigation";

import ProductGallery from "@/components/products/ProductGallery";
import ProductInfo from "@/components/products/ProductInfo";
import ProductReviews from "@/components/products/ReviewCard";
import { getProducts } from "@/services/product.service";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

  const products = await getProducts();

  const product = products.find(
    (item) => item.slug === slug || String(item.id) === slug,
  );

  if (!product) {
    notFound();
  }

  // Get product image URLs
  const productImages = product.images?.map((image) => image.url) ?? [];

  // Get unique colors from product variants
  const colors = [
    ...new Map(
      (product.variants ?? [])
        .filter((variant) => variant.color)
        .map((variant) => [variant.color!.id, variant.color!.name]),
    ).values(),
  ];

  // Get unique sizes from product variants
  const sizes = [
    ...new Map(
      (product.variants ?? [])
        .filter((variant) => variant.size)
        .map((variant) => [variant.size!.id, variant.size!.name]),
    ).values(),
  ];

  return (
    <main className="mx-auto max-w-[1440px] px-5 py-6 md:px-10 lg:px-20">
      <nav className="mb-6 text-sm text-gray-500">
        <Link href="/" className="hover:text-black">
          Home
        </Link>
        {" / "}
        <Link href="/category" className="hover:text-black">
          Shop
        </Link>
        {" / "}
        <span className="text-black">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-2 lg:grid-cols-2 lg:gap-10">
        <ProductGallery name={product.name} images={productImages} />

        <ProductInfo
          id={product.id}
          name={product.name}
          price={product.price}
          oldPrice={product.originalPrice}
          color={colors.join(", ")}
          sizes={sizes}
          variants={product.variants ?? []}
          image={productImages[0] ?? product.image}
          stock={product.stock}
        />
      </div>

      <ProductReviews description={product.description} />

      {/* Related products can be added here later */}
    </main>
  );
}
