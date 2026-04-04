"use client";
import { FormEvent, useEffect, useState } from "react";
import Image from "next/image";
import { toast } from "react-toastify";
// import decodeToken from "../app/functions/decode";
import { useRouter } from "next/navigation";

export default function ProductModal({ product, onClose }: any) {
    const [qty, setQty] = useState(1);
    const [selectedWeight, setSelectedWeight] = useState(product?.wap?.[0]?.weight);
    const [loading, setLoading] = useState(false);
    const [data, setUserData] = useState<any>(null);

    useEffect(() => {
        if (product?.wap?.length) {
            setSelectedWeight(product.wap[0].weight);
        }
    }, [product]);
    useEffect(() => {
        fetch("/api/auth/me")
            .then(res => res.json())
            .then(data => setUserData(data.user));
        // setUserData(decodeToken());
    }, []);
    useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
        document.body.style.overflow = "auto";
    };
}, []);

    const selectedPrice = product?.wap?.find((item: any) => item.weight === selectedWeight)?.price || 0;
    const SubmitCart = async (e?: FormEvent) => {
        if (e && typeof (e as FormEvent).preventDefault === 'function') (e as FormEvent).preventDefault();
        if (!data?.id && !data?.user_id) {
            toast.error("Please login first");
            setLoading(false);
            return;
        }
        if (!selectedWeight) {
            toast.error("Please select weight");
            return;
        }

        setLoading(true);
        try {
            const body = {
                user_id: data?.id || data?.user_id || '',
                email: data?.email || '',
                product_id: product?._id || '',
                title: product?.title || '',
                price: selectedPrice,
                quantity: qty,
                weight: selectedWeight,
                image: product?.images?.[0] || '',
            };

            const res = await fetch("/api/cart", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(body),
            });

            const dataRes = await res.json();

            if (!res.ok) {
                throw new Error(dataRes.message || "Failed to submit");
            }

            toast.success("Added to cart")
            window.dispatchEvent(new Event('cartUpdated'));
            onClose()
            setLoading(false);
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong");
            setLoading(false);
        }
    };

    return (
        <div>
            <div className="fixed inset-0 bg-black/50 z-100 flex items-center justify-center px-4 overflow-scroll">
                <div className="bg-white w-full max-w-3xl  relative p-5 grid grid-cols-1 md:grid-cols-2 gap-10 my-auto">

                    <button onClick={onClose} className="absolute text-white top-2 right-2 md:top-0 md:-right-10 text-2xl font-bold bg-black/50 rounded-[100%] py-1 px-2 z-10">✕</button>
                    <div>
                        <div className="relative w-full h-50 md:h-[300px]">
                            <Image
                                src={product?.images?.[0]}
                                alt={product?.title}
                                fill
                                className="object-contain"
                            />
                        </div>

                        <div className="flex gap-4 mt-6">
                            {product?.images?.map((img: string, i: number) => (
                                <div key={i} className="relative w-20 h-20 border">
                                    <Image
                                        src={img}
                                        alt="thumb"
                                        fill
                                        className="object-contain"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                    <div>
                        <h2 className="text-3xl font-semibold">{product?.title}</h2>
                        <p className="text-xl mt-3 text-gray-700 ">₹{selectedPrice}.00</p>
                        <hr className="my-6" />
                        <p className="text-gray-600 leading-relaxed line-clamp-3">{product?.description}</p>

                        <div className="mt-8 flex gap-5 items-center ">
                            <p className="font-semibold tracking-wide mb-3 border-b w-fit pb-1">WEIGHT</p>
                            <div className="flex gap-4">
                                {product?.wap?.map((item: any) => (
                                    <button
                                        key={item._id}
                                        onClick={() => setSelectedWeight(item.weight)}
                                        className={`px-4 py-2 border ${selectedWeight === item.weight
                                            ? "bg-black text-white"
                                            : "bg-white text-gray-700"
                                            }`}
                                    >
                                        {item.weight}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="flex items-center gap-6 mt-8">
                            <div className="flex border-2 w-fit">
                                <div className="px-4 py-0 flex items-center justify-center text-lg">{qty}</div>
                                <div className="flex flex-col border-l">
                                    <button onClick={() => setQty(qty + 1)} className="px-4 py-0 border-b hover:bg-gray-100">+</button>
                                    <button onClick={() => setQty(qty > 1 ? qty - 1 : 1)} className="px-2 py-0 hover:bg-gray-100">−</button>
                                </div>
                            </div>
                            <button onClick={(e) => SubmitCart(e)} disabled={loading} className="bg-green-600 disabled:opacity-60 text-white px-10 py-4 tracking-widest hover:bg-green-700 transition">
                                {loading ? 'ADDING...' : 'ADD TO CART'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
