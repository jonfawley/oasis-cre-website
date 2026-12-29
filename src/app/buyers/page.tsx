import type { Metadata } from "next";
import Link from "next/link";
import { InquiryForm } from "@/components/InquiryForm";

export const metadata: Metadata = {
  title: "Buyers",
  description: "Join the Oasis Investment Sales buyer list for self-storage offerings nationwide.",
};

export default function BuyersPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Buyers</p>
          <h1>Join the buyer list for new self-storage offerings.</h1>
          <p className="lede">
            Share your markets and acquisition criteria. Oasis will use that information to match you
            with current and upcoming self-storage opportunities.
          </p>
        </div>
      </section>
      <section className="section-tight">
        <div className="wrap grid-2">
          <div>
            <h2>What buyers receive</h2>
            <p>Buyer-list members can be contacted when a facility fits the criteria they share. Current offerings are also posted on the listings page.</p>
            <p><Link href="/listings">View current listings</Link></p>
          </div>
          <div className="panel">
            <h2>Buyer list</h2>
            <InquiryForm formType="buyer" submitLabel="Join the buyer list" />
          </div>
        </div>
      </section>
    </>
  );
}
