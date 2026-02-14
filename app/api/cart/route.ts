import { connectDB } from "@/lib/db";
import Cart from "@/lib/models/cart";
import Collection from "@/lib/models/collection";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        await connectDB();

        const body = await req.json();
        const { user_id, email,product_id, title, price, quantity, weight, image } = body;
        if (!user_id || !email || !product_id || !title || !price || !quantity || !weight || !image) {
            return NextResponse.json(
                { message: "Missing required fields" },
                { status: 400 }
            );
        }
        const cart = await Cart.create({
            user_id, 
            email, 
            product_id,
            title, 
            price,
            quantity,
            weight, 
            image
        });

        return NextResponse.json(
            { message: "Cart created successfully", cart },
            { status: 201 }
        );
    } catch (error) {
        console.error("cart creation error:", error);
        return NextResponse.json(
            { message: "Something went wrong" },
            { status: 500 }
        );
    }
}


export async function GET(request: Request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const user_id = searchParams.get("user_id");


    if (!user_id) return NextResponse.json({ message: "user_id is required" }, { status: 400 });

    const usercart = await Cart.find({ user_id }).lean();
    if (!usercart) return NextResponse.json({ message: "cart not found" }, { status: 404 });

    return NextResponse.json({usercart});
  } catch (err) {
    console.error("Collection GET Error:", err);
    return NextResponse.json({ message: "Failed to fetch products" }, { status: 500 });
  }
}


export async function DELETE(req: Request) {
  try {
    await connectDB();
    const { id } = await req.json();
    const deletedProduct = await Cart.findByIdAndDelete(id);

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

export async function PATCH(req: Request) {
  try {
    await connectDB();
    const { id, quantity } = await req.json();

    if (!id || typeof quantity !== 'number') {
      return NextResponse.json({ message: 'id and quantity are required' }, { status: 400 });
    }

    const updated = await Cart.findByIdAndUpdate(
      id,
      { $set: { quantity } },
      { new: true }
    );

    if (!updated) {
      return NextResponse.json({ message: 'Cart item not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Quantity updated', cart: updated });
  } catch (error) {
    console.error('Cart PATCH Error:', error);
    return NextResponse.json({ message: 'Failed to update quantity' }, { status: 500 });
  }
}