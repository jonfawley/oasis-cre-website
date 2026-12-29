import type { Metadata } from "next";
import { TrackRecordSection } from "@/components/TrackRecordSection";

export const metadata: Metadata = {
  title: "Track Record",
  description: "Over $200,000,000 sold",
};

export default function TrackRecordPage() {
  return <TrackRecordSection heading="h1" />;
}
