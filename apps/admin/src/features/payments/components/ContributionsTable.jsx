import React from 'react';
import { PaymentStatus } from '../../../contracts';
import { PaymentStatusBadge } from '../../../components/ui';
import { formatCurrencyINR, formatDateIN, getInitials } from '../../../utils/formatters';

export default function ContributionsTable({
  contributions,
  onPreviewProof,
  onApprove,
  onOpenReject,
  onOpenFlagFraud
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse text-body-sm">
        <thead>
          <tr className="bg-surface-muted/60 border-b border-border text-on-surface-muted font-label text-[11px] uppercase tracking-wider">
            <th className="py-3 px-4">Receipt ID</th>
            <th className="py-3 px-4">Member Info</th>
            <th className="py-3 px-4">Event</th>
            <th className="py-3 px-4">Amount</th>
            <th className="py-3 px-4">Mode</th>
            <th className="py-3 px-4">Payment Proof</th>
            <th className="py-3 px-4">Status</th>
            <th className="py-3 px-4">Date</th>
            <th className="py-3 px-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {contributions.map((c) => {
            const isRedBorder = c.member?.hasRedBorder;
            const isPending = c.status === PaymentStatus.PENDING;

            return (
              <tr
                key={c._id}
                className={`hover:bg-surface-muted/40 transition-colors ${
                  isRedBorder ? 'bg-red-50/40' : ''
                }`}
              >
                <td className="py-3.5 px-4 font-mono font-semibold text-secondary">
                  #RCP-{c._id.slice(-4).toUpperCase()}
                </td>

                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                        isRedBorder
                          ? 'fraud-red-border bg-red-100 text-red-700'
                          : 'bg-primary/20 text-primary'
                      }`}
                    >
                      {getInitials(c.member?.name)}
                    </span>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-secondary">{c.member?.name}</span>
                        {isRedBorder && (
                          <span className="text-[9px] px-1.5 py-0.2 bg-fraud text-white font-extrabold rounded">
                            RED BORDER
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-on-surface-muted font-mono block">
                        {c.member?.mobileNumber}
                      </span>
                    </div>
                  </div>
                </td>

                <td className="py-3.5 px-4">
                  <div className="max-w-[170px]">
                    <span className="font-medium text-secondary truncate block">
                      {c.event?.title}
                    </span>
                    {c.isEventCancelled && (
                      <span className="text-[10px] px-1.5 py-0.2 rounded bg-error/10 text-error font-bold inline-block mt-0.5">
                        Cancelled Event
                      </span>
                    )}
                  </div>
                </td>

                <td className="py-3.5 px-4 font-bold font-mono text-secondary text-sm">
                  {formatCurrencyINR(c.amount)}
                </td>

                <td className="py-3.5 px-4">
                  <span className="text-[11px] px-2 py-0.5 rounded-md font-semibold bg-surface-muted text-on-surface-muted">
                    {c.paymentMode} {c.isOffline ? '· (Offline)' : ''}
                  </span>
                </td>

                <td className="py-3.5 px-4">
                  {c.paymentProofUrl ? (
                    <button
                      type="button"
                      onClick={() => onPreviewProof(c.paymentProofUrl)}
                      className="inline-flex items-center gap-1 text-xs text-primary hover:underline font-medium"
                    >
                      <span className="material-symbols-outlined text-sm">image</span>
                      <span>Preview Proof</span>
                    </button>
                  ) : (
                    <span className="text-on-surface-muted italic text-xs">
                      {c.isOffline ? 'Counter Entry' : 'None'}
                    </span>
                  )}
                </td>

                <td className="py-3.5 px-4">
                  <PaymentStatusBadge status={c.status} />
                  {c.rejectionReason && (
                    <p
                      className="text-[10px] text-error mt-0.5 max-w-[130px] truncate"
                      title={c.rejectionReason}
                    >
                      {c.rejectionReason}
                    </p>
                  )}
                </td>

                <td className="py-3.5 px-4 text-on-surface-muted font-mono text-[11px]">
                  {formatDateIN(c.createdAt, { day: 'numeric', month: 'short' })}
                </td>

                <td className="py-3.5 px-4 text-right">
                  {isPending ? (
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => onApprove(c)}
                        className="bg-success hover:bg-[#156639] text-white px-2.5 py-1 rounded-full text-xs font-label font-semibold inline-flex items-center gap-1 shadow-sm transition"
                        title="Approve Offering"
                      >
                        <span>Approve</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenReject(c)}
                        className="border border-border text-on-surface-muted hover:bg-surface-muted px-2.5 py-1 rounded-full text-xs font-label font-semibold transition"
                        title="Reject Offering"
                      >
                        <span>Reject</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenFlagFraud(c)}
                        className="p-1 rounded-full text-error hover:bg-error/10 transition"
                        title="Flag Confirmed Fraud (SRS Section 7)"
                      >
                        <span className="material-symbols-outlined text-base">shield</span>
                      </button>
                    </div>
                  ) : (
                    <span className="text-on-surface-muted text-[11px] font-mono">Audited</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
