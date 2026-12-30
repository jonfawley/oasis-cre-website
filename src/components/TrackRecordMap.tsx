"use client";

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";
import { trackRecordDealName, type TrackRecordDeal } from "@/lib/track-record";

type Props = {
  deals: TrackRecordDeal[];
};

export function TrackRecordMap({ deals }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let map: import("leaflet").Map | undefined;

    async function mount() {
      const leaflet = await import("leaflet");
      if (cancelled || !container) return;

      map = leaflet.map(container, {
        scrollWheelZoom: false,
        attributionControl: true,
        closePopupOnClick: false,
      });

      leaflet
        .tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
          maxZoom: 18,
        })
        .addTo(map);

      const bounds = leaflet.latLngBounds([]);

      for (const deal of deals) {
        for (const pin of deal.pins) {
          const marker = leaflet.marker([pin.lat, pin.lng], {
            title: `${trackRecordDealName(deal)}, ${pin.city}, ${pin.state}`,
            keyboard: true,
            icon: leaflet.divIcon({
              className: "track-pin",
              html: "<span></span>",
              iconSize: [18, 18],
              iconAnchor: [9, 9],
              popupAnchor: [0, -10],
            }),
          });

          const place = `${pin.city}, ${pin.state}`;
          marker.bindPopup(
            `<strong>${escapeHtml(trackRecordDealName(deal))}</strong><br>${escapeHtml(place)}`,
            {
              closeButton: true,
              autoPan: true,
              autoPanPaddingTopLeft: [24, 72],
              autoPanPaddingBottomRight: [24, 24],
            },
          );
          marker.on("mouseover", () => marker.openPopup());
          marker.on("click", () => marker.openPopup());
          marker.addTo(map);
          bounds.extend([pin.lat, pin.lng]);
        }
      }

      if (bounds.isValid()) {
        map.fitBounds(bounds, { padding: [28, 28], maxZoom: 5 });
      }
    }

    mount();

    return () => {
      cancelled = true;
      map?.remove();
    };
  }, [deals]);

  return <div ref={containerRef} className="track-map" role="region" aria-label="Map of closed transactions" />;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
