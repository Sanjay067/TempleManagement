import api from "./api";

/**
 * Gallery API Service
 * Interacts with apps/client-server /api/v1/gallery
 */

export async function getGallery() {
  try {
    const res = await api.get("/gallery");
    if (res.data?.success && Array.isArray(res.data?.data)) {
      return res.data.data;
    }
    return null;
  } catch (err) {
    if (import.meta.env.DEV) {
      console.info("[GalleryApi] Using local dev fallback:", err.message);
      return null;
    }
    throw err;
  }
}
