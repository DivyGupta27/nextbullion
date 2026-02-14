import Link from "next/link";

export default function Sidecart({ open, setOpen, handleLogout }: { open: boolean, setOpen: (open: boolean) => void, handleLogout: () => void }) {
    return (
        <div className={`fixed top-0 right-0 h-full z-50 w-[350px] bg-white shadow-lg transform transition-transform duration-300 ease-in-out ${open ? "translate-x-0" : "translate-x-full"}`}>
            <div className="flex items-center justify-center w-full h-10">
                <button onClick={() => setOpen(false)} className="absolute top-0 left-0 text-xl px-2 py-1 font-bold" >✕</button>
                <h1 className="text-sm font-semibold px-2 py-1 rounded bg-green-100 text-green-700">Admin Panel</h1>
            </div>
            <div className="flex items-center flex-col gap-4 mt-10">
                <Link href="/admin" className="font-semibold heading-underlined hover:text-[#07a007]">
                    Dashboard
                </Link>

                <Link href="/admin/users" className="font-semibold heading-underlined hover:text-[#07a007]">
                    Users
                </Link>

                <Link href="/admin/products" className="font-semibold heading-underlined hover:text-[#07a007]">
                    Products
                </Link>

                <Link href="/admin/orders" className="font-semibold heading-underlined hover:text-[#07a007]" >
                    Orders
                </Link>
                <Link href="/admin/faq" className="font-semibold heading-underlined hover:text-[#07a007]" >
                    FAQ
                </Link>
                <button onClick={handleLogout} className="font-semibold heading-underlined hover:text-[#07a007]">
                    Logout
                </button>
            </div>
        </div>
    )
}