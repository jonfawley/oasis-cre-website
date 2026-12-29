import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_DATE = "2027-02-01";

export function middleware(request: NextRequest) {
  const today = new Date().toISOString().slice(0, 10);
  if (today >= PUBLIC_DATE) return NextResponse.next();

  const path = request.nextUrl.pathname;
  const imageUrl = request.nextUrl.searchParams.get("url") ?? "";
  if (path === "/api/embargoed-photo" || imageUrl.includes("/api/embargoed-photo")) {
    return new NextResponse("Not found", { status: 404 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/api/embargoed-photo", "/_next/image"],
};
