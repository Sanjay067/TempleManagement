import React, { useState, useEffect } from "react";
import PageWrapper from "@/components/layout/PageWrapper";
import EventCard from "@/features/events/components/EventCard";
import MaterialIcon from "@/components/ui/MaterialIcon";
import { getEvents } from "@/services/eventsApi";
import { mockEventsData } from "@/features/events/data/mockEventsData";

export default function EventsPage() {
  const [tab, setTab] = useState("upcoming"); // "upcoming" | "past"
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function loadEvents() {
      setIsLoading(true);
      try {
        const data = await getEvents(tab);
        if (mounted && data) {
          setEvents(data);
        }
      } catch {
        if (mounted) {
          if (import.meta.env.DEV) {
            const fallback =
              tab === "upcoming"
                ? mockEventsData.filter((e) => !e.isPast && e.status !== "CANCELLED")
                : mockEventsData.filter((e) => e.isPast || e.status === "CANCELLED");
            setEvents(fallback);
          } else {
            setEvents([]);
          }
        }
      } finally {
        if (mounted) setIsLoading(false);
      }
    }

    loadEvents();
    return () => {
      mounted = false;
    };
  }, [tab]);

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
