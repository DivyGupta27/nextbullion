import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json(
    { message: "Logged out" },
    { status: 200 }
  );

  // ✅ Delete cookie
  response.cookies.delete("token");

  return response;
}
