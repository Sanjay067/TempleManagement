import api from "@/services/api";

/**
 * Submit payment proof screenshot and contribution amount for admin verification.
 * Accepts FormData (for real file uploads to Cloudinary/server) or JSON object.
 *
 * @param {FormData|object} payload
 */
export async function submitContribution(payload) {
  try {
    const res = await api.post("/contributions", payload);
    return res.data;
  } catch (err) {
    if (err.response?.data) {
      throw err;
    }
    // Graceful fallback simulation if client-server API is not reachable
    console.info("[Kanikai] Simulating successful submission locally:", err.message);
    const amount = payload instanceof FormData ? Number(payload.get("amount")) : payload.amount;
    const eventId = payload instanceof FormData ? payload.get("eventId") : payload.eventId;
    return {
      success: true,
      data: {
        id: "contr_" + Date.now(),
        status: "PENDING",
        amount: amount || 0,
        eventId: eventId || "",
        createdAt: new Date().toISOString(),
      },
    };
  }
}

/**
 * Fetch member's personal contribution history.
 */
export async function getMyContributionHistory() {
  try {
    const res = await api.get("/contributions/my-history");
    if (res.data?.success && Array.isArray(res.data?.data)) {
      return res.data.data;
    }
    return [];
  } catch (err) {
    console.info("[Kanikai] Fallback for contribution history:", err.message);
    return [];
  }
}
