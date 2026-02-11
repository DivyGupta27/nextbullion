import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Product from "@/lib/models/product";

// GET all products
export async function GET() {
  try {
    await connectDB();

    const products = await Product.find().lean().sort({ createdAt: -1 });

    return NextResponse.json({
      products,
    });
  } catch (error) {
    console.log("Product GET Error:", error);

    return NextResponse.json(
      { message: "Failed to fetch products" },
      { status: 500 }
    );
  }
}
