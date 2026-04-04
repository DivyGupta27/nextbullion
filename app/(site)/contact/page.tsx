'use client'
import Navbar from "@/components/Navbar";
import Link from "next/link";
import { ChangeEvent, FormEvent, useState } from "react";
import { toast } from "react-toastify";

type FormData = {
    name: string;
    email: string;
    subject: string;
};
export default function Contact() {
    const [formData, setFormData] = useState<FormData>({
        name: "",
        email: "",
        subject: "",
    });
    const [loading, setLoading] = useState(false);
    const handleChange = (
        e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch("/api/faq", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || "Failed to submit");
            }

            toast.success("Message submitted successfully!")
            setLoading(false);
            setFormData({
                name: "",
                email: "",
                subject: "",
            });
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong");
        }
    };
    return (
        <>
            <Navbar />
            <div className=" relative h-[400px] flex items-center justify-center after:content-[''] after:absolute after:inset-0 after:bg-[url('https://bullionmukhwas.com/cdn/shop/files/Contact_us_977c5b68-3f89-430f-816a-d9443e8e6488.png?v=1734092835')] after:bg-cover after:bg-center after:opacity-100"
            >
                <div className="relative z-10 text-center">
                    <h1 className="text-6xl font-medium text-white">
                        Contact Us
                    </h1>

                    <div className="mt-3 flex justify-center gap-2 text-white font-medium">
                        <Link href="/">
                            Home
                        </Link>
                        <span>{">"}</span>
                        <span>Contact Us</span>
                    </div>
                </div>
            </div>
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start my-20 px-5">
                <div className="max-w-xl">
                    <h1 className="text-3xl font-semibold">
                        Let’s Keep It Fresh!
                    </h1>
                    <p className="mt-4 text-sm text-gray-600 ">Got a question, comment, or flavor request? We’re all ears and ready to serve up answers with a side of zest!</p>
                    <form onSubmit={handleSubmit}>
                        <input type="text" placeholder="Name" name='name' value={formData.name} onChange={handleChange} required className="w-full pt-3 border-b border-black mb-4 outline-none" />
                        <input type="email" placeholder="Email" name='email' value={formData.email} onChange={handleChange} required className="w-full pt-3 border-b border-black mb-4 outline-none" />
                        <input type="text" placeholder="Subject" name='subject' value={formData.subject} onChange={handleChange} required className="w-full pt-3 border-b border-black mb-4 outline-none" />
                        <button className={`bg-green-600 text-white font-semibold text-base px-4 py-3 w-[100%] mt-4 uppercase ${loading ? "opacity-50 cursor-not-allowed" : ""}`}>{loading ? "Sending..." : "Send Message"}</button>
                    </form>
                </div>

                <div className="max-w-xl">
                    <h1 className="text-3xl font-semibold">
                        Where Flavor Lives
                    </h1>

                    <p className="mt-4 text-sm text-gray-600 ">
                        Drop by and discover where all the goodness happens! Our doors are open,
                        and the vibe’s always fresh.
                    </p>

                    <div className="mt-6 space-y-4 text-sm">
                        <div className="flex items-center gap-3">
                            <i className="fa-solid fa-phone"></i>
                            <span className="font-medium">Call us:</span>
                            <span>9024333862</span>
                        </div>

                        <div className="flex items-center gap-3">
                            <i className="fa-solid fa-fax"></i>
                            <span className="font-medium">Fax:</span>
                            <span>141-498-0599</span>
                        </div>

                        <div className="flex items-center gap-3">
                            <i className="fa-solid fa-envelope"></i>
                            <span className="font-medium">Mail:</span>
                            <span>Online@Dizzle.Co.In</span>
                        </div>

                        <div className="flex items-start gap-3">
                            <i className="fa-solid fa-map-marker-alt mt-1"></i>
                            <span className="font-medium">Address:</span>
                            <span className="text-gray-700 leading-relaxed">
                                Vinod Freshners Pvt. Ltd. G-1-765, Sitapura Industrial Area,
                                Tonk Road, Jaipur – 302022, Rajasthan (INDIA)
                            </span>
                        </div>
                    </div>
                </div>

            </div>


        </>


    )
}