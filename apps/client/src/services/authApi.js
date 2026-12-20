import api from "./api";

/**
 * Authentication API Service
 * Interacts with apps/client-server /api/v1/auth/*
 */

export async function loginMember(email, password) {
  const res = await api.post("/auth/login", { email, password });
  return res.data;
}

export async function registerMember(formData) {
  const res = await api.post("/auth/register", formData);
  return res.data;
}

export async function verifyEmailToken(token) {
  const res = await api.post("/auth/verify-email", { token });
  return res.data;
}

export async function requestPasswordReset(email) {
  const res = await api.post("/auth/forgot-password", { email });
  return res.data;
}

export async function submitPasswordReset(token, newPassword) {
  const res = await api.post("/auth/reset-password", { token, newPassword });
  return res.data;
}

export async function googleLogin(idToken) {
  const res = await api.post("/auth/google", { idToken });
  return res.data;
}

export async function completeGoogleOnboarding(payload) {
  const res = await api.post("/auth/google/complete", payload);
  return res.data;
}
