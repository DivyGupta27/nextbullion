// app/api/auth/signup/route.ts
import { connectDB } from "@/lib/db";
import User from "@/lib/models/register";
import bcrypt from "bcryptjs";

import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { email, password } = await req.json();

  const hashedPassword = await bcrypt.hash(password, 10);

try{
    await connectDB();
    // await delay(2000);
    const user = await User.create({ email, password: hashedPassword });

    return NextResponse.json(
        { message: "User created successfully", user },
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
