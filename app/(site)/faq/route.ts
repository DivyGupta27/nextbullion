import { connectDB } from "@/lib/db";
import Faq from "@/lib/models/faq";

import { NextResponse } from "next/server";
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
export async function POST(req: Request) {
  try {
    await connectDB();

    const body = await req.json();
    await delay(2000);
    const faq = await Faq.create(body);

    return NextResponse.json(
      { message: "message saved successfully", faq },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 }
    );
  }
}
