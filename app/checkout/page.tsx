"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import decodeToken from "../functions/decode";


const mockProduct = {
  id: "p1",
  title: "Bullion Supari Chura",
  weight: "200g",
  price: 90,
  discountPrice: 81,
  image: "/assets/product-placeholder.png", 
  saving: 9,
};
type User = {
  id: string;
  email: string;
  role: string;
};
export default function Checkout() {
  const [country, setCountry] = useState("India");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState("");
  const [apt, setApt] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [pin, setPin] = useState("");
  const [phone, setPhone] = useState("");
  const [useDifferentBilling, setUseDifferentBilling] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"phonepe" | "cod">(
    "phonepe"
  );
  const [coupon, setCoupon] = useState("");
  const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);
  const [isPaying, setIsPaying] = useState(false);
    const [userData, setUserData] = useState<User | null>(null);
  
      useEffect(() => {
          const data = decodeToken();
          setUserData(data);
      }, []);

  const subtotal = mockProduct.discountPrice;
  const shipping = 0; // compute based on address
  const total = subtotal + shipping;
// console.log('this is userdata',userData)
  function applyCoupon() {
    setIsApplyingCoupon(true);
    setTimeout(() => {
      // mock: accept any coupon with "SAVE"
      if (coupon.trim().toUpperCase().includes("SAVE")) {
        // in real app, compute discount server-side
        // here we simply show a toast style alert
        alert("Coupon applied!");
      } else {
        alert("Invalid coupon");
      }
      setIsApplyingCoupon(false);
    }, 750);
  }

  async function handlePayNow() {
    // validation
    if (!firstName || !address || !city || !pin) {
      alert("Please fill required shipping fields");
      return;
    }
    setIsPaying(true);

    try {
      // TODO: send to your API to create order / invoke payment sdk
      await new Promise((r) => setTimeout(r, 1000));
      alert("Proceeding to payment (demo)");
    } catch (err) {
      console.error(err);
      alert("Payment failed");
    } finally {
      setIsPaying(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between">
          <div className="text-center text-lg font-semibold">Bullion Dizzle Mouth Freshener</div>
          <Link href={'/cart'}><i className="fa-solid fa-bag-shopping cursor-pointer" ></i></Link>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* LEFT: delivery + payment form */}
        <section className="space-y-8">
          {/* Logged-in user/email row (mock) */}
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center text-sm font-semibold">T</div>
            <div className="text-sm text-gray-700">{userData?.email ?? "Guest"}</div>
            <div className="ml-auto text-sm text-gray-400">•••</div>
          </div>

          {/* Delivery */}
          <div className="bg-white p-6 rounded-md border">
            <h2 className="text-xl font-semibold mb-4">Delivery</h2>

            <div className="space-y-4">
              <select
                className="w-full border rounded-md px-3 py-2 bg-white"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
              >
                <option>India</option>
                <option>United States</option>
              </select>

              <div className="grid grid-cols-2 gap-4">
                <input value={firstName} onChange={e => setFirstName(e.target.value)} placeholder="First name" className="input border rounded-md p-2" />
                <input value={lastName} onChange={e => setLastName(e.target.value)} placeholder="Last name" className="input border rounded-md p-2" />
              </div>

              <input value={address} onChange={e => setAddress(e.target.value)} placeholder="Address" className="input border rounded-md p-2 w-full" />
              <input value={apt} onChange={e => setApt(e.target.value)} placeholder="Apartment, suite, etc. (optional)" className="input border rounded-md p-2 w-full" />

              <div className="grid grid-cols-3 gap-4">
                <input value={city} onChange={e => setCity(e.target.value)} placeholder="City" className="input border rounded-md p-2" />
                <select value={stateName} onChange={e => setStateName(e.target.value)} className="border rounded-md px-3 py-2 bg-white">
                  <option value="">State</option>
                  <option>Haryana</option>
                  <option>Maharashtra</option>
                </select>
                <input value={pin} onChange={e => setPin(e.target.value)} placeholder="PIN code" className="input border rounded-md p-2" />
              </div>

              <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="Phone" className="input border rounded-md p-2 w-full" />
            </div>
          </div>

          {/* Shipping method placeholder */}
          <div className="bg-white p-4 rounded-md border text-sm text-gray-500">
            <strong>Shipping method</strong>
            <div className="mt-2 text-gray-400">Enter your shipping address to view available shipping methods.</div>
          </div>

          {/* Payment */}
          <div className="bg-white p-6 rounded-md border">
            <h2 className="text-xl font-semibold mb-4">Payment</h2>

            <div className="space-y-3">
              <label
                className={`flex items-start gap-3 p-3 rounded-md border ${paymentMethod === "phonepe" ? "border-blue-400 bg-blue-50" : "border-gray-200"} cursor-pointer`}
                onClick={() => setPaymentMethod("phonepe")}
              >
                <input type="radio" name="payment" checked={paymentMethod === "phonepe"} readOnly className="mt-1" />
                <div className="flex-1">
                  <div className="font-medium">PhonePe Payment Gateway (UPI, Cards & NetBanking)</div>
                  <div className="text-sm text-gray-500 mt-1">You'll be redirected to PhonePe Payment Gateway to complete your purchase.</div>
                </div>
              </label>

              <label
                className={`flex items-start gap-3 p-3 rounded-md border ${paymentMethod === "cod" ? "border-blue-400 bg-blue-50" : "border-gray-200"} cursor-pointer`}
                onClick={() => setPaymentMethod("cod")}
              >
                <input type="radio" name="payment" checked={paymentMethod === "cod"} readOnly className="mt-1" />
                <div className="flex-1">
                  <div className="font-medium">Cash on Delivery (COD)</div>
                </div>
              </label>
            </div>
          </div>

          {/* Billing address */}
          <div className="bg-white p-4 rounded-md border">
            <div className="text-sm font-medium mb-3">Billing address</div>
            <div className="space-y-2">
              <label className="flex items-center gap-3">
                <input type="radio" name="billing" checked={!useDifferentBilling} onChange={() => setUseDifferentBilling(false)} />
                <span className="text-sm">Same as shipping address</span>
              </label>
              <label className="flex items-center gap-3">
                <input type="radio" name="billing" checked={useDifferentBilling} onChange={() => setUseDifferentBilling(true)} />
                <span className="text-sm">Use a different billing address</span>
              </label>

              {useDifferentBilling && (
                <div className="mt-3 space-y-3">
                  <select className="w-full border rounded-md px-3 py-2 bg-white">
                    <option>Use a new address</option>
                  </select>
                  <input placeholder="First name" className="input" />
                  <input placeholder="Last name" className="input" />
                  <input placeholder="Address" className="input" />
                  <div className="grid grid-cols-3 gap-4">
                    <input placeholder="City" className="input" />
                    <select className="border rounded-md px-3 py-2 bg-white">
                      <option>State</option>
                    </select>
                    <input placeholder="PIN code" className="input" />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Pay now button */}
          <div className="md:block hidden">
            <button
              onClick={handlePayNow}
              disabled={isPaying}
              className="w-full bg-blue-600 text-white py-3 rounded-md font-medium hover:bg-blue-700 transition disabled:opacity-60"
            >
              {isPaying ? "Processing..." : "Pay now"}
            </button>
          </div>
        </section>

        {/* RIGHT: order summary */}
        <aside className="space-y-6">
          <div className="bg-white p-6 rounded-md border md:sticky md:top-6">
            {/* Product row */}
            <div className="flex items-start gap-4 border-b pb-4">
              <div className="w-16 h-16 rounded-md bg-gray-100 flex items-center justify-center overflow-hidden">
                {/* Replace img with Next/Image in Next.js; using <img> for demo */}
                <img src={mockProduct.image} alt={mockProduct.title} className="w-full h-full object-cover" />
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">{mockProduct.title}</div>
                    <div className="text-xs text-gray-500">{mockProduct.weight}</div>
                    <div className="text-xs text-gray-400">AUTO10 (-₹{mockProduct.saving})</div>
                  </div>

                  <div className="text-sm font-medium">₹{mockProduct.discountPrice.toFixed(2)}</div>
                </div>
              </div>
            </div>

            {/* Discount code */}
            <div className="mt-4 flex gap-3">
              <input
                placeholder="Discount code"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                className="flex-1 border rounded-md px-3 py-2"
              />
              <button
                onClick={applyCoupon}
                disabled={isApplyingCoupon}
                className="px-4 py-2 border rounded-md bg-gray-50 hover:bg-gray-100 disabled:opacity-60"
              >
                {isApplyingCoupon ? "Applying..." : "Apply"}
              </button>
            </div>

            {/* Totals */}
            <div className="mt-6 text-sm space-y-3">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-gray-400">Enter shipping address</span>
              </div>

              <div className="pt-3 border-t flex justify-between items-center">
                <div>
                  <div className="text-sm">Total</div>
                  <div className="text-xs text-gray-500">INR</div>
                </div>
                <div className="text-lg font-semibold">₹{total.toFixed(2)}</div>
              </div>

              <div className="mt-3 flex items-center gap-2 text-sm text-gray-600">
                <svg className="w-4 h-4 text-gray-600" viewBox="0 0 24 24" fill="none"><path d="M5 12h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                <span>TOTAL SAVINGS ₹{mockProduct.saving}.00</span>
              </div>
            </div>
          </div>

          <div className="md:hidden block">
            <button
              onClick={handlePayNow}
              disabled={isPaying}
              className="w-full bg-blue-600 text-white py-3 rounded-md font-medium hover:bg-blue-700 transition disabled:opacity-60"
            >
              {isPaying ? "Processing..." : "Pay now"}
            </button>

            <div className="mt-4 text-xs text-gray-400 flex gap-4">
              <a className="hover:underline">Refund policy</a>
              <a className="hover:underline">Shipping</a>
              <a className="hover:underline">Privacy policy</a>
              <a className="hover:underline">Terms of service</a>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}

