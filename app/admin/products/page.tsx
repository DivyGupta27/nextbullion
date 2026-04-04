'use client'

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

type IWeightPrice = {
  _id?: string;
  weight: string;
  price: number;
};

type Product = {
  _id: string;
  title: string;
  slug: string,
  category: string;
  description: string;
  images: string[];
  wap: IWeightPrice[];
  isActive: boolean
};

type CollectionType = {
  _id: string;
  title: string;
  slug: string;
};
export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [editLoading, setEditLoading] = useState(false);
  const [selectedWeights, setSelectedWeights] = useState<{ [key: string]: IWeightPrice; }>({});
  const [collectionstype, setCollectionstype] = useState<CollectionType[]>([]);
  const fetchCollections = async () => {
    try {
      const res = await fetch("/api/collection");
      const data = await res.json();
      const titlesOnly = (data.collections || []).map((item: any) => ({
        _id: item._id,
        title: item.title,
        slug: item.slug,
      }));
      setCollectionstype(titlesOnly);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };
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
    fetchCollections();
  }, []);

  useEffect(() => {
    if (products.length) {
      const defaults: { [key: string]: IWeightPrice } = {};

      products.forEach((product) => {
        if (product.wap?.length) {
          defaults[product._id] = product.wap[0];
        }
      });

      setSelectedWeights(defaults);
    }
  }, [products]);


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
        toast.error(data.message || "Delete failed");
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
        toast.success("Product updated successfully");
        setEditProduct(null);
      } else {
        toast.error(data.message || "Update failed");
        console.log(data.message || "Update failed");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setEditLoading(false);
    }
  };

  const handleEditImages = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!editProduct) return;

    const files = Array.from(e.target.files || []);

    for (const file of files) {
      const reader = new FileReader();

      reader.onloadend = async () => {
        const base64 = reader.result;

        const response = await fetch("/api/upload", {
          method: "POST",
          body: JSON.stringify({ image: base64 }),
          headers: { "Content-Type": "application/json" },
        });

        const data = await response.json();

        setEditProduct((prev) =>
          prev
            ? {
              ...prev,
              images: [...prev.images, data.url],
            }
            : prev
        );
      };

      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-10 px-8">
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

      <div className="space-y-6">
        {products.map((product, i) => (
          <div key={product._id} className="bg-white rounded-2xl shadow-md hover:shadow-xl transition flex flex-col sm:flex-row overflow-hidden">
            <div className="relative w-[280px] flex sm:flex-col flex-row gap-2">

              <div className="relative w-full h-[220px]">
                <Image
                  src={
                    product.images?.[0] ||
                    "https://th.bing.com/th/id/OIP.AnOD3O01ip6odDpRlksFCgAAAA?w=206&h=180&c=7&r=0&o=7&dpr=1.9&pid=1.7&rm=3"
                  }
                  alt={product.title}
                  fill
                  className="object-cover rounded"
                />

                {product.images?.length > 1 && (
                  <span className="absolute top-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
                    +{product.images.length - 1}
                  </span>
                )}
              </div>

              <div className="flex gap-2 items-center flex justify-center p-2 sm:flex-row flex-col">
                {product.images?.slice(0, product.images.length).map((img: string, i: number) => (
                  <div key={i} className="relative h-15 w-15">
                    <Image
                      src={img}
                      alt={product.title}
                      fill
                      className="object-cover rounded"
                    />
                  </div>
                ))}
              </div>
            </div>


            <div className="flex-1 p-8 flex flex-col justify-between w-full">
              <div>
                <div className="flex items-start justify-between">
                  <h2 className="text-2xl font-semibold text-gray-800">
                    {product.title}
                  </h2>

                  <span className={`px-4 py-1 rounded-full text-sm font-medium  ${product.isActive == true ? 'text-green-700 bg-green-100' : 'text-red-700 bg-red-100'} `}>
                    {product.isActive ? 'Active' : 'Inctive'}
                  </span>
                </div>

                <p className="text-gray-500 mt-2 tline-clamp-3">
                  {product.description}
                </p>

                <div className="flex items-center gap-6 mt-4">
                  <span className="text-lg font-bold text-gray-900 ">
                    ₹{selectedWeights[product._id]?.price || product.wap?.[0]?.price}

                  </span>

                  <span className="px-3 py-1 rounded-lg text-sm bg-gray-100 text-gray-600">
                    {collectionstype.find(col => col._id === product.category)?.title || product.category}
                  </span>
                </div>
              </div>
              <div className="flex  gap-5 items-center mt-3">
                <p className="font-semibold text-sm underline uppercase">weight</p>
                <div className="flex gap-2">
                  {product.wap?.length ? (
                    product.wap.map((w) => (
                      <button
                        key={w._id}
                        onClick={() =>
                          setSelectedWeights((prev) => ({
                            ...prev,
                            [product._id]: w,
                          }))
                        }
                        className={`px-3 py-1 border  text-m transition  ${selectedWeights[product._id]?.weight === w.weight ? "bg-black text-white" : "hover:bg-black hover:text-white"}`}>
                        {w.weight}
                      </button>
                    ))
                  ) : (
                    <span className="text-xs text-gray-400">
                      No weights available
                    </span>
                  )}
                </div>
              </div>


              {/* Actions */}
              <div className="flex items-center gap-6 mt-6">

                <button
                className="flex items-center gap-2 text-green-600 hover:text-green-700 transition cursor-pointer"
                  onClick={() =>
                    setEditProduct({
                      _id: product._id,
                      title: product.title || "",
                      slug: product.slug || "",
                      category: product.category || "",
                      description: product.description || "",
                      images: product.images || [],
                      wap: product.wap?.length
                        ? product.wap
                        : [{ weight: "", price: 0 }],
                      isActive: product.isActive ?? true,
                    })
                  }
                >

                  <i className="fa-solid fa-pen"></i>
                  Edit
                </button>

                <button
                  onClick={() => setDeleteId(product._id)}
                  className="flex items-center gap-2 text-red-600 hover:text-red-700 transition cursor-pointer"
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
          <div className="bg-white p-6 rounded-xl w-[600px] shadow-lg space-y-4 max-h-[90vh] overflow-y-auto">

            <h1 className="text-2xl font-bold">Edit Product</h1>

            <input value={editProduct.title} onChange={(e) => setEditProduct({ ...editProduct, title: e.target.value })}
              className="w-full border p-2 rounded"
              placeholder="Title"
            />
            <input value={editProduct.slug} onChange={(e) => setEditProduct({ ...editProduct, slug: e.target.value })}
              className="w-full border p-2 rounded"
              placeholder="Product Slug"
            />

            <select
              value={editProduct.category}
              onChange={(e) => setEditProduct({ ...editProduct, category: e.target.value })}
              className="w-full border p-2 rounded"
            >
              <option value="" disabled>Select Category</option>
              {collectionstype.map(col => (
                <option key={col._id} value={col._id}>{col.title}</option>
              ))}
            </select>

            <textarea
              value={editProduct.description}
              onChange={(e) =>
                setEditProduct({ ...editProduct, description: e.target.value })
              }
              className="w-full border p-2 rounded h-full"
              placeholder="Description"
            />
            <div className="space-y-3">
              <h2 className="font-semibold">Images</h2>

              <label className="border-2 border-dashed p-4 rounded cursor-pointer text-center block">
                Upload Images
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  className="hidden"
                  onChange={handleEditImages}
                />
              </label>

              <div className="flex gap-2 flex-wrap">
                {editProduct.images?.map((img, index) => (
                  <div key={index} className="relative w-20 h-20">
                    <Image
                      src={img}
                      alt="Product"
                      fill
                      className="object-cover rounded"
                    />

                    <button
                      type="button"
                      onClick={() => {
                        const updated = editProduct.images.filter(
                          (_, i) => i !== index
                        );
                        setEditProduct({ ...editProduct, images: updated });
                      }}
                      className="absolute top-0 right-0 bg-red-600 text-white text-xs px-1 rounded"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="font-semibold">Weight & Price</h2>

              {editProduct.wap?.map((item, index) => (
                <div key={item._id || index} className="flex gap-2 items-center">

                  <input
                    value={item.weight}
                    onChange={(e) => {
                      const updated = [...editProduct.wap];
                      updated[index] = {
                        ...updated[index],
                        weight: e.target.value,
                      };
                      setEditProduct({ ...editProduct, wap: updated });
                    }}
                    className="border p-2 rounded w-1/2"
                    placeholder="Weight"
                  />

                  <input
                    type="number"
                    value={item.price}
                    onChange={(e) => {
                      const updated = [...editProduct.wap];
                      updated[index] = {
                        ...updated[index],
                        price: Number(e.target.value),
                      };
                      setEditProduct({ ...editProduct, wap: updated });
                    }}
                    className="border p-2 rounded w-1/2"
                    placeholder="Price"
                  />

                  {editProduct.wap.length > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        const updated = editProduct.wap.filter(
                          (_, i) => i !== index
                        );
                        setEditProduct({ ...editProduct, wap: updated });
                      }}
                      className="text-red-500 text-sm"
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}

              <button
                type="button"
                onClick={() =>
                  setEditProduct({
                    ...editProduct,
                    wap: [...(editProduct.wap || []), { weight: "", price: 0 }],
                  })
                }
                className="text-green-600 text-sm"
              >
                + Add Weight
              </button>
            </div>
            <select
              value={editProduct?.isActive ? "true" : "false"}
              onChange={(e) =>
                setEditProduct(
                  editProduct && {
                    ...editProduct,
                    isActive: e.target.value === "true",
                  }
                )
              }
              className="border p-2 rounded w-full"
            >
              <option value="true">Active</option>
              <option value="false">Inactive</option>
            </select>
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
