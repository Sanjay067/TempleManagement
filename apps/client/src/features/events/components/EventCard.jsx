import React from "react";
import { Link } from "react-router";
import MaterialIcon from "@/components/ui/MaterialIcon";
import Badge from "@/components/ui/Badge";
import { defaultTempleBanner } from "@/assets";

/**
 * EventCard — Card representing a temple event in the list view.
 *
 * @param {object} props
 * @param {object} props.event
 */
export default function EventCard({ event }) {
  if (!event) return null;

  const isCancelled = event.status === "CANCELLED";
  const isPast = event.isPast || event.status === "PAST";

  return (
    <article className="bg-surface-card rounded-2xl border border-border shadow-sm overflow-hidden hover:shadow-md transition-shadow">
      {/* Cover image */}
      <div className="relative h-44 w-full overflow-hidden">
        <img
          src={event.images?.[0] || defaultTempleBanner}
          alt={event.title}
          onError={(e) => {
            if (!e.currentTarget.dataset.fallbackApplied) {
              e.currentTarget.dataset.fallbackApplied = "1";
              e.currentTarget.src = defaultTempleBanner;
            }
          }}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Date badge */}
        <div className="absolute top-3 left-3 bg-secondary/90 text-white backdrop-blur-sm px-2.5 py-1 rounded-full text-[11px] font-label flex items-center gap-1 shadow">
          <MaterialIcon name="calendar_today" className="text-xs" />
          <span>{event.dateText}</span>
        </div>

        {/* Status Badge */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          {isCancelled ? (
            <Badge variant="cancelled" icon="event_busy">
              Cancelled
            </Badge>
          ) : event.isContributionRequired && !isPast ? (
            <Badge variant="kanikai" icon="volunteer_activism">
              Kanikai Open
            </Badge>
          ) : isPast ? (
            <Badge variant="neutral">Past Event</Badge>
          ) : null}
        </div>

        {/* Title overlay */}
        <div className="absolute bottom-2.5 left-3 right-3 text-white">
          <h3 className="font-headline text-base font-bold leading-snug line-clamp-1">
            {event.title}
          </h3>
          <p className="text-[11px] text-white/80 line-clamp-1">
            {event.timeText} • {event.location}
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="p-3.5 space-y-3">
        <p className="text-xs text-on-surface-muted leading-relaxed line-clamp-2">
          {event.description}
        </p>

        <div className="flex items-center gap-2 pt-2 border-t border-border">
          <Link
            to={`/events/${event.id}`}
            className="flex-1 text-center py-2 px-3 border border-border hover:bg-surface-muted rounded-full text-xs font-label font-semibold text-secondary transition-colors"
          >
            View Details
          </Link>

          {event.isContributionRequired && !isCancelled && !isPast && (
            <Link
              to={`/kanikai/${event.id}`}
              className="flex-1 text-center py-2 px-3 bg-primary hover:bg-[#C85A17] text-white rounded-full text-xs font-label font-bold shadow-sm transition-colors flex items-center justify-center gap-1"
            >
              <MaterialIcon name="volunteer_activism" className="text-sm" />
              <span>Kanikai</span>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
