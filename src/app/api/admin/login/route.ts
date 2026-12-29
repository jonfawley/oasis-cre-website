import { NextResponse } from "next/server";
import {
  adminCookieName,
  configuredAdminPassword,
  passwordsMatch,
  publishedApp,
  sameOrigin,
  sessionSecret,
  signSession,
} from "@/lib/admin";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return NextResponse.json({ error: "Request blocked." }, { status: 403 });
  }

  const expected = configuredAdminPassword();
  if (!expected) {
    if (publishedApp()) {
      return NextResponse.json({ error: "Submission review is not configured yet." }, { status: 503 });
    }
  }

  const body = (await request.json().catch(() => ({}))) as { password?: string };
  const provided = String(body.password ?? "");
  const localOpen = !publishedApp() && !expected;
  if (!localOpen && !passwordsMatch(provided, expected)) {
    return NextResponse.json({ error: "That password is not correct." }, { status: 401 });
  }

  const token = signSession(await sessionSecret());
  const response = NextResponse.json({ ok: true });
  response.cookies.set(adminCookieName(), token, {
    httpOnly: true,
    sameSite: "lax",
    secure: publishedApp(),
    path: "/",
    maxAge: 60 * 60 * 12,
  });
  return response;
}
