import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <h2>{site.name}</h2>
          <p>Nationwide self-storage investment sales. Seller representation, buyer matching, and in-house offering memorandums.</p>
          <p>
            <a href={site.phoneHref}>{site.phone}</a>
            <br />
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
        <div>
          <h3>Office</h3>
          <p>
            {site.addressLines[0]}
            <br />
            {site.addressLines[1]}
          </p>
          <p>Fully remote brokerage. Florida license {site.license}.</p>
        </div>
        <div>
          <h3>Start here</h3>
          <p><Link href="/sell-your-facility">Sell your facility</Link></p>
          <p><Link href="/buyers">Join the buyer list</Link></p>
          <p><Link href="/listings">View listings</Link></p>
          <p><Link href="/track-record">Track record</Link></p>
          <p><Link href="/team">Team</Link></p>
          <p><Link href="/privacy">Privacy</Link></p>
        </div>
      </div>
      <div className="wrap fine">
        {site.legalName}. Florida brokerage license {site.license}. All rights reserved.
      </div>
    </footer>
  );
}
