'use client'
import { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import decodeToken from "../app/functions/decode";
import { toast } from "react-toastify";
import Image from "next/image";
import { useRouter } from "next/navigation";
export default function Sidecart({ open, setOpen }: { open: boolean, setOpen: (open: boolean) => void }) {
    const [UserData, setUserData] = useState<any>(null);
    const [UserCart, setUserCart] = useState<any[]>([]);
    const Router = useRouter();
    useEffect(() => {
        setUserData(decodeToken());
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

    const handleDelete = async (id: string) => {
        try {
            const res = await fetch(`/api/cart`, {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id }),
            });

            const data = await res.json();

            if (res.ok) {
                toast.success("Item deleted successfully");
                setUserCart(prev => prev.filter((it: any) => it._id !== id));
            } else {
                toast.error(data.message || "Delete failed");
            }
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong");
        }
    };
    const totalAmount = UserCart.reduce((total: number, item: any) => { return total + (item.price * item.quantity); }, 0);

    return (
        <div className={`fixed top-0 right-0 h-full z-50 w-[350px] bg-white shadow-lg transform transition-transform duration-300 ease-in-out ${open ? "translate-x-0" : "translate-x-full"}`}>
            <div className="flex items-center justify-between w-full ">
                <button
                    onClick={() => setOpen(false)}
                    className=" text-xl border border-gray-300 px-2 py-1 font-bold"
                >
                    ✕
                </button>
                <h1 className="ml-4 text-xl font-semibold">Shopping cart</h1>
                <small className="ml-4 text-xl font-semibold border border-gray-300 px-3 py-1">{UserCart.length}</small>

            </div>
            <Marquee speed={150} pauseOnHover gradient={false} className="bg-green-600 text-white py-4">
                <span className="mx-8">🔥 😍 Surprise Gift 🎁 In Every Order!</span>
                <span className="mx-8">🚚🎁 Assured Uphaar on ₹850+ 🎁</span>
                <span className="mx-8">💎 Shop for ₹750+ 🛍, enjoy ₹150 dehydrated fruits 🍎🍍 free!</span>
                <span className="mx-8">COD now available on orders above ₹300 🛒💸</span>
            </Marquee>

            <div>
                {UserCart.length > 0 ? (
                    UserCart.map((items: any) => (
                        <div key={items._id} className="p-2 flex h-30 relative">
                            <p className="absolute top-2 right-5 font-bold cursor-pointer" title="delete" onClick={() => handleDelete(items._id)}>✕</p>
                            <div className="relative w-25  rounded-lg overflow-hidden">
                                <Image
                                    src={
                                        items?.image ||
                                        "https://via.placeholder.com/300"
                                    }
                                    alt={items.title}
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <div className="bg-white  flex flex-col   px-10">
                                <h2 className="text-md  font-medium line-clamp-2">
                                    {items.title}
                                </h2>
                                <p className="text-gray-600 ">
                                    Weight: {items.weight}
                                </p>
                                <p className="text-gray-600 font-bold ">
                                    QTY: {items.quantity}
                                </p>
                                <p className="text-gray-700 font-bold">
                                    ₹{items.price * items.quantity}
                                </p>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="flex justify-center items-center my-40 flex-col">
                        <h1 className="text-center text-xl font-bold mt-4">Your shopping bag is empty</h1>
                        <button className="text-white bg-black py-5 px-8 capitalize text-center mt-4" onClick={() => { Router.push(`/`) }}>go to the shop</button>
                    </div>
                )}
            </div>
            <div className="absolute bottom-0 w-full">
                <div className="flex justify-between px-10 py-2">
                    <h1 className="text-xl">Total:</h1>
                    <div>
                        {UserCart.length > 0 ? (
                            <>
                                <p className="text-green-600 font-semibold">
                                    ₹{totalAmount}
                                </p>
                            </>
                        ) : (
                            <div></div>
                        )}
                    </div>

                </div>
                <div className="flex w-full">
                    <h1 className="px-10 py-5 bg-gray-800 text-white cursor-pointer text-sm w-full hover:bg-green-700" onClick={() => { Router.push(`/cart`) }}>VIEW CART</h1>
                    <h1 className="px-10 py-5 bg-black text-white cursor-pointer text-sm w-full hover:bg-green-700">CHECK OUT</h1>
                </div>
            </div>
        </div>
    )
}