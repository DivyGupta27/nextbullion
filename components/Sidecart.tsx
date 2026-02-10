import Marquee from "react-fast-marquee";

export default function Sidecart({ open, setOpen }: { open: boolean, setOpen: (open: boolean) => void }) {
    return (
        <div className={`fixed top-0 right-0 h-full z-50 w-[350px] bg-white shadow-lg transform transition-transform duration-300 ease-in-out ${open ? "translate-x-0" : "translate-x-full"}`}>
            <div className="flex items-center justify-between w-full ">
                <button
                    onClick={() => setOpen(false)}
                    className=" text-xl border border-gray-300 px-2 py-1 font-bold"
                >
                    ✕
                </button>
                <h1 className="ml-4 text-xl font-semibold">Shopping cart</h1>
                <small className="ml-4 text-xl font-semibold border border-gray-300 px-3 py-1">0</small>

            </div>
            <Marquee speed={150} pauseOnHover gradient={false} className="bg-green-600 text-white py-4">
                <span className="mx-8">🔥 😍 Surprise Gift 🎁 In Every Order!</span>
                <span className="mx-8">🚚🎁 Assured Uphaar on ₹850+ 🎁</span>
                <span className="mx-8">💎 Shop for ₹750+ 🛍, enjoy ₹150 dehydrated fruits 🍎🍍 free!</span>
                <span className="mx-8">COD now available on orders above ₹300 🛒💸</span>
            </Marquee>
            <div className="flex justify-center items-center my-40 flex-col">
                
                    <h1 className="text-center text-xl font-bold mt-4">Your shopping bag is empty</h1>
                    <button className="text-white bg-black py-5 px-8 capitalize text-center mt-4">go to the shop</button>
             

            </div>
        </div>
    )
}