import { prisma } from "@/lib/prisma";

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      user: true,
      product: true,
    },
  });

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 uppercase tracking-widest">Orders</h1>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-sm font-semibold text-gray-900">Order ID</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-900">User</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-900">Product</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-900">Amount</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-900">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {orders.map((order: { id: string, user: any, product: any, quantity: number, totalAmount: number, status: string }) => (
              <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 text-sm text-gray-600 truncate max-w-[100px]" title={order.id}>
                  {order.id}
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">
                  {order.user.email}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {order.product.name} (x{order.quantity})
                </td>
                <td className="px-6 py-4 text-sm font-medium">₹{order.totalAmount}</td>
                <td className="px-6 py-4 text-sm">
                   <span
                    className={`px-2 py-1 rounded-full text-xs font-medium uppercase tracking-wider ${
                      order.status === "paid"
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                  No orders found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}