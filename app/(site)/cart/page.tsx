'use client'
// import decodeToken from "@/app/functions/decode";
import Navbar from "@/components/Navbar";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import { toast } from "react-toastify";

type FormData = {
    name: string;
    email: string;
    subject: string;
};
export default function Contact() {
    const [UserData, setUserData] = useState<any>(null);
    const [UserCart, setUserCart] = useState<any[]>([]);
    const Router = useRouter();
    useEffect(() => {
            fetch("/api/auth/me")
      .then(res => res.json())
      .then(data => setUserData(data.user));
        // setUserData(decodeToken());
    }, []);
    useEffect(() => {
        const fetchCarts = async () => {
            try {
                if (!UserData?.id) return;

                const res = await fetch(`/api/cart?user_id=${UserData.id}`);

                const dataRes = await res.json();

                if (!res.ok) {
                    throw new Error(dataRes.message);
                }
                setUserCart(Array.isArray(dataRes) ? dataRes : dataRes?.usercart ?? []);
            } catch (error) {
                console.error(error);
                toast.error("Something went wrong");
            }
        };

        fetchCarts();
    }, [UserData]);

    const handleRemove = async (id: string) => {
        try {
            setUserCart(prev => prev.filter(p => p._id !== id));

            const res = await fetch('/api/cart', {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id }),
            });

            const data = await res.json();
            if (!res.ok) {
                toast.error(data.message || 'Remove failed');
                const r = await fetch(`/api/cart?user_id=${UserData.id}`);
                const dr = await r.json();
                setUserCart(Array.isArray(dr) ? dr : dr?.usercart ?? []);
            } else {
                toast.success('Item removed');
            }
        } catch (err) {
            console.error(err);
            toast.error('Something went wrong');
        }
    };

    const updateQuantity = async (id: string, newQty: number) => {
        if (newQty < 1) return;
        try {
            // optimistic
            setUserCart(prev => prev.map(p => p._id === id ? { ...p, quantity: newQty } : p));

            const res = await fetch('/api/cart', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id, quantity: newQty }),
            });

            const data = await res.json();
            if (!res.ok) {
                toast.error(data.message || 'Update failed');
                // revert by refetch
                const r = await fetch(`/api/cart?user_id=${UserData.id}`);
                const dr = await r.json();
                setUserCart(Array.isArray(dr) ? dr : dr?.usercart ?? []);
            }
        } catch (err) {
            console.error(err);
            toast.error('Something went wrong');
        }
    };

    return (
        <>
            <Navbar />
            <Marquee speed={150} pauseOnHover gradient={false} className="bg-green-600 text-white py-4">
                <span className="mx-8">🔥 😍 Surprise Gift 🎁 In Every Order!</span>
                <span className="mx-8">🚚🎁 Assured Uphaar on ₹850+ 🎁</span>
                <span className="mx-8">💎 Shop for ₹750+ 🛍, enjoy ₹150 dehydrated fruits 🍎🍍 free!</span>
                <span className="mx-8">COD now available on orders above ₹300 🛒💸</span>
            </Marquee>
            <div className="flex justify-center items-center flex-col">
                <h1 className="text-3xl font-semibold my-4">Cart</h1>
                <div className="w-full max-w-5xl bg-white shadow-sm m-4">

                    {/* Mobile list */}
                    <div className="md:hidden p-4">
                        {UserCart.length === 0 && (
                            <div className="text-center py-10 text-gray-500">Your cart is empty</div>
                        )}

                        {UserCart.map((item: any) => (
                            <div key={item._id} className="flex items-start gap-4 bg-white  p-4 mb-4 border border-gray-300">
                                <div className="relative w-20 h-20 flex-shrink-0">
                                    <Image src={item.image} alt={item.title} fill className="object-contain rounded" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="font-medium text-base">{item.title}</p>
                                            <p className="text-gray-500 text-sm mt-1">{item.weight}</p>
                                        </div>
                                        <button className="text-black text-sm font-semibold hover:text-green-600" onClick={() => handleRemove(item._id)}>✕</button>
                                    </div>

                                    {/* <div className="mt-3 flex items-center justify-between"> */}
                                    <div className="flex border-2 w-fit overflow-hidden mt-2">
                                        <div className="px-4 py-1 flex items-center justify-center text-lg min-w-[50px]">{item.quantity}</div>
                                        <div className="flex flex-col border-l">
                                            <button onClick={() => updateQuantity(item._id, item.quantity + 1)} className="px-4 py-0 border-b hover:bg-gray-100 transition" aria-label="increment">+</button>
                                            <button onClick={() => updateQuantity(item._id, item.quantity > 1 ? item.quantity - 1 : 1)} className="px-4 py-0 hover:bg-gray-100 transition" aria-label="decrement">−</button>
                                        </div>
                                    </div>
                                    {/* </div> */}

                                    <div className="mt-2 text-gray-700 font-medium">Total: ₹{item.price * item.quantity}.00</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Desktop table */}
                    <div className="hidden md:block border border-gray-200">
                        <table className="w-full border-collapse mx-auto">
                            <thead className="bg-gray-100 uppercase tracking-widest text-sm">
                                <tr className="text-gray-700">
                                    <th className="px-8 py-5 text-left border-b">Product Name</th>
                                    <th className="px-6 py-5 text-center border-b">Price</th>
                                    <th className="px-6 py-5 text-center border-b">Quantity</th>
                                    <th className="px-6 py-5 text-center border-b">Total</th>
                                    <th className="px-6 py-5 border-b"></th>
                                </tr>
                            </thead>
                            <tbody>
                                {UserCart.map((item: any) => (
                                    <tr key={item._id}>
                                        <td className="px-8 py-8">
                                            <div className="flex items-center gap-6">
                                                <div className="relative w-20 h-20">
                                                    <Image src={item.image} alt={item.title} fill className="object-contain" />
                                                </div>
                                                <div>
                                                    <p className="font-medium text-lg">{item.title}</p>
                                                    <p className="text-gray-500 text-sm mt-1">{item.weight}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="text-center text-gray-500">₹{item.price}.00</td>
                                        <td className="text-center">
                                            <div className="flex border-2 w-fit overflow-hidden mx-auto">
                                                <div className="px-4 py-1 flex items-center justify-center text-lg min-w-[50px]">{item.quantity}</div>
                                                <div className="flex flex-col border-l">
                                                    <button onClick={() => updateQuantity(item._id, item.quantity + 1)} className="px-4 py-0 border-b hover:bg-gray-100 transition" aria-label="increment">+</button>
                                                    <button onClick={() => updateQuantity(item._id, item.quantity > 1 ? item.quantity - 1 : 1)} className="px-4 py-0 hover:bg-gray-100 transition" aria-label="decrement">−</button>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="text-center text-gray-500 font-medium">₹{item.price * item.quantity}.00</td>
                                        <td className="text-center"><button className="text-black text-xs font-semibold hover:text-green-600" onClick={() => handleRemove(item._id)}>✕ Remove</button></td>
                                    </tr>
                                ))}

                                {UserCart.length == 0 && (
                                    <tr>
                                        <td className="px-8 py-8" colSpan={5}>Your cart is empty</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="w-full max-w-5xl mx-4">
                    <div className="border border-gray-200 rounded bg-white">
                        <div className="p-5">
                            <h1 className="text-sm font-medium mb-2">CART TOTALS</h1>
                            <hr className="text-gray-300" />
                            <div className="flex flex-col md:flex-row md:justify-between md:items-center py-5 gap-3">
                                <h1 className="text-base">Total</h1>
                                <span className="font-semibold text-lg">₹{UserCart.reduce((s, it) => s + (it.price * it.quantity), 0)}.00</span>
                            </div>
                            <p className="mb-5">Discount will be applied on checkout</p>
                            {UserCart.length>0 && UserData.id ?(
                                <Link href={'/checkout'} className="w-full md:w-60 bg-green-600 hover:bg-green-700 text-white py-4 px-4 mt-3 uppercase">Proceed to Checkout</Link>
                            ):(
                                <button onClick={()=>toast.error('add atleast one item')} className="w-full md:w-60 bg-green-600 hover:bg-green-700 text-white py-4 px-4 mt-3 uppercase">Proceed to Checkout</button>
                            )}
                        </div>
                    </div>
                </div>

            </div>
        </>


    )
}