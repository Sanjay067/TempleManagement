import api from "./api";

/**
 * Gallery API Service
 * Interacts with apps/client-server /api/v1/gallery
 */

export async function getGallery() {
  try {
    const res = await api.get("/gallery");
    if (res.data?.success && Array.isArray(res.data?.data) && res.data.data.length > 0) {
      return res.data.data;
    }
    return null;
  } catch (err) {
    console.info("[GalleryApi] Using local fallback:", err.message);
    return null;
  }
}
