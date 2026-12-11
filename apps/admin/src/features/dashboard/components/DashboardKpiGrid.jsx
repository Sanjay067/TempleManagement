import React from 'react';
import { Link } from 'react-router-dom';
import { formatCurrencyINR } from '../../../utils/formatters';

export default function DashboardKpiGrid({ stats }) {
  const nextEventTitle = stats.upcomingEvents?.[0]?.title
    ? `Next: ${stats.upcomingEvents[0].title}`
    : 'No upcoming events';

  return (
    <section
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
      aria-label="Key Performance Indicators"
    >
      {/* Total Registered Members */}
      <div className="bg-surface-card p-5 rounded-2xl border border-border shadow-[0_2px_12px_rgba(139,30,30,0.04)] flex items-center justify-between">
        <div>
          <span className="text-xs text-on-surface-muted font-label uppercase tracking-wider block">
            Total Members
          </span>
          <p className="font-headline text-2xl text-secondary font-bold font-mono mt-1">
            {Number(stats.totalRegisteredMembers || 0).toLocaleString('en-IN')}
          </p>
          <span className="text-[11px] text-success font-semibold flex items-center gap-1 mt-1">
            <span className="material-symbols-outlined text-xs">verified</span>
            <span>Active devotees</span>
          </span>
        </div>
        <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
          <span className="material-symbols-outlined text-2xl">group</span>
        </div>
      </div>

      {/* Total Contributions Collected */}
      <div className="bg-surface-card p-5 rounded-2xl border border-border shadow-[0_2px_12px_rgba(139,30,30,0.04)] flex items-center justify-between">
        <div>
          <span className="text-xs text-on-surface-muted font-label uppercase tracking-wider block">
            Total Collections
          </span>
          <p className="font-headline text-2xl text-secondary font-bold font-mono mt-1">
            {formatCurrencyINR(stats.totalContributionsCollected)}
          </p>
          <span className="text-[11px] text-on-surface-muted font-mono mt-1 block">
            Online UPI + Offline
          </span>
        </div>
        <div className="w-12 h-12 rounded-xl bg-accent/20 text-accent flex items-center justify-center">
          <span className="material-symbols-outlined text-2xl">account_balance</span>
        </div>
      </div>

      {/* Pending Verifications */}
      <div className="bg-amber-500/10 p-5 rounded-2xl border-2 border-warning/40 shadow-sm flex items-center justify-between">
        <div>
          <span className="text-xs text-amber-900 font-label font-bold uppercase tracking-wider block">
            Pending Verifications
          </span>
          <p className="font-headline text-2xl text-warning font-bold font-mono mt-1">
            {stats.pendingVerificationsCount} Pending
          </p>
          <Link
            to="/payments"
            className="text-[11px] text-warning hover:underline font-semibold flex items-center gap-1 mt-1"
          >
            <span>Review submissions now</span>
            <span className="material-symbols-outlined text-xs">arrow_forward</span>
          </Link>
        </div>
        <div className="w-12 h-12 rounded-xl bg-warning text-white flex items-center justify-center shadow">
          <span className="material-symbols-outlined text-2xl">verified_user</span>
        </div>
      </div>

      {/* Active Upcoming Events */}
      <div className="bg-surface-card p-5 rounded-2xl border border-border shadow-[0_2px_12px_rgba(139,30,30,0.04)] flex items-center justify-between">
        <div>
          <span className="text-xs text-on-surface-muted font-label uppercase tracking-wider block">
            Active Events
          </span>
          <p className="font-headline text-2xl text-secondary font-bold font-mono mt-1">
            {stats.upcomingEventsCount} Scheduled
          </p>
          <span className="text-[11px] text-primary font-semibold mt-1 block truncate max-w-[160px]">
            {nextEventTitle}
          </span>
        </div>
        <div className="w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center">
          <span className="material-symbols-outlined text-2xl">event_available</span>
        </div>
      </div>
    </section>
  );
}
