import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5001/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
});

/* ── Request interceptor: attach Bearer token & auto-detect FormData ─────────── */
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("temple-auth-token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    // Remove Content-Type for FormData so axios/browser sets multipart/form-data boundary automatically
    if (config.data instanceof FormData) {
      delete config.headers["Content-Type"];
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/* ── Response interceptor: handle 401 ─────────────────── */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const requestUrl = String(error.config?.url || "");
      const isAuthEndpoint = requestUrl.startsWith("/auth/");
      const isAuthPage = [
        "/login",
        "/register",
        "/forgot-password",
        "/reset-password",
        "/verify-email",
      ].includes(window.location.pathname);

      if (!isAuthEndpoint) {
        localStorage.removeItem("temple-auth-token");
        localStorage.removeItem("temple-auth-storage");
        if (!isAuthPage) {
          window.location.href = "/login";
        }
      }
    }
    return Promise.reject(error);
  }
);

export default api;
