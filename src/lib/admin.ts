import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { sql } from "./db";

const COOKIE = "oasis_admin";

export function adminCookieName(): string {
  return COOKIE;
}

export function publishedApp(): boolean {
  return (process.env.CURSOR_APP_ID?.trim() ?? "") !== "";
}

export function configuredAdminPassword(): string {
  return process.env.SUBMISSIONS_VIEW_PASSWORD?.trim() ?? "";
}

export async function sessionSecret(): Promise<string> {
  const existing = await sql<{ value: string }>("select value from app_secrets where name = $1", [
    "admin_session",
  ]);
  if (existing[0]?.value) return existing[0].value;
  const value = randomBytes(32).toString("hex");
  await sql(
    "insert into app_secrets (name, value) values ($1, $2) on conflict (name) do nothing",
    ["admin_session", value],
  );
  const stored = await sql<{ value: string }>("select value from app_secrets where name = $1", [
    "admin_session",
  ]);
  return stored[0]?.value ?? value;
}

export function signSession(secret: string): string {
  const issued = Date.now().toString();
  const mac = createHmac("sha256", secret).update(issued).digest("hex");
  return `${issued}.${mac}`;
}

export function verifySession(secret: string, token: string | undefined): boolean {
  if (!token) return false;
  const [issued, mac] = token.split(".");
  if (!issued || !mac) return false;
  const age = Date.now() - Number(issued);
  if (!Number.isFinite(age) || age < 0 || age > 1000 * 60 * 60 * 12) return false;
  const expected = createHmac("sha256", secret).update(issued).digest("hex");
  const a = Buffer.from(mac);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function passwordsMatch(provided: string, expected: string): boolean {
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function sameOrigin(request: Request): boolean {
  const site = request.headers.get("sec-fetch-site");
  if (site) return site === "same-origin" || site === "none";
  const origin = request.headers.get("origin");
  return Boolean(origin);
}
