/**
 * Mock data for Events browsing using local assets
 */
import {
  eventShivaratri,
  eventKarthigai,
  eventPradosham,
  eventDeepavali,
} from "@/assets";

export const mockEventsData = [
  {
    id: "evt_shivaratri_2026",
    title: "Maha Shivaratri Mahotsavam 2026",
    subtitle: "Annual Sacred Night Ritual",
    dateText: "17 NOV 2026",
    timeText: "06:00 PM – 05:30 AM",
    location: "Main Sanctum",
    isContributionRequired: true,
    isPast: false,
    status: "UPCOMING",
    description:
      "Sacred Rudra Japa, four Yamam Abhishekam, bilva archana, and divine deeparadhana conducted by chief head priests. Devotees may offer customary Kanikai online via UPI.",
    images: [eventShivaratri],
  },
  {
    id: "evt_karthigai_2026",
    title: "Karthigai Deepam Festival",
    subtitle: "Festival of Lights & Maha Deepam",
    dateText: "24 NOV 2026",
    timeText: "05:30 PM – 09:30 PM",
    location: "Temple Gopuram & Sanctum",
    isContributionRequired: true,
    isPast: false,
    status: "UPCOMING",
    description:
      "Lighting of the holy Maha Deepam atop the temple gopuram with 1,008 oil lamps. Special deeparadhana and distribution of sacred prasadam.",
    images: [eventKarthigai],
  },
  {
    id: "evt_pradosham_nov",
    title: "Pradosham Abhishekam (10 Nov)",
    subtitle: "Fortnightly Shiva Pradosham Ritual",
    dateText: "10 NOV 2026",
    timeText: "04:30 PM – 07:00 PM",
    location: "Nandi Mandapam",
    isContributionRequired: true,
    isPast: true,
    status: "CANCELLED",
    description:
      "Cancelled due to mandapam maintenance. Historical contributions remain preserved in temple records.",
    images: [eventPradosham],
  },
  {
    id: "evt_deepavali_2026",
    title: "Deepavali Special Deeparadhana",
    subtitle: "Festival Celebration",
    dateText: "28 OCT 2026",
    timeText: "06:00 AM – 12:30 PM",
    location: "Main Sanctum",
    isContributionRequired: true,
    isPast: true,
    status: "PAST",
    description:
      "Ganga Snanam early morning sacred bath, special silver kavacham darshan, and distribution of laddu prasadam.",
    images: [eventDeepavali],
  },
];
