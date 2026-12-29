import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InquiryForm } from "@/components/InquiryForm";
import { formatNumber, getListing, getListings, isOpenListing, listingPriceLabel, listingStatusLabel, listingSummary, locationLabel } from "@/lib/listings";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getListings().map((listing) => ({ slug: listing.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const listing = getListing(slug);
  if (!listing) return { title: "Listing" };
  return {
    title: listing.name,
    description: listingSummary(listing),
  };
}

export default async function ListingDetailPage({ params }: Props) {
  const { slug } = await params;
  const listing = getListing(slug);
  if (!listing) notFound();

  return (
    <section className="section">
      <div className="wrap">
        <p className="eyebrow">{listingStatusLabel(listing)}</p>
        <div className="detail-hero">
          <div className="detail-photo">
            <Image src={listing.photo} alt={listing.name} width={1400} height={960} priority />
          </div>
          <div>
            <h1>{listing.name}</h1>
            <p className="lede">{locationLabel(listing)}</p>
            {listing.description && listing.description !== listing.propertyType ? <p>{listing.description}</p> : null}
            <div className="facts">
              {listing.propertyType ? <span>{listing.propertyType}</span> : null}
              {typeof listing.units === "number" ? (
                <span><strong>{formatNumber(listing.units)}</strong> units</span>
              ) : null}
              {typeof listing.rentableSquareFeet === "number" ? (
                <span><strong>{formatNumber(listing.rentableSquareFeet)}</strong> rentable square feet</span>
              ) : null}
              {typeof listing.buildingSquareFeet === "number" ? (
                <span><strong>{formatNumber(listing.buildingSquareFeet)}</strong> square feet</span>
              ) : null}
              <span><strong>{listingPriceLabel(listing)}</strong></span>
            </div>
            <div className="hero-actions">
              {listing.omRequestLink ? (
                <a className="btn btn-primary" href={listing.omRequestLink} rel="noreferrer" target="_blank">
                  Offering memorandum
                </a>
              ) : listing.omRequestHref?.startsWith("/") ? (
                <Link className="btn btn-primary" href={listing.omRequestHref}>
                  Request the offering memorandum
                </Link>
              ) : null}
              <Link className="btn btn-secondary" href="/contact">Ask about this listing</Link>
            </div>
            {listing.contacts.length > 0 ? (
              <p className="meta" style={{ marginTop: 18 }}>
                {listing.contacts.map((contact) => (
                  <span key={contact.email}>
                    {contact.name}
                    {contact.title ? `, ${contact.title}` : ""}
                    {contact.phone ? (
                      <>
                        <br />
                        <a href={`tel:+1${contact.phone.replace(/\D/g, "")}`}>{contact.phone}</a>
                      </>
                    ) : null}
                    <br />
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                    <br />
                  </span>
                ))}
              </p>
            ) : null}
          </div>
        </div>
        {isOpenListing(listing) ? (
          <div className="panel" style={{ marginTop: 36 }} id="request-om">
            <h2>Request details</h2>
            <p>Send a note about this listing. Oasis will follow up with next steps.</p>
            <InquiryForm formType="om" listingId={listing.id} submitLabel="Request listing details" />
          </div>
        ) : null}
      </div>
    </section>
  );
}
