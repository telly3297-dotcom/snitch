"use client";

import { useCartStore } from "@/context/CartContext";
import { useSession } from "next-auth/react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Checkout() {
  const { data: session } = useSession();
  const cartStore = useCartStore();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const totalAmount = cartStore.totalPrice();

  const handlePayment = async () => {
    if (!session) {
      router.push("/login?callbackUrl=/cart");
      return;
    }

    if (totalAmount <= 0) return;

    setLoading(true);
    try {
      // 1. Create order on backend
      const { data } = await axios.post("/api/razorpay/create-order", {
        amount: totalAmount,
      });

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID, // Enter the Key ID generated from the Dashboard
        amount: data.order.amount,
        currency: "INR",
        name: "Snitch Clone",
        description: "Test Transaction",
        order_id: data.order.id,
        handler: async function (response: any) {
          // 2. Verify payment
          try {
            const verifyData = await axios.post("/api/razorpay/verify", {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              items: cartStore.items.map((item) => ({
                productId: item.id,
                quantity: item.quantity,
                price: item.price,
              })),
              totalAmount,
            });

            if (verifyData.status === 200) {
              cartStore.clearCart();
              alert("Payment successful!");
              router.push("/profile"); // Or order confirmation page
            }
          } catch (err) {
            console.error("Verification error", err);
            alert("Payment verification failed.");
          }
        },
        prefill: {
          name: session.user?.name || "",
          email: session.user?.email || "",
        },
        theme: {
          color: "#000000",
        },
      };

      const rzp1 = new (window as any).Razorpay(options);
      rzp1.open();
    } catch (error) {
      console.error("Payment initiation failed", error);
      alert("Failed to initiate payment");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <script src="https://checkout.razorpay.com/v1/checkout.js"></script>
      <button
        onClick={handlePayment}
        disabled={loading || totalAmount <= 0}
        className="w-full bg-black text-white py-4 mt-6 uppercase tracking-widest font-bold disabled:bg-gray-400 hover:bg-gray-800 transition-colors"
      >
        {loading ? "Processing..." : `Checkout • ₹${totalAmount}`}
      </button>
    </>
  );
}