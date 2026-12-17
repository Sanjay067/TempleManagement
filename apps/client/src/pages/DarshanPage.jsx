import React from "react";
import { useQuery } from "@tanstack/react-query";
import PageWrapper from "@/components/layout/PageWrapper";
import {
  TempleHoursBanner,
  CancelledEventNotice,
  UpcomingEventHero,
  TempleBroadcasts,
  DailyKaryakrams,
} from "@/features/darshan/components";
import { getDarshanFeed } from "@/features/darshan/services/darshanApi";

export default function DarshanPage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["darshan-feed"],
    queryFn: getDarshanFeed,
  });

  if (isLoading) {
    return (
      <PageWrapper>
        <div className="space-y-4 animate-pulse">
          <div className="h-12 bg-surface-muted rounded-xl" />
          <div className="h-64 bg-surface-muted rounded-2xl" />
          <div className="h-32 bg-surface-muted rounded-xl" />
          <div className="h-48 bg-surface-muted rounded-2xl" />
        </div>
      </PageWrapper>
    );
  }

  if (isError && !data) {
    return (
      <PageWrapper>
        <div className="bg-surface-card rounded-2xl border border-border p-6 text-center text-xs text-on-surface-muted">
          Unable to load Darshan feed right now. Please refresh shortly.
        </div>
      </PageWrapper>
    );
  }

  const { templeInfo, cancelledNotice, upcomingEvent, broadcasts, karyakrams } =
    data || {};

  return (
    <PageWrapper>
      {/* 1. Temple Hours Banner */}
      <TempleHoursBanner
        darshanHoursText={templeInfo?.darshanHoursText}
      />

      {/* 2. Persistent Cancelled Event Notice (if present) */}
      <CancelledEventNotice notice={cancelledNotice} />

      {/* 3-5. Responsive Darshan Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 space-y-5">
          {/* 3. Hero — Nearest Upcoming Event */}
          <UpcomingEventHero event={upcomingEvent} />

          {/* 4. Section 2 — Important Temple Announcements */}
          <TempleBroadcasts broadcasts={broadcasts} />
        </div>

        {/* 5. Section 3 — Daily Karyakrams (Pooja Timetable) */}
        <div className="lg:col-span-5">
          <DailyKaryakrams karyakrams={karyakrams} />
        </div>
      </div>
    </PageWrapper>
  );
}
