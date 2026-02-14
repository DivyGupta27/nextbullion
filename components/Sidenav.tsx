import Link from "next/link"

export default function Sidenav({ sidebarselect, setsidebarselect, setsidebarmodel }: { sidebarselect: string, setsidebarselect: Function, setsidebarmodel: Function }) {
    return (
        <div className="w-80 absolute top-0 h-screen bg-white  gap-6 shadow-lg ">
            <div className="grid grid-cols-2 w-full border-b border-gray-300 h-[55px] overflow-hidden">
                <div onClick={() => setsidebarselect("menu")} className={`flex items-center justify-center gap-2 p-4 ${sidebarselect === "menu" ? "bg-black text-white" : "bg-white text-black"}`}>

                    <i className="fa-solid fa-bars text-xl"></i>
                    <h1 className="text-lg font-medium">MENU</h1>
                </div>
                <div className={`flex items-center justify-center gap-2 p-4 ${sidebarselect === "login" ? "bg-black text-white" : "bg-white text-black"}`} onClick={() => { setsidebarselect('login') }}>
                    <i className="fa-solid fa-user"></i>
                    <h1 className="text-lg font-medium">LOGIN</h1>
                </div>

            </div>

            <div className={`${sidebarselect === 'menu' ? 'block' : 'hidden'} w-full h-full`}>
                <ul>
                    <li><Link href="/" className="block py-3 px-4 text-base font-semibold hover:bg-gray-200">Home</Link></li>
                    <li><Link href="/collections" className="block py-3 px-4 text-base font-semibold hover:bg-gray-200">All Categories</Link></li>
                    <li><Link href="/uphaar" className="block py-3 px-4 text-base font-semibold hover:bg-gray-200">Uphaar</Link></li>
                    <li><Link href="/about" className="block py-3 px-4 text-base font-semibold hover:bg-gray-200">About Us</Link></li>
                    <li><Link href="/contact" className="block py-3 px-4 text-base font-semibold hover:bg-gray-200">Contact Us</Link></li>

                </ul>
            </div>


            <div className={`px-4 py-10 ${sidebarselect === 'login' ? 'block' : 'hidden'}`}>
                <input type="text" placeholder="Email address" className="border border-gray-300 w-full p-2 mb-4" />
                <input type="password" placeholder="Password" className="border border-gray-300 w-full p-2" />
                <p className="text-sm text-gray-500 my-2 cursor-pointer hover:underline">
                    Forgot your password?
                </p>
                <button className="w-full bg-black text-white font-semibold py-3 mt-2">
                    LOG IN
                </button>
                <div className="flex items-center w-full gap-4 my-6">
                    <hr className="flex-grow border-gray-300" />
                    <span className="text-gray-500 text-sm font-medium">OR</span>
                    <hr className="flex-grow border-gray-300" />
                </div>
                <button className="w-full font-medium py-3 mt-2">
                    Register now
                </button>
            </div>
            <div onClick={() => setsidebarmodel(false)} className="absolute bottom-0 right-0 bg-green-600 text-white w-full flex justify-center items-center font-medium py-3 mt-2">
                <i className="fa-solid fa-x mr-2 text-sm"></i>
                <h1 className="text-sm">CLOSE</h1>
            </div>
        </div>
    )
}