/**
 * Mock data for Darshan Landing Feed
 * Default fallback matching Stitch specification and Sree Bathira Kaali Amman Kovil.
 */

import { eventShivaratri } from "@/assets";

export const mockDarshanData = {
  templeInfo: {
    name: "Sree Bathira Kaali Amman Kovil",
    statusText: "Sanctorum",
    isOpen: true,
    darshanHoursText: "05:00 AM - 12:30 PM | 04:00 PM - 09:00 PM",
  },
  cancelledNotice: {
    eventName: "Pradosham Abhishekam (10 Nov)",
    reason: "mandapam maintenance",
    message: "All contributions are preserved in temple records.",
  },
  upcomingEvent: {
    id: "evt_shivaratri_2026",
    title: "Maha Shivaratri Mahotsavam 2026",
    subtitle: "Annual Sacred Night Ritual",
    dateText: "17 NOV 2026",
    relativeDays: "1 Day Away",
    timeText: "06:00 PM – 05:30 AM (All-Night Darshan)",
    location: "Main Sanctum",
    description:
      "Sacred Rudra Japa, four Yamam Abhishekam, bilva archana, and divine deeparadhana conducted by chief head priests. Devotees may offer customary Kanikai online via UPI.",
    imageUrl: eventShivaratri,
    isContributionRequired: true,
  },
  broadcasts: [
    {
      id: "bcast_1",
      title: "Annadhanam Fund Seva Registration",
      dateBadge: "TODAY",
      isToday: true,
      message:
        "Devotees wishing to sponsor daily Annadhanam (sacred feast for 500 pilgrims) may book dates directly through the temple portal.",
    },
    {
      id: "bcast_2",
      title: "Vahana Pooja Bookings Resumed",
      dateBadge: "14 Nov",
      isToday: false,
      message:
        "Vehicle pooja counter will operate daily from 08:30 AM to 11:30 AM outside South Gopuram entrance.",
    },
  ],
  karyakrams: [
    {
      id: "k1",
      time: "05:30",
      title: "Suprabhatham & Viswaroopa Darshan",
      details: "Temple doors open • Mangala Vadhyam",
      tag: "Morning",
      tagVariant: "neutral",
    },
    {
      id: "k2",
      time: "07:00",
      title: "Kaala Sandhi Abhishekam",
      details: "Milk, curd, honey, panchamirtham sacred bath",
      tag: "Abhishekam",
      tagVariant: "primary",
    },
    {
      id: "k3",
      time: "12:00",
      title: "Uchikalam Pooja & Naivedyam",
      details: "Maha Deeparadhana before noon sanctum rest",
      tag: "Noon",
      tagVariant: "neutral",
    },
    {
      id: "k4",
      time: "18:30",
      title: "Sayaratchai / Evening Aarti",
      details: "108 Deepa Aarathi & Sahasranama Archana",
      tag: "Evening",
      tagVariant: "primary",
      isNext: true,
    },
    {
      id: "k5",
      time: "20:30",
      title: "Ardha Jama Pooja & Temple Closing",
      details: "Sayana seva • Sacred doors close at 09:00 PM",
      tag: "Night",
      tagVariant: "neutral",
    },
  ],
};
