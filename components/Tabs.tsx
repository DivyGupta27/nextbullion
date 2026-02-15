"use client";

import Link from "next/link";

// import Link from "next/link";



export default function Tabs() {
  return (
    <div className="fixed bottom-0 left-0 w-full z-50 md:hidden">
      <div className="bg-white rounded-t-2xl shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
        <div className="flex justify-around items-center py-3">

          <Link href={'/'} className="flex flex-col items-center text-gray-700 cursor-pointer">
            <i className="fa-regular text-xl fa-house"></i>
            <span className="text-xs mt-1">Home</span>
          </Link>

          <Link href={'/collections'} className="flex flex-col items-center text-gray-700 cursor-pointer">
            <i className="fa-solid fa-bars text-xl"></i>
            <span className="text-xs mt-1">Shop</span>
          </Link>

          <Link href={'/cart'} className="flex flex-col items-center text-gray-700 relative cursor-pointer">
            <i className="fa-solid fa-cart-shopping text-xl"></i>
            <span className="text-xs mt-1">Cart</span>

          </Link>

          {/* Account */}
          <Link href={'/account'} className="flex flex-col items-center text-gray-700 cursor-pointer">
            <i className="fa-regular fa-user text-xl"></i>
            <span className="text-xs mt-1">Account</span>
          </Link>

        </div>
      </div>
    </div>
  );
}
