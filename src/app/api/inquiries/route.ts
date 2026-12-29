import { NextResponse } from "next/server";
import { sameOrigin } from "@/lib/admin";
import { syncInquiryToClose } from "@/lib/close";
import { notifyJon, parseInquiry, saveInquiry, updateInquiryEmailStatus } from "@/lib/inquiries";

export const runtime = "nodejs";

const recent = new Map<string, number>();

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return NextResponse.json({ error: "Request blocked." }, { status: 403 });
  }

  const length = Number(request.headers.get("content-length") || "0");
  if (length > 20000) {
    return NextResponse.json({ error: "Submission is too large." }, { status: 413 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid submission." }, { status: 400 });
  }

  if (String(body.website ?? "").trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const parsed = parseInquiry(body);
  if ("error" in parsed) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const stamp = recent.get(parsed.email) ?? 0;
  if (Date.now() - stamp < 15000) {
    return NextResponse.json({ error: "Please wait a moment before sending another request." }, { status: 429 });
  }
  recent.set(parsed.email, Date.now());

  try {
    await saveInquiry(parsed, "stored");
  } catch {
    return NextResponse.json({ error: "The request could not be saved. Please call or email Oasis." }, { status: 500 });
  }

  try {
    const emailStatus = await notifyJon(parsed);
    await updateInquiryEmailStatus(parsed.email, emailStatus).catch(() => undefined);
  } catch {
    await updateInquiryEmailStatus(parsed.email, "stored_email_failed").catch(() => undefined);
  }

  try {
    await syncInquiryToClose(parsed);
  } catch {
    // Close delivery must never undo a saved inquiry.
  }

  return NextResponse.json({ ok: true });
}
