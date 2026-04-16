"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewProductPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      description: formData.get("description"),
      price: Number(formData.get("price")),
      image: formData.get("image"),
      category: formData.get("category"),
    };

    try {
      const res = await fetch("/api/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        router.push("/admin/products");
        router.refresh();
      } else {
        alert("Failed to create product");
      }
    } catch (error) {
      console.error(error);
      alert("Error creating product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 uppercase tracking-widest">Add Product</h1>

      <form onSubmit={handleSubmit} className="max-w-2xl bg-white p-6 rounded shadow-sm border border-gray-200 space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">Name</label>
          <input type="text" name="name" required className="mt-1 w-full border border-gray-300 p-2 rounded" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Description</label>
          <textarea name="description" required rows={4} className="mt-1 w-full border border-gray-300 p-2 rounded" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Price (₹)</label>
            <input type="number" name="price" required min="0" step="0.01" className="mt-1 w-full border border-gray-300 p-2 rounded" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Category</label>
            <input type="text" name="category" className="mt-1 w-full border border-gray-300 p-2 rounded" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Image URL</label>
          <input type="url" name="image" required className="mt-1 w-full border border-gray-300 p-2 rounded" />
        </div>

        <div className="flex gap-4">
          <button type="submit" disabled={loading} className="bg-black text-white px-6 py-2 uppercase tracking-widest text-sm font-semibold hover:bg-gray-800 disabled:bg-gray-400">
            {loading ? "Saving..." : "Save Product"}
          </button>
          <button type="button" onClick={() => router.back()} className="border border-gray-300 px-6 py-2 uppercase tracking-widest text-sm font-semibold hover:bg-gray-50">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}