
import { connectDB } from "@/lib/db";
import Faq from "@/lib/models/faq";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await connectDB();

    const faq = await Faq.find().lean().sort({ createdAt: -1 });

    return NextResponse.json({
      faq,
    });
  } catch (error) {
    console.log("Collection GET Error:", error);

    return NextResponse.json(
      { message: "Failed to fetch collections" },
      { status: 500 }
    );
  }
}