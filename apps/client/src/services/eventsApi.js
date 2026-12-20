import api from "./api";
import { mockEventsData } from "@/features/events/data/mockEventsData";

const USE_MOCKS = import.meta.env.VITE_USE_MOCKS === "true";

/**
 * Events API Service
 * Interacts with apps/client-server /api/v1/events/*
 */

export async function getEvents(type = "upcoming") {
  try {
    const res = await api.get(`/events?type=${type}`);
    if (res.data?.success && Array.isArray(res.data?.data)) {
      return res.data.data;
    }
    return [];
  } catch (err) {
    if (USE_MOCKS) {
      console.info("[EventsApi] Using mock fallback (VITE_USE_MOCKS=true):", err.message);
      return type === "upcoming"
        ? mockEventsData.filter((e) => !e.isPast && e.status !== "CANCELLED")
        : mockEventsData.filter((e) => e.isPast || e.status === "CANCELLED");
    }
    throw err;
  }
}

export async function getEventById(eventId) {
  try {
    const res = await api.get(`/events/${eventId}`);
    if (res.data?.success && res.data?.data) {
      return res.data.data;
    }
    return null;
  } catch (err) {
    if (USE_MOCKS) {
      console.info("[EventsApi] Using mock fallback (VITE_USE_MOCKS=true):", err.message);
      return mockEventsData.find((e) => e.id === eventId) || mockEventsData[0];
    }
    throw err;
  }
}
