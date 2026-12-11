import React from 'react';
import { Link } from 'react-router-dom';

export default function DarshanOverviewCard({ darshanSettings }) {
  const hours = darshanSettings
    ? `${darshanSettings.openingHours || '05:00 AM'} - ${darshanSettings.closingHours || '09:15 PM'}`
    : '05:00 AM - 09:15 PM';

  const firstRitual = darshanSettings?.dailyKaryakrams?.[0];
  const ritualText = firstRitual
    ? `${firstRitual.title} (${firstRitual.time})`
    : 'Daily rituals configured';

  const slotsCount = darshanSettings?.dailyKaryakrams?.length || 0;

  return (
    <div className="bg-surface-card rounded-2xl border border-border p-5 shadow-sm space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-border">
        <div>
          <h3 className="font-headline text-headline-sm text-secondary">Today&apos;s Darshan Feed</h3>
          <span className="text-xs text-on-surface-muted">Live on devotee member app</span>
        </div>
        <span className="inline-flex items-center gap-1 text-xs text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>Published</span>
        </span>
      </div>

      <div className="space-y-2.5 text-xs">
        <div className="flex items-center justify-between p-2 rounded-lg bg-surface-muted/60 gap-2">
          <span className="font-semibold text-secondary">Temple Hours:</span>
          <span className="font-mono text-on-surface-muted text-right">{hours}</span>
        </div>
        <div className="flex items-center justify-between p-2 rounded-lg bg-surface-muted/60 gap-2">
          <span className="font-semibold text-secondary">First Seva:</span>
          <span className="font-mono text-primary font-bold text-right truncate">{ritualText}</span>
        </div>
        <div className="flex items-center justify-between p-2 rounded-lg bg-surface-muted/60 gap-2">
          <span className="font-semibold text-secondary">Karyakram Slots:</span>
          <span className="text-on-surface-muted font-mono">{slotsCount} daily rituals</span>
        </div>
      </div>

      <Link
        to="/darshan"
        className="w-full border border-border bg-surface-muted hover:bg-border text-secondary py-2 rounded-xl text-xs font-label font-semibold transition-colors flex items-center justify-center gap-1"
      >
        <span className="material-symbols-outlined text-base">edit</span>
        <span>Edit Today&apos;s Pooja Timetable</span>
      </Link>
    </div>
  );
}
