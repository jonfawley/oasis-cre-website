import Image from "next/image";
import Link from "next/link";
import {
  formatNumber,
  listingPriceLabel,
  listingStatusLabel,
  locationLabel,
  type Listing,
} from "@/lib/listings";

export function ListingCard({ listing }: { listing: Listing }) {
  const badgeClass =
    listing.status === "closed" ? "badge badge-closed" : listing.status === "new" ? "badge badge-new" : "badge badge-active";

  return (
    <Link className="listing-card" href={`/listings/${listing.id}`}>
      <div className="listing-photo">
        <Image
          src={listing.photo}
          alt={listing.name}
          width={1400}
          height={900}
          sizes="(max-width: 900px) 100vw, 50vw"
        />
        {listing.status === "active" ? null : <span className={badgeClass}>{listingStatusLabel(listing)}</span>}
      </div>
      <div className="listing-body">
        <h3>{listing.name}</h3>
        <div className="meta">{locationLabel(listing)}</div>
        {listing.description && listing.description !== listing.propertyType ? <p>{listing.description}</p> : null}
        <div className="facts">
          {listing.propertyType ? <span>{listing.propertyType}</span> : null}
          {typeof listing.units === "number" ? (
            <span><strong>{formatNumber(listing.units)}</strong> units</span>
          ) : null}
          {typeof listing.rentableSquareFeet === "number" ? (
            <span><strong>{formatNumber(listing.rentableSquareFeet)}</strong> NRSF</span>
          ) : null}
          {typeof listing.buildingSquareFeet === "number" ? (
            <span><strong>{formatNumber(listing.buildingSquareFeet)}</strong> SF</span>
          ) : null}
          <span><strong>{listingPriceLabel(listing)}</strong></span>
        </div>
      </div>
    </Link>
  );
}
