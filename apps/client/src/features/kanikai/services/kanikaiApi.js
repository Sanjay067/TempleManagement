import api from "@/services/api";

/**
 * Submit payment proof screenshot and contribution amount for admin verification.
 * Accepts FormData (for real file uploads to Cloudinary/server) or JSON object.
 * Never simulates fake success on network errors.
 *
 * @param {FormData|object} payload
 */
export async function submitContribution(payload) {
  const res = await api.post("/contributions", payload);
  return res.data;
}

/**
 * Fetch member's personal contribution history.
 */
export async function getMyContributionHistory() {
  const res = await api.get("/contributions/my-history");
  if (res.data?.success && Array.isArray(res.data?.data)) {
    return res.data.data;
  }
  return [];
}
