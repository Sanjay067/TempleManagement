import React from 'react';
import { formatDateIN } from '../../../utils/formatters';

export default function CancellationNoticeCard({ cancelledEvents = [] }) {
  const latestCancelled = cancelledEvents[0];

  return (
    <div className="bg-surface-card rounded-2xl border border-border p-5 shadow-sm">
      <div className="flex items-center gap-2 mb-2 text-warning">
        <span className="material-symbols-outlined text-lg">warning</span>
        <h4 className="font-label text-xs font-bold uppercase tracking-wider text-secondary">
          Event Cancellation Ledger
        </h4>
      </div>
      {latestCancelled ? (
        <p className="text-xs text-on-surface-muted leading-relaxed mb-3">
          <span className="font-semibold text-secondary">
            {latestCancelled.title} ({formatDateIN(latestCancelled.eventDateTime, { day: 'numeric', month: 'short' })})
          </span>{' '}
          is marked Cancelled. Member contributions remain permanently preserved per SRS 3.3.
        </p>
      ) : (
        <p className="text-xs text-on-surface-muted leading-relaxed mb-3">
          No active cancelled event banners right now. All historical financial records remain permanently locked.
        </p>
      )}
      <div className="flex items-center justify-between text-[11px] font-mono text-on-surface-muted pt-2 border-t border-border">
        <span>Cancelled Events: {cancelledEvents.length}</span>
        <span className="text-success font-semibold">Ledger Locked</span>
      </div>
    </div>
  );
}
