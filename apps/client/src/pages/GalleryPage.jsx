import React, { useState, useEffect } from "react";
import PageWrapper from "@/components/layout/PageWrapper";
import MaterialIcon from "@/components/ui/MaterialIcon";
import { getGallery } from "@/services/galleryApi";
import {
  defaultTempleBanner,
  eventShivaratri,
  eventKarthigai,
  eventDeepavali,
  eventPradosham,
} from "@/assets";

// Fallback gallery collection using local temple placeholder assets
const mockGalleryFeed = [
  {
    id: "gal_1",
    eventName: "Sree Bathira Kaali Amman Kovil Chithirai Brahmotsavam",
    dateText: "April 2026",
    photoCount: 16,
    caption:
      "Grand Ther Thiruvizha (chariot procession) through the four sacred Mada streets, with thousands of devotees pulling the divine wooden chariot.",
    coverUrl: defaultTempleBanner,
  },
  {
    id: "gal_2",
    eventName: "Navaratri Mahotsavam — Raja Rajeshwari Alankaram",
    dateText: "October 2026",
    photoCount: 24,
    caption:
      "Goddess Sree Bathira Kaali Amman adorned in nine different divine alankarams during the auspicious nine nights of Navaratri.",
    coverUrl: eventDeepavali,
  },
  {
    id: "gal_3",
    eventName: "Aadi Velli 108 Paal Kudam & Milk Abhishekam",
    dateText: "August 2026",
    photoCount: 18,
    caption:
      "Special Aadi Friday celebrations featuring sacred milk pot procession (Paal Kudam) and sandalwood paste thailakappu darshan.",
    coverUrl: eventPradosham,
  },
  {
    id: "gal_4",
    eventName: "Maha Shivaratri All-Night Deeparadhana",
    dateText: "March 2026",
    photoCount: 14,
    caption:
      "Sacred four Yamam Abhishekam with bilva archana and continuous chantings of Sri Rudram throughout the holy night.",
    coverUrl: eventShivaratri,
  },
  {
    id: "gal_5",
    eventName: "Karthigai Deepam 1,008 Aghal Vilakku Seva",
    dateText: "November 2026",
    photoCount: 20,
    caption:
      "Illumination of 1,008 brass and clay oil lamps across the inner praharam and rajagopuram courtyards.",
    coverUrl: eventKarthigai,
  },
  {
    id: "gal_6",
    eventName: "Daily Nithya Annadhanam Seva",
    dateText: "Ongoing Daily Seva",
    photoCount: 10,
    caption:
      "Glimpses of daily sacred feast serving over 500 pilgrims and visiting devotees at the Sree Bathira Kaali Amman Kovil Annadhanam mandapam.",
    coverUrl: defaultTempleBanner,
  },
];

export default function GalleryPage() {
  const [albums, setAlbums] = useState(mockGalleryFeed);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const data = await getGallery();
        if (mounted && Array.isArray(data) && data.length > 0) {
          const mapped = data.map((d, index) => ({
            id: d.id || `gal_remote_${index}`,
            eventName: d.title || "Temple Sacred Album",
            dateText: d.date ? new Date(d.date).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' }) : "Festival",
            photoCount: d.images?.length || 1,
            caption: "Temple festival photographs and devotional darshan.",
            coverUrl: d.images?.[0] || defaultTempleBanner,
          }));
          setAlbums(mapped);
        }
      } catch {
        // Fallback to local gallery
      }
    }

    load();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <PageWrapper>
      {/* Header */}
      <div>
        <h2 className="font-headline text-headline-sm-mobile text-secondary flex items-center gap-1.5">
          <MaterialIcon name="photo_library" className="text-primary text-xl" />
          <span>Sree Bathira Kaali Amman Kovil Gallery</span>
        </h2>
        <p className="text-xs text-on-surface-muted">
          Event-based photo albums and sacred darshan archives
        </p>
      </div>

      {/* Responsive Event Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {albums.map((album) => (
          <article
            key={album.id}
            className="bg-surface-card rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-md transition-shadow"
          >
            {/* Album Header */}
            <div className="p-3.5 flex items-center justify-between border-b border-border/60">
              <div className="min-w-0 pr-2">
                <h3 className="font-headline text-sm font-bold text-secondary truncate">
                  {album.eventName}
                </h3>
                <p className="text-[11px] text-on-surface-muted font-mono mt-0.5">
                  {album.dateText}
                </p>
              </div>

              <span className="bg-surface-muted text-on-surface-muted text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full border border-border shrink-0">
                {album.photoCount} Photos
              </span>
            </div>

            {/* Featured Photo — Vertical Feed Card */}
            <div
              onClick={() =>
                setLightboxPhoto({
                  url: album.coverUrl,
                  title: album.eventName,
                  caption: album.caption,
                })
              }
              className="relative h-56 w-full overflow-hidden bg-black/10 cursor-pointer group"
            >
              <img
                src={album.coverUrl}
                alt={album.eventName}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

              <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-label flex items-center gap-1">
                <MaterialIcon name="fullscreen" className="text-sm" />
                <span>Tap to view</span>
              </div>
            </div>

            {/* Caption */}
            <div className="p-3.5 bg-surface/50">
              <p className="text-xs text-on-surface-muted leading-relaxed">
                {album.caption}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Lightbox Modal */}
      {lightboxPhoto && (
        <div
          onClick={() => setLightboxPhoto(null)}
          className="fixed inset-0 z-50 bg-black/90 flex flex-col justify-between p-4 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between text-white">
            <h3 className="font-headline text-sm font-bold truncate pr-4">
              {lightboxPhoto.title}
            </h3>
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              className="p-1 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <MaterialIcon name="close" className="text-xl" />
            </button>
          </div>

          <div className="flex-1 flex items-center justify-center py-4">
            <img
              src={lightboxPhoto.url}
              alt={lightboxPhoto.title}
              className="max-h-[70vh] max-w-full rounded-xl object-contain shadow-2xl"
            />
          </div>

          <p className="text-xs text-white/80 text-center max-w-lg mx-auto bg-black/40 p-2.5 rounded-xl border border-white/10">
            {lightboxPhoto.caption}
          </p>
        </div>
      )}
    </PageWrapper>
  );
}
