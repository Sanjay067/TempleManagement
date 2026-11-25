import api from "@/services/api";
import { mockDarshanData } from "../data/mockDarshanData";

/**
 * Fetch aggregated Darshan landing feed from backend.
 * Falls back gracefully to mockDarshanData if offline / server not running.
 */
export async function getDarshanFeed() {
  try {
    const res = await api.get("/darshan/feed");
    if (res.data?.success && res.data?.data) {
      return res.data.data;
    }
    return mockDarshanData;
  } catch (err) {
    // Graceful fallback for local development before backend is started
    console.info("[DarshanFeed] Using local fallback data:", err.message);
    return mockDarshanData;
  }
}
