import { NextRequest, NextResponse } from "next/server";

const OLD_HOST = "nexora-nine-ashen.vercel.app";
const NEW_ORIGIN = "https://hazakerm3ak.vercel.app";

export default function proxy(request: NextRequest) {
  const host = request.headers.get("host") || "";
  if (host === OLD_HOST) {
    const url = new URL(request.url);
    return NextResponse.redirect(`${NEW_ORIGIN}${url.pathname}${url.search}`, 308);
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/:path*",
};
