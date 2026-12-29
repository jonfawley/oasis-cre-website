import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { getListings } from "@/lib/listings";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const headerList = await headers();
  const host = headerList.get("x-forwarded-host") || headerList.get("host") || "localhost:3000";
  const proto = headerList.get("x-forwarded-proto") || (host.includes("localhost") ? "http" : "https");
  const base = `${proto}://${host}`;
  const pages = ["", "/services", "/listings", "/track-record", "/team", "/sell-your-facility", "/buyers", "/contact", "/privacy"];
  const listingPages = getListings().map((listing) => `/listings/${listing.id}`);

  return [...pages, ...listingPages].map((path) => ({
    url: `${base}${path || "/"}`,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));
}
