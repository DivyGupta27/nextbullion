
import { connectDB } from "@/lib/db";
import User from "@/lib/models/register";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await connectDB();

    const users = await User.find().lean().sort({ createdAt: -1 });

    return NextResponse.json({
      users,
    });
  } catch (error) {
    console.log("Collection GET Error:", error);

    return NextResponse.json(
      { message: "Failed to fetch collections" },
      { status: 500 }
    );
  }
}