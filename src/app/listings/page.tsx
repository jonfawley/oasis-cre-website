import type { Metadata } from "next";
import Link from "next/link";
import { ListingCard } from "@/components/ListingCard";
import { getAvailableListings, getSoldListings } from "@/lib/listings";

export const metadata: Metadata = {
  title: "Listings",
  description: "Current offerings and closed assignments from Oasis Investment Sales.",
};

export default function ListingsPage() {
  const listings = [...getAvailableListings(), ...getSoldListings()];

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Listings</p>
          <h1>Current offerings and closed assignments.</h1>
          <p className="lede">
            Active listings are offered by call for offers unless a price is shown. Join the buyer list
            to hear about the next offering.
          </p>
        </div>
      </section>
      <section className="section-tight">
        <div className="wrap">
          {listings.length > 0 ? (
            <div className="listing-grid">
              {listings.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          ) : (
            <div className="panel">
              <h3>No facilities are currently offered.</h3>
              <p>Join the buyer list and Oasis will share new self-storage offerings as they come to market.</p>
              <Link className="btn btn-primary" href="/buyers">Join the buyer list</Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
