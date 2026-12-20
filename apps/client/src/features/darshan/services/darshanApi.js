import api from "@/services/api";
import { mockDarshanData } from "../data/mockDarshanData";

const USE_MOCKS = import.meta.env.VITE_USE_MOCKS === "true";

/**
 * Fetch aggregated Darshan landing feed from backend.
 * Falls back to mockDarshanData ONLY when VITE_USE_MOCKS=true.
 */
export async function getDarshanFeed() {
  try {
    const res = await api.get("/darshan/feed");
    if (res.data?.success && res.data?.data) {
      return res.data.data;
    }
    if (USE_MOCKS) {
      return mockDarshanData;
    }
    throw new Error("Invalid Darshan feed response");
  } catch (err) {
    if (USE_MOCKS) {
      console.info("[DarshanFeed] Using mock fallback (VITE_USE_MOCKS=true):", err.message);
      return mockDarshanData;
    }
    throw err;
  }
}
