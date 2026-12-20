import React, { useState, useEffect, useCallback } from "react";
import PageWrapper from "@/components/layout/PageWrapper";
import EventCard from "@/features/events/components/EventCard";
import MaterialIcon from "@/components/ui/MaterialIcon";
import { getEvents } from "@/services/eventsApi";

export default function EventsPage() {
  const [tab, setTab] = useState("upcoming"); // "upcoming" | "past"
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const loadEvents = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const data = await getEvents(tab);
      setEvents(Array.isArray(data) ? data : []);
    } catch (err) {
      setEvents([]);
      setErrorMessage(
        err.response?.data?.error?.message ||
          err.message ||
          "Unable to load events right now."
      );
    } finally {
      setIsLoading(false);
    }
  }, [tab]);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  return (
    <PageWrapper>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-headline text-headline-sm-mobile text-secondary flex items-center gap-1.5">
            <MaterialIcon name="event" className="text-primary text-xl" />
            <span>Temple Events</span>
          </h2>
          <p className="text-xs text-on-surface-muted">
            Special poojas, festivals and celebrations
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-surface-muted p-1 rounded-xl flex items-center gap-1 border border-border max-w-md">
        <button
          type="button"
          onClick={() => setTab("upcoming")}
          className={`flex-1 py-2 text-xs font-label font-bold rounded-lg transition-all cursor-pointer ${
            tab === "upcoming"
              ? "bg-surface-card text-secondary shadow-sm"
              : "text-on-surface-muted hover:text-secondary"
          }`}
        >
          Upcoming
        </button>
        <button
          type="button"
          onClick={() => setTab("past")}
          className={`flex-1 py-2 text-xs font-label font-bold rounded-lg transition-all cursor-pointer ${
            tab === "past"
              ? "bg-surface-card text-secondary shadow-sm"
              : "text-on-surface-muted hover:text-secondary"
          }`}
        >
          Past &amp; Archive
        </button>
      </div>

      {/* Event Cards List */}
      <div>
        {isLoading ? (
          <div className="py-12 text-center text-on-surface-muted space-y-2">
            <MaterialIcon name="progress_activity" className="animate-spin text-2xl text-primary mx-auto" />
            <p className="text-xs">Loading temple events...</p>
          </div>
        ) : errorMessage ? (
          <div className="py-10 px-4 text-center bg-surface-card rounded-2xl border border-border space-y-3">
            <MaterialIcon name="cloud_off" className="text-3xl text-error/70 mx-auto" />
            <p className="text-xs font-bold text-secondary">Failed to load events</p>
            <p className="text-[11px] text-on-surface-muted">{errorMessage}</p>
            <button
              type="button"
              onClick={loadEvents}
              className="px-4 py-1.5 rounded-full bg-primary text-white text-xs font-label font-semibold cursor-pointer"
            >
              Retry
            </button>
          </div>
        ) : events.length === 0 ? (
          <div className="py-12 text-center text-on-surface-muted space-y-1">
            <MaterialIcon name="event_busy" className="text-3xl text-on-surface-muted/50 mx-auto" />
            <p className="text-xs font-bold text-secondary">No events found</p>
            <p className="text-[11px]">Check back later for festival schedule updates.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {events.map((event) => (
              <EventCard key={event.id || event._id} event={event} />
            ))}
          </div>
        )}
      </div>
    </PageWrapper>
  );
}
