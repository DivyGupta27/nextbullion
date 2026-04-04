import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Product from "@/lib/models/product";

// GET all products
export async function GET(request: Request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const protitle = searchParams.get("title");
    let products;
    if (protitle && protitle.trim() !== "") {
      const regex = new RegExp(protitle, "i");
      products = await Product.find({ title: { $regex: regex } }).lean().sort({ createdAt: -1 }).limit(100);
    } else {
      products = await Product.find().lean().sort({ createdAt: -1 });
    }

    return NextResponse.json({ products });
  } catch (error) {
    console.log("Product GET Error:", error);

    return NextResponse.json(
      { message: "Failed to fetch products" },
      { status: 500 }
    );
  }
}
