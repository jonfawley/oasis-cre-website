import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Self-storage investment sales, seller representation, broker opinions of value, buyer matching, and in-house offering memorandums from Oasis Investment Sales.",
};

const services = [
  {
    title: "Self-storage investment sales",
    body: "Oasis is a nationwide brokerage specializing in self-storage. The firm works with owners and investors on acquisitions, dispositions, and advisory assignments across the United States.",
  },
  {
    title: "Seller representation",
    body: "For owners preparing to sell, Oasis manages the sale process with a hands-on approach: positioning, buyer outreach, negotiation, and coordination through closing.",
  },
  {
    title: "Broker opinions of value",
    body: "Owners can request a free broker opinion of value. Oasis reviews the facility and the market so the owner can decide whether and how to proceed.",
  },
  {
    title: "Buyer matching",
    body: "Buyers can join the Oasis buyer list. The team uses that list to share new offerings and match qualified buyers with self-storage opportunities.",
  },
  {
    title: "Offering memorandums and underwriting",
    body: "Oasis prepares offering memorandums and underwriting in house, giving buyers a consistent package for review and giving sellers a controlled release of information.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Services</p>
          <h1>Advisory and investment sales for self-storage only.</h1>
          <p className="lede">
            Whether you are buying, selling, or seeking advisory services, Oasis combines market knowledge
            with a tailored process for self-storage owners and investors.
          </p>
        </div>
      </section>
      <section className="section-tight">
        <div className="wrap grid-2">
          {services.map((service) => (
            <article className="card" key={service.title}>
              <h2>{service.title}</h2>
              <p>{service.body}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="wrap grid-2">
          <div className="panel">
            <h2>Owners</h2>
            <p>Request a free broker opinion of value and a confidential conversation about a sale.</p>
            <Link className="btn btn-primary" href="/sell-your-facility">Sell your facility</Link>
          </div>
          <div className="panel">
            <h2>Buyers</h2>
            <p>Join the buyer list for new offerings, or review the current listings.</p>
            <Link className="btn btn-secondary" href="/buyers">Join the buyer list</Link>
          </div>
        </div>
      </section>
    </>
  );
}
