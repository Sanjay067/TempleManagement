import React from "react";
import { Link } from "react-router";
import MaterialIcon from "@/components/ui/MaterialIcon";
import { defaultTempleBanner } from "@/assets";

/**
 * UpcomingEventHero — Featured nearest upcoming event card on Darshan Feed.
 *
 * @param {object} props
 * @param {object} props.event
 * @param {string} props.event.id
 * @param {string} props.event.title
 * @param {string} [props.event.subtitle]
 * @param {string} props.event.dateText
 * @param {string} [props.event.relativeDays]
 * @param {string} props.event.timeText
 * @param {string} [props.event.location]
 * @param {string} props.event.description
 * @param {string} props.event.imageUrl
 * @param {boolean} [props.event.isContributionRequired]
 */
export default function UpcomingEventHero({ event }) {
  if (!event) return null;

  return (
    <section aria-labelledby="upcoming-event-heading">
      <div className="flex items-center justify-between mb-2">
        <h2
          id="upcoming-event-heading"
          className="font-headline text-headline-sm-mobile text-secondary flex items-center gap-1.5"
        >
          <MaterialIcon name="event" className="text-primary text-xl" />
          <span>Upcoming Mahotsavam</span>
        </h2>
        {event.relativeDays && (
          <span className="text-xs font-label text-primary font-semibold">
            {event.relativeDays}
          </span>
        )}
      </div>

      <article
        data-component-id="card-elevated"
        className="bg-surface-card rounded-2xl border border-border shadow-[0_4px_24px_rgba(139,30,30,0.08)] overflow-hidden"
      >
        {/* Cover Image & Overlays */}
        <div className="relative h-48 w-full overflow-hidden">
          <img
            src={event.imageUrl || defaultTempleBanner}
            alt={event.title}
            onError={(e) => {
              if (!e.currentTarget.dataset.fallbackApplied) {
                e.currentTarget.dataset.fallbackApplied = "1";
                e.currentTarget.src = defaultTempleBanner;
              }
            }}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

          {/* Date Tag */}
          <div className="absolute top-3 left-3 bg-secondary/90 text-white backdrop-blur-sm px-3 py-1 rounded-full text-label-sm font-label flex items-center gap-1.5 shadow">
            <MaterialIcon name="calendar_today" className="text-xs" />
            <span>{event.dateText}</span>
          </div>

          {/* Kanikai Open Tag */}
          {event.isContributionRequired && (
            <div className="absolute top-3 right-3 bg-success text-white px-3 py-1 rounded-full text-label-sm font-label flex items-center gap-1 shadow">
              <MaterialIcon name="volunteer_activism" className="text-xs" />
              <span>Kanikai Open</span>
            </div>
          )}

          {/* Event Headline */}
          <div className="absolute bottom-3 left-3 right-3 text-white">
            {event.subtitle && (
              <span className="text-[11px] font-mono tracking-wider uppercase text-accent font-semibold block">
                {event.subtitle}
              </span>
            )}
            <h3 className="font-headline text-lg font-bold leading-snug">
              {event.title}
            </h3>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-4 space-y-3">
          <div className="flex items-center justify-between text-body-sm text-on-surface-muted flex-wrap gap-2">
            <span className="flex items-center gap-1 text-xs">
              <MaterialIcon name="schedule" className="text-sm text-primary" />
              <span>{event.timeText}</span>
            </span>
            {event.location && (
              <span className="flex items-center gap-1 text-xs">
                <MaterialIcon name="location_on" className="text-sm text-primary" />
                <span>{event.location}</span>
              </span>
            )}
          </div>

          <p className="text-body-sm text-on-surface-muted leading-relaxed line-clamp-2 text-xs">
            {event.description}
          </p>

          <div className="pt-2 border-t border-border flex items-center gap-3">
            <Link
              to={`/kanikai/${event.id}`}
              className="flex-1 bg-primary hover:bg-[#C85A17] active:bg-[#B34E11] text-white py-2.5 px-4 rounded-full font-label text-label-md font-semibold text-center shadow-sm flex items-center justify-center gap-1.5 transition-colors"
            >
              <MaterialIcon name="volunteer_activism" className="text-lg" />
              <span>View Details &amp; Kanikai</span>
            </Link>
          </div>
        </div>
      </article>
    </section>
  );
}
