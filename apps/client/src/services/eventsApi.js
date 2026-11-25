import api from "./api";
import { mockEventsData } from "@/features/events/data/mockEventsData";

/**
 * Events API Service
 * Interacts with apps/client-server /api/v1/events/*
 */

export async function getEvents(type = "upcoming") {
  try {
    const res = await api.get(`/events?type=${type}`);
    if (res.data?.success && Array.isArray(res.data?.data) && res.data.data.length > 0) {
      return res.data.data;
    }
    return type === "upcoming"
      ? mockEventsData.filter((e) => !e.isPast && e.status !== "CANCELLED")
      : mockEventsData.filter((e) => e.isPast || e.status === "CANCELLED");
  } catch (err) {
    console.info("[EventsApi] Using local fallback:", err.message);
    return type === "upcoming"
      ? mockEventsData.filter((e) => !e.isPast && e.status !== "CANCELLED")
      : mockEventsData.filter((e) => e.isPast || e.status === "CANCELLED");
  }
}

export async function getEventById(eventId) {
  try {
    const res = await api.get(`/events/${eventId}`);
    if (res.data?.success && res.data?.data) {
      return res.data.data;
    }
    return mockEventsData.find((e) => e.id === eventId) || mockEventsData[0];
  } catch (err) {
    console.info("[EventsApi] Using local fallback for event:", err.message);
    return mockEventsData.find((e) => e.id === eventId) || mockEventsData[0];
  }
}
