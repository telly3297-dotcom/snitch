import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold uppercase tracking-widest">Products</h1>
        <Link href="/admin/products/new" className="bg-black text-white px-6 py-2 uppercase tracking-widest text-sm font-semibold hover:bg-gray-800 transition-colors">
          Add Product
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-sm font-semibold text-gray-900">Product</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-900">Category</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-900">Price</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-900">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {products.map((product: { id: string, image: string, name: string, category: string | null, price: number }) => (
              <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 text-sm text-gray-900 flex items-center gap-4">
                  <div className="w-10 h-10 bg-gray-200 rounded-sm overflow-hidden shrink-0">
                     <div className="w-full h-full bg-cover bg-center" style={{backgroundImage: `url(${product.image})`}} />
                  </div>
                  {product.name}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{product.category || "N/A"}</td>
                <td className="px-6 py-4 text-sm text-gray-900 font-medium">₹{product.price}</td>
                <td className="px-6 py-4 text-sm">
                  <button className="text-blue-600 hover:underline mr-4">Edit</button>
                  <button className="text-red-600 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}