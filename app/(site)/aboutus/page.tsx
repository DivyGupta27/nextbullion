'use client'
import Navbar from "@/components/Navbar";
import Image from "next/image";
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
                </div>
            </div>
            <div className="my-15">
                <h1 className="text-3xl font-semibold text-center ">From Our Hands to</h1>
                <h1 className="text-3xl font-semibold text-center ">Your Heart</h1>
                <p className="text-center font-normal mx-20 px-4 text-muted font-montserrat">At Bullion Mouth Freshener (a unit of Vinod Freshners Pvt. Ltd.), we specialize in premium mouth fresheners and confectionery delights. Our products—ranging from Sweet Supari to Chick Chack Mouth Fresheners—are packed with unique taste, health benefits, and unmatched quality. Made using advanced technology in hygienic conditions, each pack is air-tight, tamper-proof, and crafted to perfection.</p>
                <br />
                <p className="text-center font-normal mx-20 px-4 text-muted">With a focus on rigorous quality checks and timely delivery, we ensure every product meets the highest standards. Our customer-first approach and global reach make us a trusted choice. Backed by skilled professionals and a committed team, we deliver freshness you can taste and trust you can count on.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mx-5 my-10 px-10">
                <div><p className="text-green-500 text-sm font-semibold tracking-wide">OUR STORY</p>

                    <h1 className="text-4xl font-medium mt-2">Elevating the Ordinary to</h1>
                    <h1 className="text-4xl font-medium">Extraordinary</h1>
                    <p className="mt-4 text-muted leading-relaxed">
                        We believe life is a series of small moments that deserve big celebration.
                        With every creation, we aim to transform your routine into a ritual of joy,
                        a spark of excitement, and a statement of who you are.
                    </p>
                    <p className="mt-3 text-muted leading-relaxed">
                        Because you don’t just deserve the best—you deserve a little extra.
                    </p>
                </div>

                <div className="flex justify-center">
                    <div className="relative w-full max-w-[500px] h-80">
                        <Image
                            src="https://cdn.shopify.com/s/files/1/0660/0871/1220/files/DSC09950.jpg?v=1731649613"
                            alt="About Us Image"
                            fill
                            className="object-cover rounded-tl-[150px] rounded-br-[150px]"
                        />
                    </div>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mx-5 my-10 px-10">
                <div className="flex justify-center">
                    <div className="relative w-full max-w-[500px] h-80">
                        <Image
                            src="https://cdn.shopify.com/s/files/1/0660/0871/1220/files/Banner-4-01.jpg?v=1731575910"
                            alt="About Us Image"
                            fill
                            className="object-cover rounded-tl-[150px] rounded-br-[150px]"
                        />
                    </div>
                </div>
                <div><p className="text-green-500 text-sm font-semibold tracking-wide">OUR STORY</p>

                    <h1 className="text-4xl font-medium mt-2">Elevating the Ordinary to</h1>
                    <h1 className="text-4xl font-medium">Extraordinary</h1>
                    <p className="mt-4 text-muted leading-relaxed">
                        We believe life is a series of small moments that deserve big celebration.
                        With every creation, we aim to transform your routine into a ritual of joy,
                        a spark of excitement, and a statement of who you are.
                    </p>
                    <p className="mt-3 text-muted leading-relaxed">
                        Because you don’t just deserve the best—you deserve a little extra.
                    </p>
                </div>


            </div>

        </>


    )
}