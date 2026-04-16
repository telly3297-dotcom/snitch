import { prisma } from "@/lib/prisma";

export default async function AdminDashboard() {
  const usersCount = await prisma.user.count();
  const productsCount = await prisma.product.count();
  const ordersCount = await prisma.order.count();

  // Basic analytics view
  const views = await prisma.analytics.aggregate({
    _sum: {
      views: true
    }
  });

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 uppercase tracking-widest">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-gray-500 text-sm uppercase tracking-wider mb-2">Total Users</h3>
          <p className="text-3xl font-bold">{usersCount}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-gray-500 text-sm uppercase tracking-wider mb-2">Products</h3>
          <p className="text-3xl font-bold">{productsCount}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-gray-500 text-sm uppercase tracking-wider mb-2">Orders</h3>
          <p className="text-3xl font-bold">{ordersCount}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-gray-500 text-sm uppercase tracking-wider mb-2">Total Page Views</h3>
          <p className="text-3xl font-bold">{views._sum.views || 0}</p>
        </div>
      </div>
    </div>
  );
}