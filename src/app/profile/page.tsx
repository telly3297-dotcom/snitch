import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth/options";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    redirect("/login");
  }

  const userId = (session.user as any).id;
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      orders: {
        include: { product: true },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!user) {
    redirect("/login");
  }

  return (
    <main className="max-w-4xl mx-auto py-16 px-4">
      <h1 className="text-3xl font-bold uppercase tracking-widest mb-8">
        My Profile
      </h1>

      <div className="bg-white p-6 rounded shadow-sm border border-gray-200 mb-12">
        <h2 className="text-xl font-semibold mb-4 border-b pb-2">Details</h2>
        <p>
          <span className="font-medium">Name:</span> {user.name || "N/A"}
        </p>
        <p>
          <span className="font-medium">Email:</span> {user.email}
        </p>
        <p>
          <span className="font-medium">Role:</span> <span className="uppercase text-sm font-semibold">{user.role}</span>
        </p>
      </div>

      <h2 className="text-2xl font-bold uppercase tracking-widest mb-6">
        Order History
      </h2>
      {user.orders.length === 0 ? (
        <p className="text-gray-500">You haven't placed any orders yet.</p>
      ) : (
        <div className="space-y-6">
          {user.orders.map((order) => (
            <div
              key={order.id}
              className="bg-white p-6 rounded shadow-sm border border-gray-200"
            >
              <div className="flex justify-between border-b pb-4 mb-4">
                <div>
                  <p className="text-sm text-gray-500">Order ID</p>
                  <p className="font-medium">{order.id}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Date</p>
                  <p className="font-medium">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Total Amount</p>
                  <p className="font-medium">₹{order.totalAmount}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Status</p>
                  <p className="font-medium uppercase text-sm">
                    {order.status}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                 <div className="w-16 h-20 bg-gray-200 shrink-0">
                  <div
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${order.product.image})` }}
                  />
                </div>
                <div>
                  <p className="font-semibold">{order.product.name}</p>
                  <p className="text-sm text-gray-600">
                    Qty: {order.quantity} | ₹{order.product.price} each
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}