'use client'
import { useRouter } from "next/navigation";
export default function Grid() {
    const Router=useRouter();
    return (
        <>
            <div className="container md:mx-auto px-auto mx-4 py-12 md:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 auto-rows-[250px]">

                    {/* Candy (Small) */}
                    <div className="relative overflow-hidden" onClick={()=>{Router.push(`/collections/jelly-and-candy`)}}>
                        <img
                            src="https://bullionmukhwas.com/cdn/shop/files/orange.png?v=1734014278"
                            className="w-full h-full object-cover"
                            alt="Candy"
                        />
                        <div className="absolute bottom-6 left-6 text-white">
                            <h2 className="text-xl font-semibold">Candy</h2>
                            <p className="text-sm mt-1">SHOP NOW</p>
                        </div>
                    </div>

                    {/* Sonff & Supari (Tall) */}
                    <div className="relative overflow-hidden md:row-span-2" onClick={()=>{Router.push(`/collections/sonff-supari-mixtures`)}}>
                        <img
                            src="https://bullionmukhwas.com/cdn/shop/files/Banner-3.png?v=1734014414"
                            className="w-full h-full object-cover"
                            alt="Sonff"
                        />
                        <div className="absolute bottom-6 left-6 text-white">
                            <h2 className="text-xl font-semibold">Sonff & Supari Mixtures</h2>
                            <p className="text-sm mt-1">SHOP NOW</p>
                        </div>
                    </div>

                    {/* Pan & Gulkand (Tall) */}
                    <div className="relative overflow-hidden md:row-span-2" onClick={()=>{Router.push(`/collections/pan-gulkand-mixtures`)}}>
                        <img
                            src="https://bullionmukhwas.com/cdn/shop/files/Untitled-3_bec766e7-4513-41ce-8b6b-82a09760e8f5.png?v=1734012198"
                            className="w-full h-full object-cover"
                            alt="Pan"
                        />
                        <div className="absolute bottom-6 left-6 text-white">
                            <h2 className="text-xl font-semibold">Pan & Gulkand</h2>
                            <p className="text-sm mt-1">SHOP NOW</p>
                        </div>
                    </div>

                    {/* Dehydrated Fruits (Small) */}
                    <div className="relative overflow-hidden" onClick={()=>{Router.push(`/collections/dehydrated-fruits`)}}>
                        <img
                            src="https://bullionmukhwas.com/cdn/shop/files/Untitled-1_2136240a-6cdc-4d9d-beb5-628bbd227bca.png?v=1734012295"
                            className="w-full h-full object-cover"
                            alt="Fruits"
                        />
                        <div className="absolute bottom-6 left-6 text-white">
                            <h2 className="text-xl font-semibold">Dehydrated Fruits</h2>
                            <p className="text-sm mt-1">SHOP NOW</p>
                        </div>
                    </div>

                </div>

                {/* Button */}
                <div className="flex justify-center mt-10"  onClick={()=>{Router.push(`/collections`)}}>
                    <button className="border px-8 py-3 text-sm tracking-wide hover:bg-black hover:text-white transition">
                        SHOP ALL CATEGORIES
                    </button>
                </div>
            </div>

        </>
    )
}