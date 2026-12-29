import Link from "next/link";
import { ListingCard } from "@/components/ListingCard";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { TrackRecordSection } from "@/components/TrackRecordSection";
import { getAvailableListings } from "@/lib/listings";

export default function HomePage() {
  const available = getAvailableListings();

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="eyebrow">Self-storage investment sales</p>
          <h1>Trusted advisors in self-storage investment sales.</h1>
          <p>
            Oasis advises owners and buyers on self-storage investment sales nationwide.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-gold" href="/sell-your-facility">Request a free broker opinion of value</Link>
            <Link className="btn btn-light" href="/buyers">Join the buyer list</Link>
          </div>
        </div>
      </section>

      <section className="section brand-blurb">
        <div className="wrap">
          <p>
            Oasis is named for the place every owner is working toward, the point where years of building a facility turn into the outcome they planned for. Our job is to get you there with honest advice, the right buyers, and a clean close.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid-2">
          <article className="panel">
            <p className="kicker">For owners</p>
            <h2>Sell with a specialist, not a generalist desk.</h2>
            <p>
              Oasis represents self-storage sellers nationwide. The work includes pricing guidance,
              buyer outreach, in-house offering memorandums, and underwriting through closing.
            </p>
            <Link className="btn btn-primary" href="/sell-your-facility">Start a confidential conversation</Link>
          </article>
          <article className="panel">
            <p className="kicker">For buyers</p>
            <h2>See offerings and get matched to the next one.</h2>
            <p>
              Review current listings, request an offering memorandum, or join the buyer list
              so Oasis can share new self-storage opportunities that fit your criteria.
            </p>
            <Link className="btn btn-secondary" href="/listings">View current listings</Link>
          </article>
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Current offerings</p>
            <h2>Featured listings</h2>
            <p className="lede">Current offerings from the Oasis desk. Pricing is shown when an asking price is available, and otherwise by call for offers.</p>
          </div>
          {available.length > 0 ? (
            <div className="listing-grid">
              {available.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          ) : (
            <div className="panel">
              <h3>New offerings are shared with the buyer list first.</h3>
              <p>Join the list to receive the next self-storage opportunity from Oasis.</p>
              <Link className="btn btn-primary" href="/buyers">Join the buyer list</Link>
            </div>
          )}
          <div className="hero-actions">
            <Link className="btn btn-secondary" href="/listings">See all listings</Link>
          </div>
        </div>
      </section>

      <TrackRecordSection showPageLink />

      <TestimonialsSection />

      <section className="section section-alt">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Why Oasis</p>
            <h2>Institutional process, with a specialist team.</h2>
            <p className="lede">
              Oasis Investment Sales is a nationwide commercial real estate brokerage specializing
              in self-storage, with a focus on client success and careful execution.
            </p>
          </div>
          <div className="grid-3">
            <article className="card">
              <h3>Seller representation</h3>
              <p>Oasis takes a personalized approach so each sale is handled with precision, from preparation through closing.</p>
            </article>
            <article className="card">
              <h3>In-house materials</h3>
              <p>Offering memorandums and underwriting are prepared in house, so buyers see a clear picture of the asset.</p>
            </article>
            <article className="card">
              <h3>Buyer matching</h3>
              <p>Qualified buyers can join the list and hear about new offerings that match their markets and criteria.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="wrap">
          <div className="panel">
            <h3>Talk with Oasis</h3>
            <p>Call (937) 602-5193 or email jfawley@oasis-cre.com. The office is in St. Petersburg, Florida, and the team works nationwide.</p>
            <Link className="btn btn-primary" href="/contact">Contact Oasis</Link>
          </div>
        </div>
      </section>
    </>
  );
}
