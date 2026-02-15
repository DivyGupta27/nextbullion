import { connectDB } from "@/lib/db";
import Order from "@/lib/models/order";
import Cart from "@/lib/models/cart";
import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import crypto from "crypto";

export async function POST(req: Request) {
  try {
    await connectDB();

    const body = await req.json();
    const { user_id, email, items, shippingAddress, total, paymentMethod } = body;

    if (!user_id || !email || !items || !shippingAddress || typeof total !== "number" || !paymentMethod) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
    }

    const order = await Order.create({
      user_id,
      email,
      items,
      shippingAddress,
      total,
      paymentMethod,
      paymentStatus: paymentMethod === "cod" ? "pending" : "created",
    });

    // If Razorpay payment, create razorpay order and return details
    if (paymentMethod === "razorpay") {
      const key_id = process.env.RAZORPAY_KEY_ID!;
      const key_secret = process.env.RAZORPAY_KEY_SECRET!;
      const razorpay = new Razorpay({ key_id, key_secret });

      const razorpayOrder = await razorpay.orders.create({
        amount: Math.round(total * 100),
        currency: "INR",
        receipt: order._id.toString(),
        payment_capture: true,
      });

      return NextResponse.json({ order, razorpayOrder, key_id });
    }

    // If COD, clear cart immediately (order created with pending payment)
    if (paymentMethod === "cod") {
      try {
        await Cart.deleteMany({ user_id });
      } catch (e) {
        console.error("Failed to clear cart for COD order:", e);
      }
    }

    return NextResponse.json({ order });
  } catch (err) {
    console.error("Order POST Error:", err);
    return NextResponse.json({ message: "Failed to create order" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    await connectDB();

    const body = await req.json();
    const { razorpay_payment_id, razorpay_order_id, razorpay_signature, orderId } = body;

    if (!razorpay_payment_id || !razorpay_order_id || !razorpay_signature || !orderId) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
    }

    const key_secret = process.env.RAZORPAY_KEY_SECRET!;
    const generated_signature = crypto
      .createHmac("sha256", key_secret)
      .update(razorpay_order_id + "|" + razorpay_payment_id)
      .digest("hex");

    if (generated_signature !== razorpay_signature) {
      return NextResponse.json({ message: "Invalid signature" }, { status: 400 });
    }

    const updated = await Order.findByIdAndUpdate(
      orderId,
      { paymentStatus: "paid", paymentInfo: { razorpay_payment_id, razorpay_order_id } },
      { new: true }
    );

    if (!updated) return NextResponse.json({ message: "Order not found" }, { status: 404 });

    // Clear user's cart after successful payment
    try {
      await Cart.deleteMany({ user_id: updated.user_id });
    } catch (e) {
      console.error("Failed to clear cart after payment:", e);
    }

    return NextResponse.json({ message: "Payment verified", order: updated });
  } catch (err) {
    console.error("Order PATCH Error:", err);
    return NextResponse.json({ message: "Failed to verify payment" }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const user_id = searchParams.get("user_id");

    if (!user_id) return NextResponse.json({ message: "user_id is required" }, { status: 400 });

    const orders = await Order.find({ user_id }).lean().sort({ createdAt: -1 });

    return NextResponse.json({ orders });
  } catch (err) {
    console.error("Order GET Error:", err);
    return NextResponse.json({ message: "Failed to fetch orders" }, { status: 500 });
  }
}
