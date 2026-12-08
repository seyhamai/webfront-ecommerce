import CategoryContent from "./[slug]/categorypage";
import { getProducts } from "@/services/product.service";
import { getCategories } from "@/services/category.service";
export default async function AllProductsPage() {
  const [products, categoryTree] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  <CategoryContent
    category="All Products"
    categories={categoryTree}
    initialProducts={products}
  />;
}
