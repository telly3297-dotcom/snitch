import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  const products = await prisma.product.findMany({
    where: searchParams.category
      ? { category: searchParams.category }
      : undefined,
  });

  return (
    <main className="max-w-7xl mx-auto py-16 px-4">
      <h1 className="text-4xl font-bold uppercase tracking-widest text-center mb-12">
        {searchParams.category ? `${searchParams.category}` : "All Products"}
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="group block"
          >
            <div className="aspect-[3/4] bg-gray-200 mb-4 overflow-hidden">
              <div
                className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${product.image})` }}
              />
            </div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-900 group-hover:text-gray-600 transition-colors">
              {product.name}
            </h3>
            <p className="text-sm text-gray-500 mt-1">₹{product.price}</p>
          </Link>
        ))}
        {products.length === 0 && (
           <div className="col-span-full text-center text-gray-500 py-10">
              No products found.
           </div>
        )}
      </div>
    </main>
  );
}