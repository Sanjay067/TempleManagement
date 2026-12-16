import api from "@/services/api";
import { mockDarshanData } from "../data/mockDarshanData";

/**
 * Fetch aggregated Darshan landing feed from backend.
 * Falls back to mockDarshanData ONLY during local development if backend is offline.
 */
export async function getDarshanFeed() {
  try {
    const res = await api.get("/darshan/feed");
    if (res.data?.success && res.data?.data) {
      return res.data.data;
    }
    if (import.meta.env.DEV) {
      return mockDarshanData;
    }
    throw new Error("Invalid Darshan feed response");
  } catch (err) {
    if (import.meta.env.DEV) {
      console.info("[DarshanFeed] Using local dev fallback data:", err.message);
      return mockDarshanData;
    }
    throw err;
  }
}
