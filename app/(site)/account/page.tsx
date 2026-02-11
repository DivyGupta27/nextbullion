'use client';

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import decodeToken from "../../functions/decode";


export default function Account() {
    const [userData, setUserData] = useState<any>(null);

    useEffect(() => {
        const data = decodeToken();
        setUserData(data);
    }, []);

    if (!userData) {
        return (
            <>
                <Navbar />
                <p className="text-center mt-10">Please login</p>
            </>
        );
    }

    return (
        <>
            <Navbar />
            <div className=" flex flex-col items-center gap-2 ">
                <div className="p-6 flex flex-col items-center gap-1 ">
                <p>{userData.email}</p>
                <div className="flex items-center gap-2 text-m">
                    <span>(not</span>

                    <span className="font-bold">
                        {userData.email}
                    </span>

                    <span>?</span>

                    <button
                        onClick={() => {
                            localStorage.removeItem("token");
                            window.location.href = "/";
                        }}
                        className="font-semibold text-red-400 hover:underline"
                    >
                        Sign Out
                    </button>

                    <span>)</span>
                </div>
                </div>
                <p>RECENT ORDERS</p>
            </div>

        </>
    );
}
