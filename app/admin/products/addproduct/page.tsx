'use client';

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { toast } from "react-toastify";

type FormData = {
    title: string;
    price: number;
    category: string;
    description: string;
    images?: string | File[];
};
type CollectionType = {
    _id: string;
    title: string;
};

export default function AdminProducts() {
    const [images, setImages] = useState<string[]>([]);
    const [preview, setPreview] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const [collectionstype, setCollectionstype] = useState<CollectionType[]>([]);
    const [formData, setFormData] = useState<FormData>({
        title: "",
        price: 0,
        category: "",
        description: "",
    });

    /* ---------------- Images ---------------- */
    const handleImages = async (e: ChangeEvent<HTMLInputElement>) => {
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

                setImages(prev => [...prev, data.url]);
                setPreview(prev => [...prev, URL.createObjectURL(file)]);
            };

            reader.readAsDataURL(file);
        }
    };

    const fetchCollections = async () => {
        try {
            const res = await fetch("/api/collection");
            const data = await res.json();
            const titlesOnly = (data.collections || []).map((item: any) => ({
                _id: item._id,
                title: item.title,
            }));
            setCollectionstype(titlesOnly);
        } catch (error) {
            console.error("Fetch error:", error);
        }
    };

    useEffect(() => {
        fetchCollections();
    }, []);
    // cleanup preview URLs
    useEffect(() => {
        return () => {
            preview.forEach(url => URL.revokeObjectURL(url));
        };
    }, [preview]);

    /* ---------------- Inputs ---------------- */
    const handleChange = (
        e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: name === "price" ? Number(value) : value,
        }));
    };

    /* ---------------- Submit ---------------- */
    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch("/api/product/postproduct", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    ...formData,
                    images,
                }),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.message);

            toast.success("Product added successfully");
            router.push("/admin/products");

        } catch (error) {
            toast.error("Failed to add product");
        } finally {
            setLoading(false);
        }
    };


    return (
        <div className="max-w-6xl mx-auto space-y-10">

            {/* Header */}
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold">Add Product</h1>
                <Link href="/admin/products" className="text-sm text-gray-600 hover:underline">
                    View All Products
                </Link>
            </div>

            {/* Form */}
            <form
                onSubmit={handleSubmit}
                className="bg-white rounded-xl shadow p-8 grid grid-cols-1 md:grid-cols-2 gap-10"
            >

                {/* Images */}
                <div className="space-y-6">
                    <h2 className="font-semibold text-lg">Product Images</h2>

                    <label className="border-2 border-dashed rounded-xl h-52 flex flex-col items-center justify-center cursor-pointer hover:border-green-600 transition">
                        <i className="fa-solid fa-cloud-arrow-up text-3xl text-gray-400"></i>
                        <p className="text-sm text-gray-500 mt-2">Click to upload images</p>
                        <input
                            type="file"
                            multiple
                            accept="image/*"
                            className="hidden"
                            onChange={handleImages}
                        />
                    </label>

                    {preview.length > 0 && (
                        <div className="grid grid-cols-4 gap-3">
                            {preview.map((src, i) => (
                                <div key={i} className="relative h-24 rounded overflow-hidden border">
                                    <Image src={src} alt="Preview" fill className="object-cover" />
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Product Info */}
                <div className="space-y-6">

                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Product Title"
                        className="w-full border rounded-lg px-4 py-2 focus:border-green-600 outline-none"
                        required
                    />

                    <div className="grid grid-cols-2 gap-4">
                        <input
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            placeholder="Price ₹"
                            className="w-full border rounded-lg px-4 py-2 focus:border-green-600 outline-none"
                            required
                        />

                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            className="w-full border rounded-lg px-4 py-2 focus:border-green-600 outline-none"
                            required
                        >
                            <option value="">Select Collection</option>
                            {collectionstype.map((col) => (
                                <option key={col._id} value={col.title}>
                                    {col.title}
                                </option>
                            ))}
                        </select>
                    </div>

                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows={5}
                        placeholder="Product description"
                        className="w-full border rounded-lg px-4 py-2 focus:border-green-600 outline-none"
                        required
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 disabled:opacity-60"
                    >
                        {loading ? "Saving..." : "Save Product"}
                    </button>
                </div>
            </form>
        </div>
    );
}
