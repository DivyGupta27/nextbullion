import Image from "next/image";
import { toast } from "react-toastify";
import { ChangeEvent, FormEvent, useState } from "react";

type FormData = {
    email: string;
    password: string;
};
export default function Register({ setrelog,setloginmodal }: { setrelog: React.Dispatch<React.SetStateAction<string>>; setloginmodal: React.Dispatch<React.SetStateAction<boolean>> }) {
    const [formData, setFormData] = useState<FormData>({
        email: "",
        password: "",
    });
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
        // setLoading(true);
        try {
            const res = await fetch("/api/auth/signup", {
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

            toast.success("Account created successfully!")
            // setLoading(false);
            setFormData({
                password: "",
                email: "",
            });
            setloginmodal(false);
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong");
        }
    };
    return (
        <form onSubmit={handleSubmit} className="mt-2">
            <p className="text-xl font-medium mb-4 text-center">
                Register
            </p>

            <input
                type="email"
                placeholder="Enter your email"
                className="w-full border border-gray-300 p-3 mb-3 outline-none focus:border-black"
                name="email"
                value={formData.email}
                onChange={handleChange}
            />

            <input
                type="password"
                placeholder="Password"
                className="w-full border border-gray-300 p-3 mb-2 outline-none focus:border-black"
                name="password"
                value={formData.password}
                onChange={handleChange}
            />
            <button className="w-full bg-black text-white font-semibold py-3 mt-2">
                REGISTER
            </button>
            <div className="w-full bg-gray-200 mt-6 font-medium py-3 mt-2 text-center cursor-pointer" onClick={() => { setrelog('login') }}>
                Back to login
            </div>

        </form>
    );
}