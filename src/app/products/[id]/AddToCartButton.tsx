"use client";

import { Product } from "@prisma/client";
import { useCartStore } from "@/context/CartContext";
import { useState } from "react";

export default function AddToCartButton({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    addItem(product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <button
      onClick={handleAddToCart}
      className={`w-full py-4 uppercase tracking-widest font-bold text-sm transition-colors ${
        isAdded
          ? "bg-green-600 text-white"
          : "bg-black text-white hover:bg-gray-800"
      }`}
    >
      {isAdded ? "Added to Cart" : "Add to Cart"}
    </button>
  );
}