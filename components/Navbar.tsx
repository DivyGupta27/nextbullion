
import Image from "next/image";
import Link from "next/link";


export default function Navbar() {
    return (
        <div className="z-50 w-full border-b border-white/10 mb-5">
            <div className="container mx-auto h-16 md:h-20 flex items-center justify-between px-4">
                <div className="flex md:hidden items-center gap-8 origin-top-right">
                    <div><i className="fa-solid fa-bars-staggered"></i></div>
                </div>
                <div className="flex items-center">
                    <Link href="/" className="block">
                        <Image src="/assets/bullion_logo.webp" width={200} height={100} alt="Bullion Logo"  />
                    </Link>
                </div>

                <nav className="hidden md:flex items-center gap-8 justify-center">
                    <Link href="/" className="text-lg md:text-lg font-semibold heading-underlined transition-transform duration-500 ease-in-out hover:scale-105 hover:text-[#07a007]">Home</Link>
                    <Link href="/categories" className=" text-lg md:text-lg font-semibold heading-underlined transition-transform duration-300 ease-in-out hover:scale-105 hover:text-[#07a007]">All Categories</Link>
                    <Link href="/uphaar" className="font-semibold text-lg md:text-lg heading-underlined transition-transform duration-300 ease-in-out hover:scale-105 hover:text-[#07a007]">Uphaar</Link>
                    <Link href="/aboutus" className="font-semibold text-xl md:text-lg heading-underlined transition-transform duration-300 ease-in-out hover:scale-105 hover:text-[#07a007]">About Us</Link>
                    <Link href="/contact" className="font-semibold text-xl md:text-lg heading-underlined transition-transform duration-300 ease-in-out hover:scale-105 hover:text-[#07a007]">Contact Us</Link>
                </nav>

                <div className="flex items-center gap-4">
                    <Link href="#" className="text-lg md:text-xl">
                        <i className="fa-solid fa-magnifying-glass"></i>
                    </Link>
                    <Link href="/account" className="text-lg md:text-xl">
                        <i className="fa-solid fa-user"></i>
                    </Link>
                    <Link href="/cart" className="text-lg md:text-xl">
                        <i className="fa-solid fa-bag-shopping"></i>
                    </Link>
                </div>
            </div>
        </div>
    )
}