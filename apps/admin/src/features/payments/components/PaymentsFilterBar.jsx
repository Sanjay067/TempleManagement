import React from 'react';
import { PaymentStatus } from '../../../contracts';

export default function PaymentsFilterBar({
  statusFilter,
  onStatusChange,
  pendingCount,
  searchQuery,
  onSearchChange,
  selectedEventId,
  onEventChange,
  events = []
}) {
  const tabs = [
    { id: PaymentStatus.PENDING, label: 'Pending Verifications', count: pendingCount },
    { id: PaymentStatus.PAID, label: 'Approved (Paid)' },
    { id: PaymentStatus.REJECTED, label: 'Rejected / Flagged' },
    { id: 'OFFLINE', label: 'Offline Records' },
    { id: 'ALL', label: 'All Submissions' }
  ];

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
      {/* Status Pills */}
      <div className="flex flex-wrap gap-1.5 p-1 bg-surface-muted rounded-xl text-xs font-semibold">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onStatusChange(tab.id)}
            className={`px-3 py-1.5 rounded-lg transition font-label flex items-center gap-1.5 ${
              statusFilter === tab.id
                ? 'bg-secondary text-white shadow-xs font-bold'
                : 'text-on-surface-muted hover:text-secondary'
            }`}
          >
            <span>{tab.label}</span>
            {tab.count !== undefined && (
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                  statusFilter === tab.id ? 'bg-accent text-on-accent' : 'bg-warning text-white'
                }`}
              >
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 w-full md:w-auto">
        <div className="relative w-full sm:w-52">
          <span className="material-symbols-outlined text-sm absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-muted">
            search
          </span>
          <input
            type="text"
            placeholder="Search member or event..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-8 pr-3 py-1.5 bg-surface-card border border-border rounded-xl text-xs focus:ring-2 focus:ring-primary focus:outline-none w-full font-body"
          />
        </div>

        <select
          value={selectedEventId}
          onChange={(e) => onEventChange(e.target.value)}
          className="px-3 py-1.5 bg-surface-card border border-border rounded-xl text-xs focus:ring-2 focus:ring-primary focus:outline-none font-body text-secondary font-semibold w-full sm:w-auto"
        >
          <option value="ALL">All Events</option>
          {events.map((evt) => (
            <option key={evt._id} value={evt._id}>
              {evt.title}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
