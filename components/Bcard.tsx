export default function Cards() {
  return (
    <div className="mt-20 mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        <div className="relative border border-gray-400 h-40 flex flex-col items-center justify-center gap-2">
          <div className="absolute -top-8 border-2 border-green-600 bg-white text-3xl p-4 rounded-full">
            <i className="fa-solid fa-truck-fast"></i>
          </div>
          <h2 className="text-xl font-semibold">FREE SHIPPING</h2>
          <p className="text-gray-700">Free Shipping On ₹300</p>
        </div>

        <div className="relative border border-gray-400 h-40 flex flex-col items-center justify-center gap-2">
          <div className="absolute -top-8 border-2 border-green-600 bg-white text-3xl p-4 rounded-full">
            <i className="fa-solid fa-lock"></i>
          </div>
          <h2 className="text-xl font-semibold">SECURE PAYMENT</h2>
          <p className="text-gray-700">Safe & Secure Payment</p>
        </div>

        <div className="relative border border-gray-400 h-40 flex flex-col items-center justify-center gap-2">
          <div className="absolute -top-8 border-2 border-green-600 bg-white text-3xl p-4 rounded-full">
            <i className="fa-solid fa-headset"></i>
          </div>
          <h2 className="text-xl font-semibold">SUPPORT</h2>
          <p className="text-gray-700">9 AM till 7 PM</p>
        </div>

      </div>
    </div>
  );
}
