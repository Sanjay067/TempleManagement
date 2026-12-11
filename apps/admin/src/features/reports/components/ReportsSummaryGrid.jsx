import React from 'react';
import { formatCurrencyINR } from '../../../utils/formatters';

export default function ReportsSummaryGrid({ totalCollections, totalContributors, totalEvents }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
      <div className="bg-surface-card p-5 rounded-2xl border border-border shadow-sm">
        <span className="text-xs font-label uppercase tracking-wider text-on-surface-muted block">
          Grand Total Collections
        </span>
        <div className="font-headline text-2xl font-bold font-mono text-secondary mt-1">
          {formatCurrencyINR(totalCollections)}
        </div>
        <span className="text-[11px] text-on-surface-muted font-mono mt-1 block">
          All online and counter offerings
        </span>
      </div>

      <div className="bg-surface-card p-5 rounded-2xl border border-border shadow-sm">
        <span className="text-xs font-label uppercase tracking-wider text-on-surface-muted block">
          Unique Devotee Donors
        </span>
        <div className="font-headline text-2xl font-bold font-mono text-secondary mt-1">
          {totalContributors}
        </div>
        <span className="text-[11px] text-on-surface-muted font-mono mt-1 block">
          Verified registered contributors
        </span>
      </div>

      <div className="bg-surface-card p-5 rounded-2xl border border-border shadow-sm">
        <span className="text-xs font-label uppercase tracking-wider text-on-surface-muted block">
          Tracked Temple Events
        </span>
        <div className="font-headline text-2xl font-bold font-mono text-secondary mt-1">
          {totalEvents}
        </div>
        <span className="text-[11px] text-on-surface-muted font-mono mt-1 block">
          Including cancelled &amp; past festivals
        </span>
      </div>
    </div>
  );
}
