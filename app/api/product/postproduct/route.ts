import { connectDB } from "@/lib/db";
import Product from "@/lib/models/product";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    await connectDB();

    const body = await req.json();

    const { title,slug, category, description, images, wap } = body;

    console.log("Received product data:", {
      title,
      slug,
      category,
      description,
      images,
      wap,
    });

    // Basic validation
    if (!title || !slug || !category || !wap || wap.length === 0) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    // Optional: validate weight entries
    const invalidWeight = wap.some(
      (item: any) => !item.weight || !item.price
    );

    if (invalidWeight) {
      return NextResponse.json(
        { message: "Invalid weight/price entries" },
        { status: 400 }
      );
    }

    const product = await Product.create({
      title,
      slug,
      category,
      description,
      images,
      wap,
    });

    return NextResponse.json(
      { message: "Product created successfully", product },
      { status: 201 }
    );
  } catch (error) {
    console.error("Product creation error:", error);
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 }
    );
  }
}
