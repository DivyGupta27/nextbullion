'use client'

import Filter from "@/components/Filter";
import Navbar from "@/components/Navbar"
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, use, useState } from "react";
import Cartmodel from "@/components/Cartmodel";
const options = [
    {title:"Featured",slug:''},
    // {title:"Best Selling",slug:'best_selling'},
    {title:"Alphabetically, A-Z",slug:'a_to_z'},
    {title:"Alphabetically, Z-A",slug:'z_to_a'},
    {title:"Price, low to high",slug:'low_to_high'},
    {title:"Price, high to low",slug:'high_to_low'},
    {title:"Date, new to old",slug:'new_to_old'},
    {title:"Date, old to new",slug:'old_to_new'},
];
export default function CollectionsName({
    params,
}: {
    params: Promise<{ collectionsname: string }>
}) {
    const [selected, setSelected] = useState("Featured");
    const [open, setOpen] = useState(false);
    const [showGrid, setShowGrid] = useState(false);
    const [myGrid, setMyGrid] = useState(4);
    const [myFilter, setMyFilter] = useState(true);
    const [products, setProducts] = useState<any[]>([]);
    const [collection, setCollection] = useState<any>(null);
    const [selectedWeights, setSelectedWeights] = useState<string[]>([]);
    const [productsCartModel, setProductsCartModel] = useState<any | null>(null);
    const { collectionsname } = use(params);
    const weightOptions = ["50g", "100g", "150g", "200g", "350g", "500g"];
    const layout = [2, 3, 4]
    const router = useRouter();
    const searchParams = useSearchParams();
    useEffect(() => {
        const fetchCollectionsprod = async () => {
            try {
                const params = new URLSearchParams();
                params.set("slug", collectionsname);

                const minParam = searchParams.get("min");
                const maxParam = searchParams.get("max");
                const sortByParam = searchParams.get("sort_by");
                const weightsFromSearch = searchParams.getAll("weights");
                const normalizedWeights = weightsFromSearch.flatMap(p => p.split(",").map(w => w.trim()).filter(Boolean));
                
                if (sortByParam) params.set("sort_by", sortByParam);
                if (minParam) params.set("min", minParam);
                if (maxParam) params.set("max", maxParam);
                normalizedWeights.forEach(w => params.append("weights", w));

                const res = await fetch(`/api/collectionprod?${params.toString()}`);
                const data = await res.json();

                if (!res.ok) {
                    throw new Error(data.message);
                }

                setProducts(data.products || []);
                setCollection(data.collection || null);
                setSelectedWeights(normalizedWeights);

            } catch (error) {
                console.log(error);
            }
        };

        fetchCollectionsprod();
    }, [collectionsname, searchParams?.toString()]);
    const handlePriceFilter = (min: number, max: number) => {
        const params = new URLSearchParams(searchParams.toString());

        params.set("min", min.toString());
        params.set("max", max.toString());

        router.push(`?${params.toString()}`);
    };
    const sortBy = (sortby: string) => {
        const params = new URLSearchParams(searchParams.toString());

        params.set("sort_by", sortby.toString());

        router.push(`?${params.toString()}`);
    };

    const toggleWeight = (weight: string) => {
        const params = new URLSearchParams(searchParams.toString());
        const currentList = params.getAll("weights").flatMap(p => p.split(",").map(w => w.trim()).filter(Boolean));
        const idx = currentList.indexOf(weight);
        if (idx >= 0) currentList.splice(idx, 1);
        else currentList.push(weight);

        params.delete("weights");
        currentList.forEach(w => params.append("weights", w));

        if (currentList.length === 0) params.delete("weights");

        router.push(`?${params.toString()}`);
    };
    return (
        <>
            <Navbar />
            {/* <h1>Details about collection: {collectionsname}</h1> */}
            <div className="w-full h-80 relative">
                <Image src={collection?.image || "/assets/Bullion_Offer_01_collection.webp"} alt={collectionsname} width={1000} height={400} className="w-full h-full object-cover " />
                <div className="w-full bg-black/20 z-10 h-80 absolute bottom-0  flex justify-center items-center">
                    <div className="flex flex-col items-center">
                        <h1 className="text-white text-4xl font-bold capitalize">{collectionsname}</h1>
                        <p className="text-white text-m capitalize"><Link href="/">Home</Link>{' > '}{collectionsname}</p>
                    </div>
                </div>
            </div>

            <hr className="text-gray-300" />
            <div className="flex mt-5">
                <div className="lg:w-[50%] font-medium text-xl px-4 lg:pl-30 md:pl-20 lg:py-5 hidden md:block"
                >
                    <div className="flex items-center gap-4">
                        <h1 className="capitalize whitespace-nowrap border-l-3 pl-3 py-1">Categories</h1>
                        <div className="flex-1 h-[1px] bg-gray-300"></div>
                    </div>
                    <div className="space-y-3 mt-5 text-base font-medium cursor-pointer flex flex-col">
                        <Link href="/collections/natural-mukhwas" className="hover:text-green-600">Natural Mukhwas</Link>
                        <Link href="/collections/silver-coated-products" className="hover:text-green-600">Silver Coated Products</Link>
                        <Link href="/collections/dehydrated-fruits" className="hover:text-green-600">Dehydrated Fruits</Link>
                        <Link href="/collections/jelly-candy" className="hover:text-green-600">Jelly & Candy</Link>
                        <Link href="/collections/seeds" className="hover:text-green-600">Seeds</Link>
                        <Link href="/collections/khatta-churan" className="hover:text-green-600">Khatta Churan</Link>
                        <Link href="/collections/khatta-mitha-churan" className="hover:text-green-600">Khatta Mitha Churan</Link>
                    </div>
                    <div className="flex items-center gap-4 mt-5">
                        <h1 className="capitalize whitespace-nowrap border-l-3 pl-3 py-1">Weigth Option</h1>
                        <div className="flex-1 h-[1px] bg-gray-300"></div>
                    </div>
                    <div className="mt-5 text-base font-medium flex flex-wrap gap-3">
                        {weightOptions.map((weightOption, index) => {
                            const isSelected = selectedWeights?.includes(weightOption);

                            return (
                                <span
                                    key={index}
                                    onClick={() => toggleWeight(weightOption)}
                                    className={`px-4 py-2 border-[1.3px] text-sm font-bold transition cursor-pointer
                                        ${isSelected
                                            ? "bg-green-600 text-white border-green-600"
                                            : "border-gray-900 hover:bg-green-600 hover:text-white hover:border-green-600"
                                        }`}
                                >
                                    {weightOption}
                                </span>
                            );
                        })}
                    </div>

                    <div className="mt-5">
                        <h2 className="capitalize whitespace-nowrap border-l-3 pl-3 py-1">Price Filter</h2>
                        <div className="text-base font-medium space-y-2 mt-2 cursor-pointer">
                            <p className="hover:text-green-600" onClick={() => handlePriceFilter(50, 100)}>₹50-₹100</p>
                            <p className="hover:text-green-600" onClick={() => handlePriceFilter(100, 200)}>₹100-₹200</p>
                            <p className="hover:text-green-600" onClick={() => handlePriceFilter(201, 5000)}>₹201-₹5000</p>
                        </div>
                    </div>
                </div>
                <div className="w-full mt-5">
                    <div className="flex justify-between flex-1 px-2">
                        <div className="flex items-center h-10 justify-between mb-5">
                            <h1 className="flex items-center gap-2 border  hover:bg-[#28a745] hover:text-white px-4 py-2" onClick={() => { setMyFilter(!myFilter) }}><i className="fa-solid fa-filter"></i><p className="font-medium ">FILTER</p></h1>
                        </div>
                        <div className="h-10 flex  gap-3 mr-1 ">
                            <div className="flex gap-1 ">
                                <div className={!showGrid ? "hidden" : "flex gap-1"}>
                                    {layout.map((layoutNum, index) => (
                                        <div key={index} className={`flex items-center md:block hidden justify-center border px-3 py-2 hover:bg-black hover:text-white ${myGrid === layoutNum ? 'bg-black text-white' : ''}`} onClick={() => { setMyGrid(layoutNum) }}>
                                            {layoutNum}
                                        </div>
                                    ))}
                                </div>
                                <div className="flex items-center justify-center border px-2 py-2 hidden md:block" onClick={() => setShowGrid(!showGrid)}><i className="fa-solid fa-grip-vertical"></i></div>
                            </div>
                            <div className="flex items-center h-10 justify-between border px-4 py-2 relative">
                                <button
                                    onClick={() => setOpen(!open)}
                                    className="w-full flex items-center justify-between px-2 py-1 bg-white"
                                >
                                    <span className="text-lg font-medium truncate">{selected}</span>
                                    <i className={`transition-transform duration-300 fa-solid fa-chevron-down ${open ? "rotate-180" : ""}`}></i>
                                </button>

                                {open && (
                                    <div className="absolute left-0 top-full  w-full border border-gray-200 bg-white shadow-md z-50">
                                        {options.map((option, index) => (
                                            <div  key={index} onClick={() => { setSelected(option.title); setOpen(false);sortBy(option.slug)}}
                                                className={`px-4 py-1 cursor-pointer text-sm transition ${selected === option.title ? "bg-[#6c757d] text-white" : "hover:bg-[#6c757d] hover:text-white"}`}>
                                                {option.title}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                    <div >
                        <Filter weightOptions={weightOptions} myFilter={myFilter} selectedWeights={selectedWeights} onToggleWeight={toggleWeight} handlePriceFilter={handlePriceFilter} />
                    </div>
                    <div className={"relative transform transition-transform duration-300 ease-in-out bg-white " + (myFilter ? "md:-translate-y-80" : "translate-y-0")}>
                        {products.length > 0 ? (
                            <div className={`grid gap-4 p-4 ${myGrid === 4 ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4" : myGrid === 3 ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3" : "grid-cols-1 sm:grid-cols-2"}`}>
                                {products.map((product: any) => (
                                    <div key={product._id} className="bg-white p-4 rounded-lg hover:shadow-lg transition flex flex-col items-center">
                                        <div className="relative w-full h-44 md:h-48 overflow-hidden cursor-pointer" onClick={() => router.push(`${collectionsname}/products/${product.slug}`)}>
                                            <Image src={product.images[0] || "https://via.placeholder.com/300"} alt={product.title} fill className="object-contain" />
                                        </div>
                                        <h2 className="text-sm md:text-base mt-3" style={{ fontWeight: 550 }}>{product.title}</h2>
                                        <p className="text-green-600 font-bold mt-2">₹{product.wap?.[0]?.price}.00</p>
                                        <div className="mt-3">
                                            <button onClick={() => setProductsCartModel(product)} className="w-full bg-green-600 text-white py-2 px-4 rounded font-semibold">Add to cart</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center h-screen py-20 text-gray-500">No products found in this collection.</div>
                        )}
                    </div>
                </div >
            </div >
            {productsCartModel && (
                <Cartmodel
                    product={productsCartModel}
                    onClose={() => setProductsCartModel(null)}
                />
            )}
        </>
    );
}
