import trackRecordFile from "../../data/track-record.json";

export type TrackRecordPin = {
  city: string;
  state: string;
  lat: number;
  lng: number;
};

export type TrackRecordDeal = {
  id: string;
  name: string;
  location: string;
  pins: TrackRecordPin[];
  marcusMillichap: boolean;
};

type TrackRecordDealRecord = TrackRecordDeal & {
  closedSort: string;
};

export function getTrackRecordDeals(): TrackRecordDeal[] {
  return [...(trackRecordFile.deals as TrackRecordDealRecord[])]
    .sort((a, b) => b.closedSort.localeCompare(a.closedSort))
    .map(({ id, name, location, pins, marcusMillichap }) => ({
      id,
      name,
      location,
      pins,
      marcusMillichap: marcusMillichap === true,
    }));
}

export function trackRecordDealName(deal: TrackRecordDeal): string {
  return deal.marcusMillichap ? `${deal.name}*` : deal.name;
}
