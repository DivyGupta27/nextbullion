"use client";

import { toast } from "react-toastify";
import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import decodeToken from "@/app/functions/decode";

type FormData = {
  email: string;
  password: string;
};

export default function Login({
  setrelog, setloginmodal
}: {
  setrelog: React.Dispatch<React.SetStateAction<string>>;
  setloginmodal: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const [formData, setFormData] = useState<FormData>({
    email: "",
    password: "",
  });
  const [userData, setUserData] = useState<any>(null);

  useEffect(() => {
    const data = decodeToken();
    setUserData(data);
    console.log(data);
  }, []);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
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
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message);
      }
      localStorage.setItem("token", data.token);
      if (data.user && data.user.role === "user") {
        router.push("/account");
      }else{
        router.push("/admin");
      }
      toast.success("Logged in successfully!");
      setFormData({ email: "", password: "" });

    } catch (error: any) {
      toast.error(error.message || "Something went wrong");
    } finally {
      setloginmodal(false);
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <p className="text-xl font-medium mb-4 text-center">
        Great to have you back!
      </p>

      <input
        type="email"
        name="email"
        placeholder="Enter your email"
        className="w-full border border-gray-300 p-3 mb-3 outline-none focus:border-black"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <input
        type="password"
        name="password"
        placeholder="Enter your password"
        className="w-full border border-gray-300 p-3 mb-2 outline-none focus:border-black"
        value={formData.password}
        onChange={handleChange}
        required
      />

      <p className="text-sm text-gray-500 my-2 cursor-pointer hover:underline">
        Forgot your password?
      </p>

      <button
        disabled={loading}
        className="w-full bg-black text-white font-semibold py-3 mt-2 disabled:opacity-60"
      >
        {loading ? "LOGGING IN..." : "LOG IN"}
      </button>

      <div className="w-full bg-gray-200 mt-6 font-medium py-3 text-center cursor-pointer">
        <p
          className="flex items-center justify-center gap-2 text-sm"
          onClick={() => setrelog("register")}
        >
          <span>Don't have an account?</span>
          <span className="text-green-600">Register Now</span>
        </p>
      </div>
    </form>
  );
}
