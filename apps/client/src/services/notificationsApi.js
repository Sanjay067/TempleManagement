import api from "./api";

/**
 * Notifications API Service
 * Interacts with apps/client-server /api/v1/notifications
 */

export async function getNotifications() {
  const res = await api.get("/notifications");
  if (res.data?.success && Array.isArray(res.data?.data)) {
    return res.data.data;
  }
  return [];
}
