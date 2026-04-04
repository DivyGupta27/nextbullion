'use client';

import Admin from "@/app/admin/page";
import Adminsidenav from "@/components/Adminsidenav";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";

export default function AdminNavbar() {
    const router = useRouter();

    async function handleLogout() {
        await fetch("/api/auth/logout", {
            method: "POST",
        });

        router.push("/");
        router.refresh(); // optional
    }
    const [open, setOpen] = React.useState(false);

    return (
        <div className="z-50 w-full border-b border-white/10 bg-white">
            <div className="container mx-auto px-6 md:px-10 h-16 flex items-center justify-between">

                {/* Left: Logo + Admin */}
                <div className="flex items-center gap-4">
                    <Link href="/admin">
                        <Image
                            src="/assets/bullion_logo.webp"
                            width={150}
                            height={80}
                            alt="Bullion Admin"
                        />
                    </Link>

                    {/* <span className="text-sm font-semibold px-2 py-1 rounded bg-green-100 text-green-700">
            Admin Panel
          </span> */}
                </div>

                {/* Center: Admin Links */}
                <nav className="hidden md:flex items-center gap-10">
                    <Link href="/admin" className="font-semibold heading-underlined hover:text-[#07a007]">
                        Dashboard
                    </Link>

                    <Link href="/admin/users" className="font-semibold heading-underlined hover:text-[#07a007]">                    
                        Users
                    </Link>

                    <Link href="/admin/products" className="font-semibold heading-underlined hover:text-[#07a007]">
                        Products
                    </Link>
                    <Link href="/admin/collection" className="font-semibold heading-underlined hover:text-[#07a007]">
                        Collection
                    </Link>

                    <Link href="/admin/orders" className="font-semibold heading-underlined hover:text-[#07a007]" >
                        Orders
                    </Link>
                    <Link href="/admin/faq" className="font-semibold heading-underlined hover:text-[#07a007]" >
                        FAQ
                    </Link>
                </nav>

                {/* Right: Admin actions */}
                <div className="md:flex items-center gap-6 hidden rounded">
                    <button onClick={handleLogout} className="text-sm font-semibold p-2 text-red-500 rounded cursor-pointer hover:bg-red-100 transition">
                        <i className="fa-solid fa-arrow-right-from-bracket "></i>
                    </button>
                </div> 
                <div className="md:hidden">
                    <i className="fa-solid fa-bars" onClick={() => setOpen(true)}></i>
                </div>
                <Adminsidenav open={open} setOpen={setOpen} handleLogout={handleLogout} />
            </div>
        </div>
    );
}
