import Link from "next/link";

export default function Filter({ weightOptions, myFilter, selectedWeights, onToggleWeight }: { weightOptions: string[], myFilter: boolean, selectedWeights?: string[], onToggleWeight?: (w: string) => void }) {
    return (

        <>
            <div className={`font-medium text-xl px-8 md:flex md:gap-8 grid grid-cols-2 border border-gray-300 py-8 rounded-lg ${myFilter ? "block" : "hidden"}`}>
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
                    <div className="grid grid-cols-2">
                        {weightOptions.map((weightOption, index) => {
                            const isSelected = selectedWeights?.includes(weightOption);
                            return (
                                <div key={index} className="flex items-center gap-3 mt-3">
                                    <span
                                        onClick={() => onToggleWeight && onToggleWeight(weightOption)}
                                        className={`px-3 py-2 border-[1.3px] text-sm font-bold transition cursor-pointer ${isSelected ? 'bg-green-600 text-white' : 'hover:bg-green-600 hover:text-white'}`}>
                                        {weightOption}
                                    </span>
                                </div>
                            )
                        })}
                    </div>
                </div>
                <div>
                    <h2 className="heading-underl">Price Filter</h2>
                    <div className="text-base font-medium space-y-2 mt-5 cursor-pointer">
                        <p className=" hover:text-green-600">₹50-₹100</p>
                        <p className=" hover:text-green-600">₹100-₹200</p>
                        <p className=" hover:text-green-600">₹201-₹300</p>
                    </div>
                </div>
            </div>
                   
        </>
    )
}

