'use client'

import Image from "next/image"
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Cartmodel from "@/components/Cartmodel";
export default function Freshners() {
    const [products, setProducts] = useState<any[]>([]);
    const [productsCartModel, setProductsCartModel] = useState<any | null>(null);
    const Router = useRouter();
    useEffect(() => {
        const fetchCollectionsprod = async () => {
            try {


                const res = await fetch('/api/collectionprod?slug=best-selling-products');
                const data = await res.json();

                if (!res.ok) {
                    throw new Error(data.message);
                }
                setProducts(data.products || []);

            } catch (error) {
                console.log(error);
            }
        };
        fetchCollectionsprod();
    }, []);


    return (
        <div>
            <h1 className="text-center text-4xl font-normal mt-10">
                Top Selling
            </h1>

            <div className=" w-full flex justify-center">
                {products.length > 0 ? (
                    <div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                            {products.map((product: any) => (
                                <div key={product._id} className="p-4">
                                    <div className="bg-white rounded-lg hover:shadow-lg transition flex flex-col items-center py-4 px-10">
                                        <div className="relative w-full h-48 rounded-lg overflow-hidden">
                                            <Image
                                                src={
                                                    product?.images?.[0] ||
                                                    "https://th.bing.com/th/id/OIP.AnOD3O01ip6odDpRlksFCgAAAA?w=206&h=180&c=7&r=0&o=7&dpr=1.9&pid=1.7&rm=3"
                                                }
                                                alt={product.title}
                                                fill
                                                className="object-contain"
                                                onClick={() => { Router.push(`/products/${product.slug}`) }}
                                            />
                                        </div>
                                        <h2 className="text-md mt-4 font-medium text-center">
                                            {product.title}
                                        </h2>
                                        <p className="text-green-600 font-bold mt-2">
                                            ₹{product?.wap?.[0]?.price || 0}.00
                                        </p>
                                        <button onClick={() => setProductsCartModel(product)} className="bg-green-600 mt-3 text-white px-4 py-2 rounded hover:bg-green-700 transition">
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="flex items-center justify-center w-full my-5">
                            <button onClick={() => { Router.push(`/collections/best-selling-products`) }} className="px-6 py-2 border border-black hover:bg-green-600 hover:border-none hover:text-white transition">
                                VIEW ALL
                            </button>
                        </div>

                    </div>
                ) : (
                    <div className="text-center py-20 text-gray-500">
                        No products found in this collection.
                    </div>
                )}
            </div>
            {productsCartModel && (
                <Cartmodel
                    product={productsCartModel}
                    onClose={() => setProductsCartModel(null)}
                />
            )}
        </div>

    )
}