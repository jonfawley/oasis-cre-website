import type { Metadata } from "next";
import { InquiryForm } from "@/components/InquiryForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Oasis Investment Sales about a self-storage listing, a sale, or a buyer search.",
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Contact</p>
          <h1>Let us know how Oasis can help.</h1>
          <p className="lede">Questions about a listing, a sale, or a buyer search can come through this form, by phone, or by email.</p>
        </div>
      </section>
      <section className="section-tight">
        <div className="wrap grid-2">
          <div className="panel">
            <h2>Send a message</h2>
            <InquiryForm formType="contact" submitLabel="Send message" />
          </div>
          <div>
            <h2>Oasis Investment Sales</h2>
            <p>
              <a href={site.phoneHref}>{site.phone}</a>
              <br />
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <p>
              {site.addressLines[0]}
              <br />
              {site.addressLines[1]}
            </p>
            <p>Jon Fawley, Founder and President</p>
            <p>Storm Smitherman, <a href="mailto:storm@oasis-cre.com">storm@oasis-cre.com</a></p>
            <p>Keegan Kelly, <a href="mailto:keegan@oasis-cre.com">keegan@oasis-cre.com</a></p>
          </div>
        </div>
      </section>
    </>
  );
}
