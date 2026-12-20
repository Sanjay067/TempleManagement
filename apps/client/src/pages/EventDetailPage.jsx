import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import PageWrapper from "@/components/layout/PageWrapper";
import MaterialIcon from "@/components/ui/MaterialIcon";
import Badge from "@/components/ui/Badge";
import { getEventById } from "@/services/eventsApi";
import { defaultTempleBanner } from "@/assets";

export default function EventDetailPage() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let mounted = true;
    async function load() {
      setIsLoading(true);
      setErrorMessage("");
      try {
        const data = await getEventById(id);
        if (mounted) {
          setEvent(data);
        }
      } catch (err) {
        if (mounted) {
          setEvent(null);
          setErrorMessage(
            err.response?.data?.error?.message ||
              err.message ||
              "Unable to load event details."
          );
        }
      } finally {
        if (mounted) setIsLoading(false);
      }
    }

    load();
    return () => {
      mounted = false;
    };
  }, [id]);

  if (isLoading) {
    return (
      <PageWrapper>
        <div className="py-20 text-center space-y-2 text-on-surface-muted">
          <MaterialIcon name="progress_activity" className="animate-spin text-3xl text-primary mx-auto" />
          <p className="text-xs">Loading event details...</p>
        </div>
      </PageWrapper>
    );
  }

  if (errorMessage || !event) {
    return (
      <PageWrapper>
        <Link
          to="/events"
          className="inline-flex items-center gap-1 text-xs font-label font-semibold text-secondary hover:text-primary transition-colors"
        >
          <MaterialIcon name="arrow_back" className="text-base" />
          <span>Back to Events</span>
        </Link>
        <div className="bg-surface-card rounded-2xl border border-border p-8 text-center space-y-2">
          <MaterialIcon name="event_busy" className="text-3xl text-error/70 mx-auto" />
          <p className="text-sm font-bold text-secondary">Event unavailable</p>
          <p className="text-xs text-on-surface-muted">
            {errorMessage || "This event could not be found."}
          </p>
        </div>
      </PageWrapper>
    );
  }

  const currentEvent = event;
  const isCancelled = currentEvent.status === "CANCELLED";
  const isPast = currentEvent.isPast || currentEvent.status === "PAST";

  const dateText = currentEvent.dateText || (currentEvent.eventDateTime ? new Date(currentEvent.eventDateTime).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase() : 'FESTIVAL DATE');

  return (
    <PageWrapper>
      {/* Back button */}
      <Link
        to="/events"
        className="inline-flex items-center gap-1 text-xs font-label font-semibold text-secondary hover:text-primary transition-colors"
      >
        <MaterialIcon name="arrow_back" className="text-base" />
        <span>Back to Events</span>
      </Link>

      {/* Main card */}
      <article className="bg-surface-card rounded-2xl border border-border overflow-hidden shadow-sm space-y-4 max-w-3xl mx-auto">
        {/* Cover image */}
        <div className="relative h-56 w-full overflow-hidden">
          <img
            src={currentEvent.images?.[0] || defaultTempleBanner}
            alt={currentEvent.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          {/* Badges */}
          <div className="absolute top-3 left-3 bg-secondary/90 text-white backdrop-blur-sm px-3 py-1 rounded-full text-xs font-label flex items-center gap-1 shadow">
            <MaterialIcon name="calendar_today" className="text-xs" />
            <span>{dateText}</span>
          </div>

          <div className="absolute top-3 right-3">
            {isCancelled ? (
              <Badge variant="cancelled" icon="event_busy">
                Cancelled
              </Badge>
            ) : currentEvent.isContributionRequired && !isPast ? (
              <Badge variant="kanikai" icon="volunteer_activism">
                Kanikai Open
              </Badge>
            ) : null}
          </div>

          {/* Title */}
          <div className="absolute bottom-3 left-3 right-3 text-white">
            <h1 className="font-headline text-xl font-bold leading-snug">
              {currentEvent.title}
            </h1>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 space-y-4 pt-0">
          {/* Cancelled Notice Banner */}
          {isCancelled && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-start gap-2">
              <MaterialIcon name="info" className="text-base shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">This event has been cancelled.</p>
                <p className="text-[11px] text-red-600 mt-0.5">
                  All contributions offered for this event remain permanently safe and audited in temple accounts.
                </p>
              </div>
            </div>
          )}

          {/* Timing details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            <div className="bg-surface-muted p-2.5 rounded-xl border border-border">
              <span className="text-[10px] text-on-surface-muted block uppercase tracking-wider font-label">
                Date &amp; Time
              </span>
              <span className="font-bold text-secondary font-mono">
                {currentEvent.timeText || "Check temple timings"}
              </span>
            </div>
            <div className="bg-surface-muted p-2.5 rounded-xl border border-border">
              <span className="text-[10px] text-on-surface-muted block uppercase tracking-wider font-label">
                Location
              </span>
              <span className="font-bold text-secondary">
                {currentEvent.location || "Sanctum Sanctorum"}
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <h3 className="font-label text-xs font-bold text-secondary uppercase tracking-wider">
              About This Sacred Occasion
            </h3>
            <p className="text-xs text-on-surface leading-relaxed whitespace-pre-line">
              {currentEvent.description}
            </p>
          </div>

          {/* Kanikai Action */}
          {!isCancelled && currentEvent.isContributionRequired && !isPast && (
            <div className="pt-2">
              <Link
                to={`/kanikai/${currentEvent.id || currentEvent._id}`}
                className="w-full bg-primary hover:bg-[#C85A17] text-white py-3 px-4 rounded-full font-label text-xs font-bold shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <MaterialIcon name="volunteer_activism" className="text-base" />
                <span>Offer Customary Kanikai (UPI)</span>
              </Link>
            </div>
          )}
        </div>
      </article>
    </PageWrapper>
  );
}
