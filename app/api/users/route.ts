
import { connectDB } from "@/lib/db";
import User from "@/lib/models/register";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (id) {
      const user = await User.findById(id).lean();
      if (!user) return NextResponse.json({ message: "User not found" }, { status: 404 });
      return NextResponse.json({ user });
    }

    const users = await User.find().lean().sort({ createdAt: -1 });

    return NextResponse.json({ users });
  } catch (error) {
    console.log("Collection GET Error:", error);

    return NextResponse.json(
      { message: "Failed to fetch collections" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    await connectDB();

    const body = await req.json();
    const { id, firstName, lastName, phone, country, address, apt, city, state, pin } = body;

    if (!id) return NextResponse.json({ message: "id is required" }, { status: 400 });

    const updated = await User.findByIdAndUpdate(
      id,
      { $set: { firstName, lastName, phone, country, address, apt, city, state, pin } },
      { new: true }
    );

    if (!updated) return NextResponse.json({ message: "User not found" }, { status: 404 });

    return NextResponse.json({ message: "User updated", user: updated });
  } catch (err) {
    console.error("Users PATCH Error:", err);
    return NextResponse.json({ message: "Failed to update user" }, { status: 500 });
  }
}