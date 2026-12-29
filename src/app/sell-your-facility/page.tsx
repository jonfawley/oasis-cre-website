import type { Metadata } from "next";
import { InquiryForm } from "@/components/InquiryForm";

export const metadata: Metadata = {
  title: "Sell your facility",
  description:
    "Request a free broker opinion of value from Oasis Investment Sales for a self-storage facility.",
};

export default function SellPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Sell your facility</p>
          <h1>Request a free broker opinion of value.</h1>
          <p className="lede">
            Tell Oasis about the facility. The team will follow up with a confidential conversation
            about value, timing, and whether a sale process is the right next step.
          </p>
        </div>
      </section>
      <section className="section-tight">
        <div className="wrap grid-2">
          <div>
            <h2>What happens next</h2>
            <p>Oasis reviews the information you provide and contacts you directly. There is no obligation to list the property.</p>
            <ul>
              <li>Seller representation for self-storage facilities nationwide</li>
              <li>Broker opinion of value</li>
              <li>Buyer outreach and matching</li>
              <li>In-house offering memorandum and underwriting</li>
            </ul>
            <p>Prefer to talk now? Call (937) 602-5193 or email jfawley@oasis-cre.com.</p>
          </div>
          <div className="panel">
            <h2>Facility details</h2>
            <InquiryForm formType="bov" submitLabel="Request a broker opinion of value" />
          </div>
        </div>
      </section>
    </>
  );
}
