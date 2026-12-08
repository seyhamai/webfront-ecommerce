import type { Product } from "@/types/catalog";
import ProductCard from "./ProductCard";
import Slider from "@/components/ui/Slider";

type ProductGridProps = {
  products: Product[];
  imageRatio?: "3/4" | "2/3";
};

export default function ProductGrid({
  products,
  imageRatio = "3/4",
}: ProductGridProps) {
  const displayProducts = products.slice(0, 8);

  return (
    <Slider showArrows={false}>
      {displayProducts.map((product) => (
        <div
          key={product.id}
          className="w-[165px] shrink-0 snap-start sm:w-[210px] lg:w-[260px]"
        >
          <ProductCard product={product} />
        </div>
      ))}
    </Slider>
  );
}
