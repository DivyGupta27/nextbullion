'use client'

import { use, useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Marquee from "react-fast-marquee";
import Image from "next/image";
import { useRouter } from "next/navigation";
// import decodeToken from "@/app/functions/decode";
import { toast } from "react-toastify";
import Link from "next/link";
import ImageMagnifier from "@/components/ImageMagnifier";

type WAP = {
    weight: string;
    price: number;
    _id: string;
};

type Product = {
    _id: string;
    title: string;
    description: string;
    images: string[];
    slug: string;
    wap: WAP[];
};

export default function ProductName({
    params,
}: {
    params: Promise<{
        collectionsname: string;
        productsname: string;
    }>;
}) {

    const { productsname, collectionsname } = use(params);
    const router = useRouter();
    const [product, setProduct] = useState<Product | null>(null);
    const [selectedImage, setSelectedImage] = useState<string>("");
    const [qty, setQty] = useState(1);
    const [selectedWeight, setSelectedWeight] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [userData, setUserData] = useState<any>(null);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await fetch(`/api/productdata?slug=${productsname}`);
                const data = await res.json();

                if (!res.ok) throw new Error(data.message);

                setProduct(data.products);
                setSelectedImage(data.products?.images?.[0] || "");
                setSelectedWeight(data.products?.wap?.[0]?.weight || null);

            } catch (error) {
                console.log(error);
            }
        };

        fetchProduct();
    }, [productsname]);

    useEffect(() => {
            fetch("/api/auth/me")
      .then(res => res.json())
      .then(data => setUserData(data.user));
        // setUserData(decodeToken());
    }, []);

    if (!product) {
        return (
            <>
                <Navbar />
                <div className="text-center py-20">Loading product...</div>
            </>
        );
    }

    const selectedPrice = product.wap?.find((w) => w.weight === selectedWeight)?.price || product.wap?.[0]?.price || 0;

    return (
        <>
            <Navbar />

            <Marquee speed={150} pauseOnHover gradient={false} className="bg-green-600 text-white py-4">
                <span className="mx-8">🔥 😍 Surprise Gift 🎁 In Every Order!</span>
                <span className="mx-8">🚚🎁 Assured Uphaar on ₹850+ 🎁</span>
                <span className="mx-8">💎 Shop for ₹750+ 🛍, enjoy ₹150 dehydrated fruits 🍎🍍 free!</span>
                <span className="mx-8">COD now available on orders above ₹300 🛒💸</span>
            </Marquee>

            <div className="flex items-center gap-2 text-sm p-4 bg-gray-100">
                <span onClick={() => router.push('/')} className="hover:text-green-600 cursor-pointer">
                    Home
                </span>

                <span>{'>'}</span>

                <span onClick={() => router.push(`/collections/${collectionsname}`)} className="hover:text-green-600 cursor-pointer capitalize">
                    {collectionsname}
                </span>

                <span>{'>'}</span>

                <span className="text-gray-500 font-medium capitalize">
                    {productsname}
                </span>
            </div>
            <div className="bg-gray-100 py-12">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16">
                    <div className="flex flex-col gap-4">
                        <div className="w-full bg-white flex gap-6">

                            <div className="hidden md:flex flex-col gap-4 bg-gray-100">
                                {product.images.map((img, i) => (
                                    <div
                                        key={i}
                                        onClick={() => setSelectedImage(img)}
                                        className={`relative w-24 h-24 cursor-pointer border overflow-hidden
                                        ${selectedImage === img ? "border-black" : "border-gray-300"}`}>
                                        <Image
                                            src={img}
                                            alt={`thumb-${i}`}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                ))}
                            </div>

                            <div className="relative w-full aspect-square bg-gray-100">
                                <ImageMagnifier src={selectedImage} />

                                {/* <Image
                                    src={selectedImage}
                                    alt={product.title}
                                    fill
                                    className="object-contain"
                                    priority
                                /> */}
                            </div>

                        </div>
                        <div className="md:hidden mt-3">
                            <div className="flex gap-3 overflow-x-auto pb-2">
                                {product.images.map((img, i) => (
                                    <div key={i} onClick={() => setSelectedImage(img)} className={`relative w-20 h-20 flex-shrink-0 cursor-pointer border ${selectedImage === img ? "border-black" : "border-gray-300"}`}>
                                        <Image src={img} alt={`thumb-${i}`} fill className="object-cover" />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Desktop thumbnails (vertical) */}
                        {/* <div className="hidden md:flex md:flex-col md:gap-4">
                            {product.images.map((img, i) => (
                                <div key={i} onClick={() => setSelectedImage(img)} className={`relative w-20 h-20 cursor-pointer border ${selectedImage === img ? "border-black" : "border-gray-300"}`}>
                                    <Image src={img} alt={`thumb-${i}`} fill className="object-cover" />
                                </div>
                            ))}
                        </div> */}
                    </div>

                    <div className="space-y-6">

                        <div>
                            <h1 className="text-2xl font-medium">
                                {product.title}
                            </h1>

                            <p className="text-green-600 text-xl mt-2 font-medium">
                                ₹{selectedPrice.toLocaleString("en-IN")}.00
                            </p>
                        </div>

                        <hr />

                        <p className="text-gray-600 leading-relaxed">
                            {product.description}
                        </p>
                        <div className="mt-4">
                            <p className="font-semibold tracking-wide mb-3 border-b w-fit pb-1">WEIGHT</p>
                            <div className="flex gap-3 mt-2">
                                {product.wap?.map((item) => (
                                    <button
                                        key={item._id}
                                        onClick={() => setSelectedWeight(item.weight)}
                                        className={`px-4 py-2 border ${selectedWeight === item.weight ? "bg-black text-white" : "bg-white text-gray-700"}`}
                                    >
                                        {item.weight}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>

                        </div>
                        <div className="flex items-center gap-6 mt-6">

                            <div className="flex border-2 w-fit">
                                <div className="px-6 py-3 flex items-center justify-center text-lg">
                                    {qty}
                                </div>
                                <div className="flex flex-col border-l">
                                    <button
                                        onClick={() => setQty(qty + 1)}
                                        className="px-4 py-1 border-b hover:bg-gray-100"
                                    >
                                        +
                                    </button>
                                    <button
                                        onClick={() => setQty(qty > 1 ? qty - 1 : 1)}
                                        className="px-4 py-1 hover:bg-gray-100"
                                    >
                                        −
                                    </button>
                                </div>
                            </div>

                            <button onClick={async () => {
                                if (!userData?.id && !userData?.user_id) {
                                    toast.error("Please login first");
                                    return;
                                }
                                if (!selectedWeight) {
                                    toast.error("Please select weight");
                                    return;
                                }
                                setLoading(true);
                                try {
                                    const body = {
                                        user_id: userData?.id || userData?.user_id || "",
                                        email: userData?.email || "",
                                        product_id: product._id,
                                        title: product.title,
                                        price: selectedPrice,
                                        quantity: qty,
                                        weight: selectedWeight,
                                        image: product.images?.[0] || "",
                                    };

                                    const res = await fetch('/api/cart', {
                                        method: 'POST',
                                        headers: { 'Content-Type': 'application/json' },
                                        body: JSON.stringify(body),
                                    });

                                    const data = await res.json();

                                    if (!res.ok) throw new Error(data.message || 'Failed to add to cart');

                                    toast.success('Added to cart');
                                    window.dispatchEvent(new Event('cartUpdated'));
                                } catch (err) {
                                    console.error(err);
                                    toast.error('Something went wrong');
                                } finally {
                                    setLoading(false);
                                }
                            }} className="bg-green-600 disabled:opacity-60 text-white px-3 md:px-10 py-4 font-semibold tracking-widest hover:bg-green-700 transition">
                                {loading ? 'ADDING...' : 'ADD TO CART'}
                            </button>
                        </div>
                        <Link href={'/checkout'} onClick={async () => {
                                if (!userData?.id && !userData?.user_id) {
                                    toast.error("Please login first");
                                    return;
                                }
                                if (!selectedWeight) {
                                    toast.error("Please select weight");
                                    return;
                                }
                                setLoading(true);
                                try {
                                    const body = {
                                        user_id: userData?.id || userData?.user_id || "",
                                        email: userData?.email || "",
                                        product_id: product._id,
                                        title: product.title,
                                        price: selectedPrice,
                                        quantity: qty,
                                        weight: selectedWeight,
                                        image: product.images?.[0] || "",
                                    };

                                    const res = await fetch('/api/cart', {
                                        method: 'POST',
                                        headers: { 'Content-Type': 'application/json' },
                                        body: JSON.stringify(body),
                                    });

                                    const data = await res.json();

                                    if (!res.ok) throw new Error(data.message || 'Failed to add to cart');

                                    toast.success('Added to cart');
                                    window.dispatchEvent(new Event('cartUpdated'));
                                } catch (err) {
                                    console.error(err);
                                    toast.error('Something went wrong');
                                } finally {
                                    setLoading(false);
                                }
                           }} className="w-[60%] bg-black text-white p-4 font-semibold tracking-widest hover:opacity-90 transition">
                            BUY IT NOW
                        </Link>


                        <div className="bg-gray-100 p-4 rounded text-sm">
                            🚚 Estimated Delivery : Feb 17 - Feb 19
                        </div>

                        <div className="text-sm">
                            <span className="font-semibold">Categories :</span>{" "}
                            <span className="text-gray-600">{collectionsname}</span>
                        </div>

                    </div>

                </div>
            </div>
        </>
    );
}
