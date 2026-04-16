"use client";

import { useCartStore } from "@/context/CartContext";
import Checkout from "@/components/Checkout";

export default function CartPage() {
  const { items, removeItem, updateQuantity } = useCartStore();

  return (
    <main className="max-w-4xl mx-auto py-16 px-4">
      <h1 className="text-3xl font-bold uppercase tracking-widest text-center mb-12">
        Your Cart
      </h1>

      {items.length === 0 ? (
        <div className="text-center text-gray-500 py-10">
          Your cart is currently empty.
        </div>
      ) : (
        <div className="flex flex-col md:flex-row gap-8">
          <div className="w-full md:w-2/3 space-y-6">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 border-b pb-6"
              >
                <div className="w-24 h-32 bg-gray-200 shrink-0">
                  <div
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${item.image})` }}
                  />
                </div>
                <div className="flex-grow">
                  <h3 className="font-semibold uppercase tracking-wide text-sm mb-1">
                    {item.name}
                  </h3>
                  <p className="text-gray-600 mb-2">₹{item.price}</p>
                  <div className="flex items-center gap-4">
                    <select
                      value={item.quantity}
                      onChange={(e) =>
                        updateQuantity(item.id, Number(e.target.value))
                      }
                      className="border border-gray-300 p-1"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                        <option key={num} value={num}>
                          {num}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-sm text-red-500 hover:text-red-700 uppercase"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="w-full md:w-1/3">
            <div className="bg-gray-50 p-6 rounded-sm">
              <h2 className="text-lg font-bold uppercase tracking-widest mb-4">
                Order Summary
              </h2>
              <div className="flex justify-between mb-2">
                <span>Subtotal</span>
                <span>₹{useCartStore.getState().totalPrice()}</span>
              </div>
              <div className="flex justify-between mb-4">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="border-t pt-4 flex justify-between font-bold text-lg mb-6">
                <span>Total</span>
                <span>₹{useCartStore.getState().totalPrice()}</span>
              </div>

              <Checkout />
            </div>
          </div>
        </div>
      )}
    </main>
  );
}