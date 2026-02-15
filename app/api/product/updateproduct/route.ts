import { connectDB } from "@/lib/db";
import Product from "@/lib/models/product";
import { NextResponse } from "next/server";

export async function PUT(req: Request) {
  try {
    await connectDB();

    const body = await req.json();

    const { _id, title,slug, category, description, wap, images, isActive } = body;

    if (!_id) {
      return NextResponse.json(
        { message: "Product ID is required" },
        { status: 400 }
      );
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      _id,
      {
        title,
        slug,
        category,
        description,
        wap,
        images,        // 👈 add this
        isActive,
      },
      { new: true }
    );

    if (!updatedProduct) {
      return NextResponse.json(
        { message: "Product not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: "Product updated successfully", product: updatedProduct },
      { status: 200 }
    );
  } catch (error) {
    console.error("Update error:", error);
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 }
    );
  }
}
