import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const PUBLIC_DATE = "2027-02-01";

export async function GET() {
  const today = new Date().toISOString().slice(0, 10);
  if (today < PUBLIC_DATE) {
    return new NextResponse("Not found", { status: 404 });
  }

  const file = path.join(process.cwd(), "data/embargoed/industrial-blvd-office-park.jpg");
  const body = await readFile(file);
  return new NextResponse(body, {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
