import listingsFile from "../../data/listings.json";

export type ListingStatus = "new" | "active" | "closed";

export type ListingContact = {
  name: string;
  email: string;
  title?: string;
  phone?: string;
};

export type Listing = {
  id: string;
  name: string;
  city: string;
  state: string;
  address?: string;
  price: string;
  propertyType?: string;
  units?: number;
  rentableSquareFeet?: number;
  buildingSquareFeet?: number;
  description: string;
  photo: string;
  omRequestLink: string;
  omRequestHref?: string;
  status: ListingStatus;
  contacts: ListingContact[];
};

const CLOSED_LISTING_ORDER = [
  "aplus-pensacola-portfolio",
  "east-lansing-storage",
  "cubesmart-south-plainfield",
  "thomasville-self-storage",
  "mountain-shore-mini-storage",
];

const listings = (listingsFile.listings as Listing[]).map((listing) => ({
  ...listing,
  contacts: listing.contacts ?? [],
}));

const INDUSTRIAL_BLVD_LISTING_ID = "industrial-blvd-office-park";
const INDUSTRIAL_BLVD_PUBLIC_DATE = "2027-02-01";

function todayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

function isEmbargoed(listing: Listing): boolean {
  if (listing.id !== INDUSTRIAL_BLVD_LISTING_ID) return false;
  return todayIsoDate() < INDUSTRIAL_BLVD_PUBLIC_DATE;
}

function visibleListings(): Listing[] {
  return listings.filter((listing) => !isEmbargoed(listing));
}

export function isOpenListing(listing: Listing): boolean {
  return listing.status === "new" || listing.status === "active";
}

export function listingStatusLabel(listing: Listing): string {
  if (listing.status === "new") return "New Listing";
  if (listing.status === "active") return "Available";
  return "Closed";
}

export function listingPriceLabel(listing: Listing): string {
  if (listing.status === "closed") return "Confidential";
  return listing.price;
}

export function cityStateLabel(listing: Listing): string {
  if (listing.city && listing.state) return `${listing.city}, ${listing.state}`;
  return listing.city || listing.state || "";
}

export function getListings(): Listing[] {
  return visibleListings();
}

export function getAvailableListings(): Listing[] {
  return visibleListings().filter(isOpenListing);
}

export function getSoldListings(): Listing[] {
  const closed = visibleListings().filter((listing) => listing.status === "closed");
  return [...closed].sort((a, b) => {
    const aIndex = CLOSED_LISTING_ORDER.indexOf(a.id);
    const bIndex = CLOSED_LISTING_ORDER.indexOf(b.id);
    return (aIndex === -1 ? CLOSED_LISTING_ORDER.length : aIndex) - (bIndex === -1 ? CLOSED_LISTING_ORDER.length : bIndex);
  });
}

export function getListing(id: string): Listing | undefined {
  return visibleListings().find((listing) => listing.id === id);
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(value);
}

export function locationLabel(listing: Listing): string {
  if (listing.address) return listing.address;
  return cityStateLabel(listing);
}

export function listingSummary(listing: Listing): string {
  const place = locationLabel(listing);
  if (listing.propertyType && typeof listing.buildingSquareFeet === "number") {
    return `${listing.name} in ${place}. ${listing.propertyType}. ${formatNumber(listing.buildingSquareFeet)} square feet.`;
  }
  const units = typeof listing.units === "number" ? `${formatNumber(listing.units)} units` : "";
  const area = typeof listing.rentableSquareFeet === "number"
    ? `${formatNumber(listing.rentableSquareFeet)} rentable square feet`
    : "";
  const facts = [units, area].filter(Boolean).join(", ");
  return `${listing.name} in ${place}. ${listing.description}.${facts ? ` ${facts}.` : ""}`;
}
