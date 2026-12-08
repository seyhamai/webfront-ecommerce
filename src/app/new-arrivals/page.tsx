import Link from "next/link";
import Image from "next/image";
import { getNewArrivals } from "@/services/newArrivals.service";

export default async function NewArrivalsPage() {
  const products = await getNewArrivals();

  return (
    <main className="mx-auto min-h-screen max-w-[1440px] px-6 py-12 md:px-10">
      <div className="mb-10">
        <p className="mb-2 text-sm text-gray-500">Discover the latest</p>
        <h1 className="text-3xl font-bold text-black md:text-4xl">
          New Arrivals
        </h1>
        <p className="mt-3 text-gray-500">
          Explore our latest products and discover something new.
        </p>
      </div>

      {products.length === 0 ? (
        <div className="py-20 text-center">
          <h2 className="text-xl font-semibold">No new arrivals yet</h2>
          <p className="mt-2 text-gray-500">
            Check back soon for new products.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="group"
            >
              <div className="relative mb-3 aspect-[3/4] overflow-hidden rounded-lg bg-gray-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>



              <h2 className="font-semibold text-black">{product.name}</h2>
              <p className="mt-1 text-sm text-gray-700">
                ${Number(product.price).toFixed(2)}
              </p>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
