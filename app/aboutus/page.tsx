'use client'
import Navbar from "@/components/Navbar";
import Link from "next/link";
import { ChangeEvent, FormEvent, useState } from "react";
import { toast } from "react-toastify";


export default function Contact() {

    return (
        <>
            <Navbar />
            <div className=" relative h-[300px] flex items-center justify-center after:content-[''] after:absolute after:inset-0 after:bg-[url('https://cdn.shopify.com/s/files/1/0660/0871/1220/files/Untitled_design_2.png?v=1733900288')] after:bg-cover after:bg-center after:opacity-100"
            >
                <div className="relative z-10 text-center">
                    <h1 className="text-6xl font-medium text-white">
                        About Us
                    </h1>

                    <div className="mt-3 flex justify-center gap-2 text-white font-medium">
                        <Link href="/">
                            Home
                        </Link>
                        <span>{">"}</span>
                        <span>About Us</span>
                    </div>
                </div>
            </div>
            <div>
                <h1 className="text-3xl font-semibold text-center ">From Our Hands to</h1>
                <h1 className="text-3xl font-semibold text-center ">Your Heart</h1>
                <p className="text-center font-normal mx-20 px-4 text-muted font-montserrat">At Bullion Mouth Freshener (a unit of Vinod Freshners Pvt. Ltd.), we specialize in premium mouth fresheners and confectionery delights. Our products—ranging from Sweet Supari to Chick Chack Mouth Fresheners—are packed with unique taste, health benefits, and unmatched quality. Made using advanced technology in hygienic conditions, each pack is air-tight, tamper-proof, and crafted to perfection.</p>
                <br />
                <p className="text-center font-normal mx-20 px-4 text-muted">With a focus on rigorous quality checks and timely delivery, we ensure every product meets the highest standards. Our customer-first approach and global reach make us a trusted choice. Backed by skilled professionals and a committed team, we deliver freshness you can taste and trust you can count on.</p>
            </div>
        </>


    )
}