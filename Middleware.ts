import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

export function proxy(req: NextRequest) {
  const token = req.cookies.get("token")?.value;

  if (req.nextUrl.pathname.startsWith("/admin")) {

    if (!token) {
      return NextResponse.redirect(new URL("/?login_model=true", req.url));
    }

    try {
      const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);

      if (decoded.role !== "admin") {
        return NextResponse.redirect(new URL("/", req.url));
      }

    } catch (err) {
      return NextResponse.redirect(new URL("/", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
