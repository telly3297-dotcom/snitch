import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import AddToCartButton from "./AddToCartButton";

export default async function ProductDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const product = await prisma.product.findUnique({
    where: { id: params.id },
  });

  if (!product) {
    notFound();
  }

  // Analytics for product views
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const analytics = await prisma.analytics.findFirst({
      where: { page: `/products/${product.id}`, date: today },
    });

    if (analytics) {
      await prisma.analytics.update({
        where: { id: analytics.id },
        data: { views: analytics.views + 1 },
      });
    } else {
      await prisma.analytics.create({
        data: { page: `/products/${product.id}`, views: 1, date: today },
      });
    }
  } catch (e) {
    console.error("Analytics error", e);
  }

  return (
    <main className="max-w-7xl mx-auto py-16 px-4">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Image */}
        <div className="w-full md:w-1/2 aspect-[3/4] bg-gray-100">
          <div
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${product.image})` }}
          />
        </div>

        {/* Details */}
        <div className="w-full md:w-1/2 flex flex-col justify-center">
          <h1 className="text-3xl font-bold uppercase tracking-widest text-gray-900 mb-4">
            {product.name}
          </h1>
          <p className="text-xl text-gray-700 mb-8">₹{product.price}</p>
          <p className="text-gray-600 mb-8 leading-relaxed">
            {product.description}
          </p>

          <AddToCartButton product={product} />
        </div>
      </div>
    </main>
  );
}