/**
 * Mock event data for Kanikai contribution flow using local assets
 */
import { eventShivaratri } from "@/assets";

export const mockKanikaiData = {
  event: {
    id: "evt_shivaratri_2026",
    title: "Maha Shivaratri Mahotsavam 2026",
    poojaDetails: "17 Nov 2026 • Main Sanctum Pooja",
    imageUrl: eventShivaratri,
  },
  trustInfo: {
    trustName: "Sree Bathira Kaali Amman Kovil Trust",
    vpa: "templetrust@upi",
  },
  defaultAmounts: [501, 1001, 2500, 5000],
};
