import api from "./api";

/**
 * Member Profile API Service
 * Interacts with apps/client-server /api/v1/members/*
 */

export async function getMemberProfile() {
  const res = await api.get("/members/me");
  return res.data;
}

export async function updateMemberProfile(updates) {
  const res = await api.put("/members/me", updates);
  return res.data;
}

export async function deleteMemberAccount() {
  const res = await api.delete("/members/me");
  return res.data;
}
