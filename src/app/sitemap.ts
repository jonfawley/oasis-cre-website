import type { MetadataRoute } from "next";
import { getListings } from "@/lib/listings";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/services", "/listings", "/track-record", "/team", "/sell-your-facility", "/buyers", "/contact", "/privacy"];
  const listingPages = getListings().map((listing) => `/listings/${listing.id}`);

  return [...pages, ...listingPages].map((path) => ({
    url: `${site.url}${path || "/"}`,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));
}
