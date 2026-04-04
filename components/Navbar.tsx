'use client'
import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import Register from "./Register";
import Login from "./Login";
import Sidenav from "./Sidenav";
import { useRouter, useSearchParams } from "next/navigation";
import Sidecart from "./Sidecart";
import Tabs from "./Tabs";
// import { ChangeEvent, FormEvent } from "react";
// import { toast } from "react-toastify";

export default function Navbar() {

    // console.log('this is session',localStorage.getItem('token'));
    const [userData, setUserData] = useState<any>(null);
    const [loginmodal, setloginmodal] = useState(false);
    const [relog, setrelog] = useState('login');
    const [searchmodal, setsearchmodal] = useState(false);
    const [searchValue, setSearchValue] = useState("");
    const searchInputRef = useRef<HTMLInputElement | null>(null);
    const [products, setProducts] = useState<any[]>([]);
    const [dropdownmodal, setdropdownmodal] = useState(false);
    const dropdownRef = useRef<HTMLDivElement | null>(null);
    const [sidebarmodel, setsidebarmodel] = useState(false);
    const [sidebarselect, setsidebarselect] = useState('menu');
    const [open, setOpen] = useState(false);
    const [UserCart, setUserCart] = useState<any[]>([]);
    const router = useRouter();
    const searchParams = useSearchParams();
    const ismodel = searchParams.get("login_model")

    useEffect(() => {
        fetch("/api/auth/me")
            .then(res => res.json())
            .then(data => setUserData(data.user));
    }, []);

    useEffect(() => {
        if (ismodel === "true") {
            setloginmodal(true);
        }
    }, [ismodel]);

    useEffect(() => {
        if (searchmodal && products.length === 0 && searchValue.trim() === "") {
            fetch(`/api/product/getproduct`)
                .then(r => r.json())
                .then(d => { if (d?.products) setProducts(d.products); })
                .catch(e => console.error(e));
        }
    }, [searchmodal]);

    // Fetch filtered products when user types (debounced)
    useEffect(() => {
        if (!searchmodal) return;
        const q = searchValue.trim();
        let handle: number | undefined;
        if (q === "") return;
        handle = window.setTimeout(() => {
            fetch(`/api/product/getproduct?title=${encodeURIComponent(q)}`)
                .then(r => r.json())
                .then(d => { if (d?.products) setProducts(d.products); })
                .catch(e => console.error(e));
        }, 300);

        return () => { if (handle) clearTimeout(handle); };
    }, [searchValue, searchmodal]);

    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setdropdownmodal(false);
            }
        }
        function handleEsc(e: KeyboardEvent) {
            if (e.key === 'Escape') setdropdownmodal(false);
        }
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleEsc);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleEsc);
        };
    }, []);
    return (
        <>
            <div className="z-50 w-full border-b border-white/10 py-[24px]">
                <div className="container mx-auto   flex items-center justify-between">
                    <div className="flex md:hidden items-center gap-8 origin-top-right" onClick={() => setsidebarmodel(true)}>
                        <div><i className="fa-solid fa-bars-staggered rotate-180"></i></div>
                    </div>
                    <div className="flex items-center">
                        <Link href="/" className="block">
                            <Image src="/assets/bullion_logo.webp" width={200} height={100} alt="Bullion Logo" />
                        </Link>
                    </div>

                    <nav className="hidden md:flex items-center gap-12 justify-center">
                        <Link href="/" className="text-lg md:text-lg font-semibold heading-underlined transition-transform duration-500 ease-in-out hover:scale-105 hover:text-[#07a007]">Home</Link>
                        <Link href="/collections"  onMouseEnter={() => setdropdownmodal(true)} className=" text-lg md:text-lg font-semibold heading-underlined transition-transform duration-300 ease-in-out hover:scale-105 hover:text-[#07a007]" aria-haspopup="true" aria-expanded={dropdownmodal}>All Categories</Link>
                        <Link href="/collections/uphaar" className="font-semibold text-lg md:text-lg heading-underlined transition-transform duration-300 ease-in-out hover:scale-105 hover:text-[#07a007]">Uphaar</Link>
                        <Link href="/aboutus" className="font-semibold text-xl md:text-lg heading-underlined transition-transform duration-300 ease-in-out hover:scale-105 hover:text-[#07a007]">About Us</Link>
                        <Link href="/contact" className="font-semibold text-xl md:text-lg heading-underlined transition-transform duration-300 ease-in-out hover:scale-105 hover:text-[#07a007]">Contact Us</Link>
                    </nav>

                    <div className="flex items-center gap-4">
                        <div onClick={() => { setsearchmodal(true); setTimeout(() => searchInputRef.current?.focus(), 50); }} className="text-lg md:text-xl cursor-pointer">
                            <i className="fa-solid fa-magnifying-glass"></i>
                        </div>
                        <div onClick={() => { userData ? router.push("/account") : setloginmodal(true) }} className="text-lg md:text-xl hidden md:flex">
                            <i className="fa-solid fa-user"></i>
                        </div>
                        <div onClick={() => setOpen(true)} className="text-lg md:text-xl cursor-pointer relative">
                            <i className="fa-solid fa-bag-shopping"></i>
                            {UserCart?.length > 0 && (
                                <div className="absolute -top-1 -right-1">
                                    <span className="relative flex size-3">
                                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                                        <span className="relative inline-flex size-3 rounded-full bg-green-500"></span>
                                    </span>
                                </div>
                            )}

                        </div>
                    </div>
                </div>
                {/* <div className="h-screen w-screen bg-black/50 fixed top-0 left-0 z-40"></div> */}
                <div className={`fixed inset-0 z-40 h-screen ${loginmodal ? 'flex' : 'hidden'} items-center justify-center bg-black/70 px-10`}>
                    <div className="relative z-50 bg-white shadow-xl px-15 py-10 gap-1 flex flex-col">
                        <div onClick={() => setloginmodal(false)} className="absolute top-[-35px] transition-transform duration-800 right-0 text-xl  cursor-pointer hover:rotate-180 " ><i className="fa-solid fa-x hover:text-green-400 text-white"></i></div>

                        {/* Logo */}
                        <div className="border-b border-gray-300 pb-6 flex justify-center">
                            <Image
                                src="/assets/bullion_logo.webp"
                                width={180}
                                height={90}
                                alt="Bullion Logo"
                            />
                        </div>

                        <div className={`${relog === 'login' ? 'mt-2' : 'mt-2 hidden'}`}>
                            <Login setrelog={setrelog} setloginmodal={setloginmodal} />

                        </div>
                        <div className={`${relog === 'register' ? 'mt-2' : 'mt-2 hidden'}`}>
                            <Register setrelog={setrelog} setloginmodal={setloginmodal} />
                        </div>
                    </div>
                </div>

            </div>
            <div className={`fixed inset-0 z-50 bg-gray-400/90 flex items-center justify-center transition-all duration-300 ${searchmodal ? 'block' : 'hidden'}`}>

                <div className="w-screen absolute top-0 h-[90vh] bg-white flex flex-col items-center gap-6 p-10 rounded-lg shadow-lg">
                    <h1 className="text-4xl font-semibold text-center">
                        Start typing and hit Enter
                    </h1>

                    <div className="w-full max-w-3xl">
                        <input
                            ref={searchInputRef}
                            value={searchValue}
                            onChange={(e) => setSearchValue(e.target.value)}
                            type="text"
                            placeholder="Search anything"
                            className="w-full px-4 py-3  outline-none border-b border-gray-300"
                            autoFocus
                        />

                        {/* live results */}
                        {searchValue.trim() !== '' && (
                            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 bg-white gap-5 max-h-80 overflow-auto ">
                                {products.map(p => (
                                    <Link key={p._id} href={`/products/${p.slug}`} className="flex items-center gap-4 p-3 hover:bg-gray-50 border-b border-gray-200">
                                        <img src={p.images?.[0] || '/assets/product-placeholder.png'} alt={p.title} className="w-12 h-12 object-cover rounded" />
                                        <div className="flex-1">
                                            <div className="font-medium">{p.title}</div>
                                            <div className="text-sm text-gray-700">₹{(p.wap?.[0]?.price || 0).toFixed(2)}</div>
                                        </div>
                                    </Link>
                                ))}
                                {products.filter(p => p.title.toLowerCase().includes(searchValue.toLowerCase())).length === 0 && (
                                    <div className="p-4 text-sm text-gray-500">No products found</div>
                                )}
                            </div>
                        )}
                    </div>
 
                    <div onClick={() => setsearchmodal(false)} className="absolute top-4 right-6 text-xl cursor-pointer " ><i className="fa-solid fa-x hover:text-green-400 text-black"></i></div>
                </div>
            </div>
            <div ref={dropdownRef} className={`h-[100vh] absolute inset-0 mt-25 z-50 bg-white flex items-center justify-center transition-all duration-500  ${dropdownmodal ? 'block' : 'hidden'}`}>
                {/* sdhfishigfhsi */}

                <div className="container mx-auto  h-full flex mt-20 justify-center" onMouseOver={() => setdropdownmodal(true)} onMouseLeave={() => setdropdownmodal(false)}>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-50">
                        <div>
                            <h3 className="text-lg font-semibold mb-4 heading-underline">Mukhwas</h3>
                            <ul className="space-y-2">
                                <li><Link href="/collections/natural-mukhwas" className="hover:text-[#28a745]">Natural Mukhwas</Link></li>
                                <li><Link href="/collections/silver-coated-products" className="hover:text-[#28a745]">Silver Coated Products</Link></li>
                                <li><Link href="/collections/dehydrated-fruits" className="hover:text-[#28a745]">Dehydrated Fruits</Link></li>
                                <li><Link href="/collections/jelly-candy" className="hover:text-[#28a745]">Jelly & Candy</Link></li>
                                <li><Link href="/collections/seeds" className="hover:text-[#28a745]">Jelly & Candy</Link></li>
                                <li><Link href="/collections/khatta-churan" className="hover:text-[#28a745]">Khatta Churan</Link></li>
                                <li><Link href="/collections/khatta-mitha-churan" className="hover:text-[#28a745]">Khatta Mitha Churan</Link></li>
                                <li><Link href="/collections/saunf" className="hover:text-[#28a745]">Sonff</Link></li>
                                <li><Link href="/collections/chhuara-products" className="hover:text-[#28a745]">Chhuara Products</Link></li>
                                <li><Link href="/collections/sweet-candy" className="hover:text-[#28a745]">Sweet Candy</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold mb-4 heading-underline">Mixtures</h3>
                            <ul className="space-y-2">
                                <li><Link href="/collections/sonff-supari-mixtures" className="hover:text-[#28a745]">Sonff & Supari Mixtures</Link></li>
                                <li><Link href="/collections/sonff-mixtures-non-supari" className="hover:text-[#28a745]">Sonff Mixtures (Non Supari)</Link></li>
                                <li><Link href="/collections/pan-gulkand-mixtures" className="hover:text-[#28a745]">Pan & Gulkand Mixtures</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold mb-4 heading-underline">Supari</h3>
                            <ul className="space-y-2">
                                <li><Link href="/collections/chikini-supari" className="hover:text-[#28a745]">Chikni Supari</Link></li>
                                <li><Link href="/collections/seki-cutting-supari" className="hover:text-[#28a745]">Seki & Cutting Supari</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold mb-4 heading-underline">Gift Pack</h3>
                            <div className="flex space-x-4">
                                <ul className="space-y-2">
                                    <li><Link href="/collections/uphaar" className="hover:text-[#28a745]">Uphaar</Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* sidebar */}
            <div className={`fixed inset-0 z-50 bg-gray-400/90  ${sidebarmodel ? 'block' : 'hidden'}`}>
                <Sidenav sidebarselect={sidebarselect} setsidebarselect={setsidebarselect} setsidebarmodel={setsidebarmodel} />
            </div>
            <Sidecart open={open} setOpen={setOpen} UserCart={UserCart} setUserCart={setUserCart} />
            {/* <Tabs/> */}

        </>
    )
}