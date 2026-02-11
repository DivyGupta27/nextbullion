import { connectDB } from "@/lib/db";
import Product from "@/lib/models/product";
import { NextResponse } from "next/server";

export async function DELETE(req: Request) {
  try {
    await connectDB();
    const { id } = await req.json();
    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deletedProduct) {
      return NextResponse.json(
        { message: "Product not found" },
        { status: 404 }
      );
    }   

    return NextResponse.json({
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.log("Product DELETE Error:", error);

    return NextResponse.json(
      { message: "Failed to delete product" },
      { status: 500 }
    );
  }
}