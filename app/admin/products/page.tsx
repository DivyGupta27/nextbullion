'use client'

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

type Product = {
  _id: string;
  title: string;
  price: number;
  category: string;
  description: string;
  images: string[];
};

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [editLoading, setEditLoading] = useState(false);


  const fetchProduct = async () => {
    try {
      const res = await fetch("/api/product/getproduct");
      const data = await res.json();
      setProducts(data.products || []);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, []);
  const handleDelete = async () => {
    if (!deleteId) return;

    try {
      setLoading(true);

      const res = await fetch(`/api/product/deleteproduct`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: deleteId }),
      });

      const data = await res.json();

      if (res.ok) {
        setProducts((prev) => prev.filter((p) => p._id !== deleteId));
        setDeleteId(null); // close modal
      } else {
        alert(data.message || "Delete failed");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  const handleUpdate = async () => {
    if (!editProduct) return;

    try {
      setEditLoading(true);

      const res = await fetch(`/api/product/updateproduct`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editProduct),
      });

      const data = await res.json();

      if (res.ok) {
        setProducts((prev) =>
          prev.map((p) =>
            p._id === editProduct._id ? editProduct : p
          )
        );
        setEditProduct(null);
      } else {
        alert(data.message || "Update failed");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setEditLoading(false);
    }
  };

  return (
    <div className="space-y-10 px-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Products</h1>
          <p className="text-gray-500 mt-1">
            Manage and showcase your products
          </p>
        </div>

        <Link
          href="/admin/products/addproduct"
          className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition font-semibold shadow"
        >
          Add Product
        </Link>
      </div>

      {/* Product Cards */}
      <div className="space-y-6">
        {products.map((product) => (
          <div
            key={product._id}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition flex overflow-hidden"
          >
            {/* Image */}
            <div className="relative w-[280px] h-[220px] flex-shrink-0">
              <Image
                src={product.images?.[0] || "https://th.bing.com/th/id/OIP.AnOD3O01ip6odDpRlksFCgAAAA?w=206&h=180&c=7&r=0&o=7&dpr=1.9&pid=1.7&rm=3"}
                alt={product.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Content */}
            <div className="flex-1 p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between">
                  <h2 className="text-2xl font-semibold text-gray-800">
                    {product.title}
                  </h2>

                  <span className="px-4 py-1 rounded-full text-sm font-medium bg-green-100 text-green-700">
                    Active
                  </span>
                </div>

                <p className="text-gray-500 mt-2 max-w-2xl">
                  {product.description}
                </p>

                <div className="flex items-center gap-6 mt-4">
                  <span className="text-lg font-bold text-gray-900">
                    ₹{product.price}
                  </span>

                  <span className="px-3 py-1 rounded-lg text-sm bg-gray-100 text-gray-600">
                    {product.category}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-6 mt-6">

                <button onClick={() => setEditProduct(product)}
                  className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition"
                >
                  <i className="fa-solid fa-pen"></i>
                  Edit
                </button>

                <button
                  onClick={() => setDeleteId(product._id)}
                  className="flex items-center gap-2 text-red-600 hover:text-red-700 transition"
                >
                  <i className="fa-solid fa-trash"></i>
                  Delete
                </button>

              </div>
            </div>
          </div>
        ))}
        {deleteId && (
          <div
            className={`fixed ${deleteId ? "block" : "hidden"
              } top-0 left-0 h-screen w-screen bg-black/30 flex justify-center items-center z-50`}
          >
            <div className="bg-white p-6 rounded-xl w-[400px] shadow-lg">

              <h1 className="text-2xl font-bold text-gray-800">
                Delete Product
              </h1>

              <p className="mt-2 text-gray-600">
                Are you sure you want to delete this product?
              </p>

              <div className="flex justify-end gap-4 mt-6">
                <button
                  onClick={() => setDeleteId(null)}
                  className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition"
                >
                  Cancel
                </button>

                <button
                  onClick={handleDelete}
                  disabled={loading}
                  className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
                >
                  {loading ? "Deleting..." : "Delete"}
                </button>
              </div>

            </div>
          </div>

        )}

        {products.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            No products found.
          </div>
        )}
      </div>
      {editProduct && (
        <div className="fixed top-0 left-0 h-screen w-screen bg-black/30 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-xl w-[500px] shadow-lg space-y-4">

            <h1 className="text-2xl font-bold">Edit Product</h1>

            <input
              value={editProduct.title}
              onChange={(e) =>
                setEditProduct({ ...editProduct, title: e.target.value })
              }
              className="w-full border p-2 rounded"
              placeholder="Title"
            />

            <input
              type="number"
              value={editProduct.price}
              onChange={(e) =>
                setEditProduct({ ...editProduct, price: Number(e.target.value) })
              }
              className="w-full border p-2 rounded"
              placeholder="Price"
            />

            <input
              value={editProduct.category}
              onChange={(e) =>
                setEditProduct({ ...editProduct, category: e.target.value })
              }
              className="w-full border p-2 rounded"
              placeholder="Category"
            />

            <textarea
              value={editProduct.description}
              onChange={(e) =>
                setEditProduct({ ...editProduct, description: e.target.value })
              }
              className="w-full border p-2 rounded"
              placeholder="Description"
            />

            <div className="flex justify-end gap-4 mt-4">
              <button
                onClick={() => setEditProduct(null)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Cancel
              </button>

              <button
                onClick={handleUpdate}
                disabled={editLoading}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
              >
                {editLoading ? "Updating..." : "Update"}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
