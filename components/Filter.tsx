import Link from "next/link";

export default function Filter({ weightOptions, myFilter, selectedWeights, onToggleWeight, handlePriceFilter }: { weightOptions: string[], handlePriceFilter?: (min: number, max: number) => void, myFilter: boolean, selectedWeights?: string[], onToggleWeight?: (w: string) => void }) {
    return (

        <>
            <div className={`font-medium text-xl px-8 md:flex md:gap-8 grid sm:grid-cols-1 border border-gray-300 py-8 ${myFilter ? "block" : "hidden"}`}>
                <div className="">
                    <h2 className="heading-underl">Categories</h2>
                    <div className="space-y-2 mt-5 text-sm font-medium cursor-pointer flex flex-col">
                        <Link href="/collections/natural-mukhwas" className=" hover:text-green-600">Natural Mukhwas</Link>
                        <Link href="/collections/silver-coated-products" className=" hover:text-green-600">Silver Coated Products</Link>
                        <Link href="/collections/dehydrated-fruits" className=" hover:text-green-600">Dehydrated Fruits</Link>
                        <Link href="/collections/jelly-candy" className=" hover:text-green-600">Jelly & Candy</Link>
                        <Link href="/collections/seeds" className=" hover:text-green-600">Seeds</Link>
                        <Link href="/collections/khatta-churan" className=" hover:text-green-600">Khatta Churan</Link>
                        <Link href="/collections/khatta-mitha-churan">Khatta Mitha Churan</Link>
                    </div>
                </div>
                <div className="">
                    <h2 className="heading-underl">Weight Option</h2>
                    <div className="flex flex-wrap gap-4 mt-4">
                        {weightOptions.map((weightOption, index) => {
                            const isSelected = selectedWeights?.includes(weightOption);

                            return (
                                <span
                                    key={index}
                                    onClick={() => onToggleWeight && onToggleWeight(weightOption)}
                                    className={`px-4 py-2 border text-sm font-semibold transition cursor-pointer 
                                        ${isSelected
                                            ? "bg-green-600 text-white border-green-600"
                                            : "border-black hover:bg-green-600 hover:text-white hover:border-green-600"
                                        }`}
                                >
                                    {weightOption}
                                </span>
                            );
                        })}
                    </div>

                </div>
                <div>
                    <h2 className="heading-underl">Price Filter</h2>
                    <div className="text-base font-medium space-y-2 mt-5 cursor-pointer">
                        <p onClick={() => handlePriceFilter?.(50, 100)} className=" hover:text-green-600">₹50-₹100</p>
                        <p onClick={() => handlePriceFilter?.(100, 200)} className=" hover:text-green-600">₹100-₹200</p>
                        <p onClick={() => handlePriceFilter?.(201, 5000)} className=" hover:text-green-600">₹201-₹5000</p>
                    </div>
                </div>
            </div>

        </>
    )
}

