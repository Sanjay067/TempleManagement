import React from 'react';
import { EventStatusBadge, PaymentStatusBadge } from '../../../components/ui';
import { formatCurrencyINR, formatDateIN } from '../../../utils/formatters';

export default function EventReportAccordion({
  report,
  isExpanded,
  onToggle,
  onExportCSV,
  onExportExcel
}) {
  return (
    <div className="bg-surface-card rounded-2xl border border-border shadow-sm overflow-hidden">
      {/* Event Summary Bar */}
      <div
        onClick={onToggle}
        className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer hover:bg-surface-muted/30 transition"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent/20 border border-accent/40 text-accent flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-2xl">temple_hindu</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-headline font-bold text-sm text-secondary">{report.eventName}</h3>
              <EventStatusBadge status={report.eventStatus} compact />
            </div>
            <p className="text-xs text-on-surface-muted mt-0.5 font-mono">
              Date: {formatDateIN(report.eventDateTime, { dateStyle: 'medium' })}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between md:justify-end gap-6">
          <div className="text-left md:text-right">
            <span className="text-[10px] text-on-surface-muted uppercase font-label block">Donors</span>
            <span className="font-bold text-xs text-secondary font-mono">
              {report.numberOfContributors} devotees
            </span>
          </div>

          <div className="text-left md:text-right">
            <span className="text-[10px] text-on-surface-muted uppercase font-label block">Collections</span>
            <span className="font-headline font-bold text-base text-secondary font-mono">
              {formatCurrencyINR(report.totalAmountCollected)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onExportCSV(report);
              }}
              title="Download Event CSV"
              className="p-1.5 rounded-full border border-border hover:bg-surface-muted text-secondary transition"
            >
              <span className="material-symbols-outlined text-sm">download</span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onExportExcel(report);
              }}
              title="Download Event Excel"
              className="p-1.5 rounded-full border border-border hover:bg-surface-muted text-secondary transition"
            >
              <span className="material-symbols-outlined text-sm">table_view</span>
            </button>

            <div className="p-1 text-on-surface-muted">
              <span className="material-symbols-outlined text-lg">
                {isExpanded ? 'expand_less' : 'expand_more'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Expanded Table */}
      {isExpanded && (
        <div className="border-t border-border bg-surface-muted/30 p-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
            <h4 className="text-xs font-bold font-headline text-secondary uppercase tracking-wider">
              Individual Offerings ({report.records.length})
            </h4>
            <span className="text-[11px] text-on-surface-muted font-mono">
              SRS Section 12: Permanent Financial Ledger
            </span>
          </div>

          {report.records.length === 0 ? (
            <div className="py-6 text-center text-xs text-on-surface-muted">
              No individual offerings recorded for this event yet.
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-border bg-surface-card">
              <table className="w-full text-left text-xs">
                <thead className="bg-surface-muted/60 text-on-surface-muted font-label text-[11px] uppercase border-b border-border">
                  <tr>
                    <th className="py-2.5 px-3.5">Devotee Name</th>
                    <th className="py-2.5 px-3.5">Mobile</th>
                    <th className="py-2.5 px-3.5">Amount (₹)</th>
                    <th className="py-2.5 px-3.5">Payment Mode</th>
                    <th className="py-2.5 px-3.5">Status</th>
                    <th className="py-2.5 px-3.5">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-on-surface">
                  {report.records.map((rec) => (
                    <tr key={rec.id} className="hover:bg-surface-muted/30">
                      <td className="py-2.5 px-3.5 font-semibold text-secondary">{rec.memberName}</td>
                      <td className="py-2.5 px-3.5 text-on-surface-muted font-mono text-[11px]">
                        {rec.mobileNumber}
                      </td>
                      <td className="py-2.5 px-3.5 font-bold font-mono text-secondary">
                        {formatCurrencyINR(rec.amount)}
                      </td>
                      <td className="py-2.5 px-3.5">
                        <span className="text-[10px] px-2 py-0.5 rounded bg-surface-muted font-semibold text-on-surface-muted">
                          {rec.paymentMode} {rec.isOffline ? '(Offline)' : ''}
                        </span>
                      </td>
                      <td className="py-2.5 px-3.5">
                        <PaymentStatusBadge status={rec.status} />
                      </td>
                      <td className="py-2.5 px-3.5 text-on-surface-muted font-mono text-[11px]">
                        {formatDateIN(rec.date)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
