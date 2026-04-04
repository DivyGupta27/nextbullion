"use client";

import Link from "next/link";
import { use, useEffect, useState } from "react";
// import decodeToken from "../functions/decode";
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

type User = {
  id: string;
  email: string;
  role: string;
};

type CartItem = {
  _id: string;
  user_id: string;
  email: string;
  product_id: string;
  title: string;
  price: number;
  quantity: number;
  weight: string;
  image: string;
};

export default function Checkout() {
  const [userData, setUserData] = useState<User | null>(null);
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
  const [paymentMethod, setPaymentMethod] = useState<"razorpay" | "cod">(
    "razorpay"
  );
  const [coupon, setCoupon] = useState("");
  const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);
  const [isPaying, setIsPaying] = useState(false);
 
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    fetch("/api/auth/me")
      .then(res => res.json())
      .then(data => setUserData(data.user));
    // setUserData(data);
  }, []);

  useEffect(() => {
    if (!userData) return;
    fetch(`/api/cart?user_id=${userData.id}`)
      .then((r) => r.json())
      .then((d) => {
        if (d?.usercart) setItems(d.usercart);
      })
      .catch((e) => console.error(e));
    fetch(`/api/users?id=${userData.id}`)
      .then((r) => r.json())
      .then((d) => {
        if (d?.user) {
          const u = d.user as any;
          if (u.firstName) setFirstName(u.firstName);
          if (u.lastName) setLastName(u.lastName);
          if (u.address) setAddress(u.address);
          if (u.apt) setApt(u.apt);
          if (u.city) setCity(u.city);
          if (u.state) setStateName(u.state);
          if (u.pin) setPin(u.pin);
          if (u.phone) setPhone(u.phone);
          if (u.country) setCountry(u.country);
        }
      })
      .catch((e) => console.error(e));
  }, [userData]);
  const subtotal = items.reduce((s, it) => s + it.price * (it.quantity || 1), 0);
  const shipping = 0;
  const total = subtotal + shipping;

  function applyCoupon() {
    setIsApplyingCoupon(true);
    setTimeout(() => {
      if (coupon.trim().toUpperCase().includes("SAVE")) {
        toast.success("Coupon applied!");
      } else {
        toast.error("Invalid coupon");
      }
      setIsApplyingCoupon(false);
    }, 750);
  }

  async function saveBillingToUser(userId: string) {
    try {
      await fetch(`/api/users`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: userId,
          firstName,
          lastName,
          phone,
          country,
          address,
          apt,
          city,
          state: stateName,
          pin,
        }),
      });
    } catch (err) {
      console.error("Failed to save billing info", err);
    }
  }

  async function handlePayNow() {
    if (!userData) return toast.error("Please login to proceed");
    if (!firstName || !address || !city || !pin) {
      toast.error("Please fill required shipping fields");
      return;
    }

    setIsPaying(true);

    const shippingAddress = {
      firstName,
      lastName,
      country,
      address,
      apt,
      city,
      state: stateName,
      pin,
      phone,
    };

    try {
      await saveBillingToUser(userData.id);

      const res = await fetch(`/api/order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: userData.id,
          email: userData.email,
          items,
          shippingAddress,
          total,
          paymentMethod,
        }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data?.message || "Order creation failed");

      // If razorpay, open checkout
      if (data.razorpayOrder) {
        // load script
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        document.body.appendChild(script);
        script.onload = () => {
          const options: any = {
            key: data.key_id,
            amount: data.razorpayOrder.amount,
            currency: data.razorpayOrder.currency,
            name: "Bullion",
            description: "Order Payment",
            order_id: data.razorpayOrder.id,
            handler: async function (response: any) {
              try {
                const verifyRes = await fetch(`/api/order`, {
                  method: "PATCH",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    razorpay_payment_id: response.razorpay_payment_id,
                    razorpay_order_id: response.razorpay_order_id,
                    razorpay_signature: response.razorpay_signature,
                    orderId: data.order._id,
                  }),
                });

                const verifyData = await verifyRes.json();
                if (!verifyRes.ok) throw new Error(verifyData?.message || "Verification failed");
                toast.success("Payment successful");
                // notify other components (Sidecart) to refresh
                window.dispatchEvent(new Event('cartUpdated'));
                // redirect to orders or show confirmation
                window.location.href = "/";
              } catch (err) {
                console.error(err);
                toast.error("Payment verification failed");
              }
            },
            prefill: {
              name: firstName + (lastName ? " " + lastName : ""),
              email: userData.email,
              contact: phone,
            },
          };

          // @ts-ignore
          const rzp = new window.Razorpay(options);
          rzp.open();
        };
      } else {
        toast.success("Order created. Please complete payment on delivery if COD.");
        // notify other components to refresh cart
        window.dispatchEvent(new Event('cartUpdated'));
        window.location.href = "/";
      }
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Payment failed");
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
                className={`flex items-start gap-3 p-3 rounded-md border ${paymentMethod === "razorpay" ? "border-blue-400 bg-blue-50" : "border-gray-200"} cursor-pointer`}
                onClick={() => setPaymentMethod("razorpay")}
              >
                <input type="radio" name="payment" checked={paymentMethod === "razorpay"} readOnly className="mt-1" />
                <div className="flex-1">
                  <div className="font-medium">Razorpay (UPI, Cards & NetBanking)</div>
                  <div className="text-sm text-gray-500 mt-1">You'll be redirected to Razorpay to complete your purchase.</div>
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
                  <input placeholder="First name" className="input border rounded-md p-2 w-full" />
                  <input placeholder="Last name" className="input border rounded-md p-2 w-full" />
                  <input placeholder="Address" className="input border rounded-md p-2 w-full" />
                  <div className="grid grid-cols-3 gap-4">
                    <input placeholder="City" className="input border rounded-md p-2 w-full" />
                    <select className="border rounded-md px-3 py-2 bg-white">
                      <option>State</option>
                    </select>
                    <input placeholder="PIN code" className="input border rounded-md p-2 w-full" />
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
            {/* Product rows from cart */}
            {items.length === 0 ? (
              <div className="text-sm text-gray-500">Your cart is empty.</div>
            ) : (
              <div className="space-y-4 border-b pb-4">
                {items.map((it) => (
                  <div key={it._id} className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-md bg-gray-100 flex items-center justify-center overflow-hidden">
                      <img src={it.image || '/assets/product-placeholder.png'} alt={it.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium">{it.title}</div>
                          <div className="text-xs text-gray-500">{it.weight}</div>
                          <div className="text-xs text-gray-400">Qty: {it.quantity}</div>
                        </div>
                        <div className="text-sm font-medium">₹{(it.price * (it.quantity || 1)).toFixed(2)}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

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
                <span>TOTAL SAVINGS ₹0.00</span>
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
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}

