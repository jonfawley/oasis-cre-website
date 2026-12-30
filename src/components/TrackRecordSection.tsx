import Link from "next/link";
import { TrackRecordMap } from "@/components/TrackRecordMap";
import { getTrackRecordDeals, trackRecordDealName } from "@/lib/track-record";

type Props = {
  heading?: "h1" | "h2";
  showPageLink?: boolean;
};

export function TrackRecordSection({ heading = "h2", showPageLink = false }: Props) {
  const deals = getTrackRecordDeals();
  const Heading = heading;

  return (
    <>
      <section className="track-banner" id="track-record">
        <div className="wrap">
          <p className="eyebrow">Track record</p>
          <Heading>Over $200,000,000 sold</Heading>
          {showPageLink ? (
            <div className="hero-actions">
              <Link className="btn btn-gold" href="/track-record">View the full track record</Link>
            </div>
          ) : null}
        </div>
      </section>
      <section className="section-tight">
        <div className="wrap">
          <TrackRecordMap deals={deals} />
          <ol className="track-list">
            {deals.map((deal) => (
              <li key={deal.id}>
                <strong>{trackRecordDealName(deal)}</strong>
                <span>{deal.location}</span>
              </li>
            ))}
          </ol>
          <p className="track-disclaimer">*Transactions completed by Jon Fawley while at Marcus & Millichap.</p>
        </div>
      </section>
    </>
  );
}
