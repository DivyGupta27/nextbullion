// Next.js App Router API (app/api/collectionprod/route.ts or similar)
import { connectDB } from "@/lib/db";
import Collection from "@/lib/models/collection";
import Product from "@/lib/models/product";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const slug = searchParams.get("slug");

    if (!slug) return NextResponse.json({ message: "Slug is required" }, { status: 400 });

    const products = await Product.findOne({slug}).lean();

    return NextResponse.json({products });
  } catch (err) {
    console.error("Collection GET Error:", err);
    return NextResponse.json({ message: "Failed to fetch products" }, { status: 500 });
  }
}
