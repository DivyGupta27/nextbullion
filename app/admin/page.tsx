'use client'
import AdminNavbar from "@/components/AdminNavbar";
import Navbar from "@/components/Navbar";
import decodeToken from "../functions/decode";
import { useEffect } from "react";
import { useRouter } from "next/navigation";


export default function Admin() {
    const Router=useRouter();
  useEffect(() => {
    const data = decodeToken();

  if (data?.role !== "admin") {
    Router.push("/");
  }

  }, []);
    return (
        <>
        <div>Admin Page</div>
        </>
)
}