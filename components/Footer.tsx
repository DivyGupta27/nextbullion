import Image from "next/image";
import Link from "next/link";

export default function Footer() {
    return (
        <div className="bg-gray-100 py-10">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
                    <div>
                        <h3 className="text-lg font-semibold mb-4 heading-underline">About</h3>
                        <ul className="space-y-2">
                            <li><Link href="/aboutus" className="hover:text-[#28a745]">About Us</Link></li>
                            <li><Link href="/termsofservice" className="hover:text-[#28a745]">Terms of Service</Link></li>
                            <li><Link href="/customercare" className="hover:text-[#28a745]">Customer Care</Link></li>
                            <li><Link href="/contact" className="hover:text-[#28a745]">F.A.Q</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold mb-4 heading-underline">Information</h3>
                        <ul className="space-y-2">
                            <li><Link href="/returnrefund" className="hover:text-[#28a745]">Return, Refund &</Link></li>
                            <li><Link href="/cancellation" className="hover:text-[#28a745]">Cancellation</Link></li>
                            <li><Link href="/privacypolicy" className="hover:text-[#28a745]">Privacy Policy</Link></li>
                            <li><Link href="/shippingpolicy" className="hover:text-[#28a745]">Shipping Policy</Link></li>
                            <li><Link href="/trackorder" className="hover:text-[#28a745]">Track Order</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold mb-4 heading-underline">Shop</h3>
                        <ul className="space-y-2">
                            <li><Link href="/collections/natural-mukhwas" className="hover:text-[#28a745]">Natural Mukhwas</Link></li>
                            <li><Link href="/collections/silver-coated-products" className="hover:text-[#28a745]">Silver Coated Products</Link></li>
                            <li><Link href="/collections/dehydrated-fruits" className="hover:text-[#28a745]">Dehydrated Fruits</Link></li>
                            <li><Link href="/collections/jelly-candy" className="hover:text-[#28a745]">Jelly & Candy</Link></li>
                            <li><Link href="/collections/seeds" className="hover:text-[#28a745]">Seeds</Link></li>
                            <li><Link href="/collections/khatta-churan" className="hover:text-[#28a745]">Khatta Churan</Link></li>
                            <li><Link href="/collections/khatta-mitha-churan" className="hover:text-[#28a745]">Khatta Mitha Churan</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold mb-4 heading-underline">Follow Us</h3>
                        <div className="flex space-x-4">
                            <ul className="space-y-2">
                                <li className="hover:text-[#28a745]"><i className="fa-solid fa-phone text-sm mr-1"></i><Link href="/">9024333862</Link></li>
                                <li className="hover:text-[#28a745]"><i className="fa-solid fa-fax text-sm mr-1"></i><Link href="/" >141- 498 0599</Link></li>
                                <li className="hover:text-[#28a745]"><i className="fa-solid fa-envelope text-sm mr-1"></i><Link href="/" >Online@Dizzle.Co.In</Link></li>
                                {/* <li><Link href="/" className="hover:text-[#28a745]">Vinod Freshners Pvt.Ltd.</Link></li> */}
                                <li className="flex justify-center hover:text-[#28a745]"><i className="fa-solid fa-location-arrow text-sm mr-1"></i><div>Vinod Freshners Pvt. Ltd.
                                    G-1-765, Sitapura Industrial Area, Tonk Road, Jaipur – 302022, Rajasthan (INDIA)</div>
                                </li>
                                <li>
                                    <nav className="hidden md:flex items-center gap-2">

                                        <div className="relative w-[40px] h-[40px] rounded-full border-2 hover:text-[#28a745]">
                                            <Link href="/" className="flex w-full h-full items-center justify-center ">
                                                <i className="fa-brands fa-instagram text-xl"></i>
                                            </Link>
                                        </div>

                                        <div className="relative w-[40px] h-[40px] rounded-full border-2 hover:text-[#28a745]">
                                            <Link href="/" className="flex w-full h-full items-center justify-center">
                                                <i className="fa-brands fa-facebook"></i>
                                            </Link>
                                        </div>
                                        <div className="relative w-[40px] h-[40px] rounded-full border-2 hover:text-[#28a745]">
                                            <Link href="/" className="flex w-full h-full items-center justify-center">
                                                <i className="fa-brands fa-youtube"></i>
                                            </Link>
                                        </div>
                                        <div className="relative w-[40px] h-[40px] rounded-full border-2 hover:text-[#28a745]">
                                            <Link href="/" className="flex w-full h-full items-center justify-center">
                                                <i className="fa-brands fa-linkedin"></i>
                                            </Link>
                                        </div>
                                    </nav>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold mb-4 heading-underline">Newsletter</h3>
                        <ul className="space-y-2">
                            <li><div className="hover:text-[#28a745]">Be the first who learns about our great promotions!</div></li>
                            <li>
                                <form className="flex w-full max-w-md">
                                    <label htmlFor="newsletter" className="sr-only">Email address</label>
                                    <input
                                        id="newsletter"
                                        type="email"
                                        placeholder="Enter your email..."
                                        className="w-full px-4 py-2 border border-gray-300  bg-white focus:outline-none focus:ring-2 focus:ring-green-500"
                                    />
                                    <button
                                        type="submit" disabled
                                        className="px-4 py-2 bg-black text-white hover:bg-gray-800 transition-colors"
                                    >
                                        Subscribe
                                    </button>
                                </form>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Copyright Section */}
                <div className="mt-8 text-center border-t border-gray-700 pt-6">
                    &copy; {new Date().getFullYear()} Bullion. All rights reserved.
                </div>

            </div>
            <div className="sticky top-0 z-50 w-full border-b border-white/10 mb-5">
                <div className="container mx-auto h-16 md:h-20 flex items-center justify-between px-4">
                    <div className="flex items-center">
                        <Link href="/" className="block">
                            <Image src="/assets/bullion_logo.webp" width={200} height={100} alt="Bullion Logo" />
                        </Link>
                    </div>

                    <nav className="flex md:pl-30 gap-1">

                        <div className="relative w-[40px] h-[40px]">
                            <Link href="/" className="flex w-full h-full items-center justify-center">
                                <i className="fa-brands fa-cc-visa"></i>
                            </Link>
                        </div>

                        <div className="relative w-[40px] h-[40px]">
                            <Link href="/" className="flex w-full h-full items-center justify-center">
                                <i className="fa-brands fa-cc-mastercard" style={{color: "#787878"}}></i>
                            </Link>
                        </div>
                        <div className="relative w-[40px] h-[40px]">
                            <Link href="/" className="flex w-full h-full items-center justify-center">
                                <i className="fa-regular fa-credit-card"></i>
                            </Link>
                        </div>
                        <div className="relative w-[40px] h-[40px]">
                            <Link href="/" className="flex w-full h-full items-center justify-center">
                                <i className="fa-brands fa-bitcoin"></i>
                            </Link>
                        </div>
                    </nav>

                    <div className="flex items-center gap-4">
                        <Link href="#" className="text-xs ">
                            <p>© 2024, Bullion. All rights reserved. Design & Developed By</p>
                        </Link>

                    </div>
                </div>
            </div>
        </div>

    )
}