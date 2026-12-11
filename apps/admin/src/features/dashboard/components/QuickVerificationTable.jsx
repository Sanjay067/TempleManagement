import React from 'react';
import { Link } from 'react-router-dom';
import { formatCurrencyINR, getInitials } from '../../../utils/formatters';

export default function QuickVerificationTable({ contributions, totalPendingCount }) {
  return (
    <div className="lg:col-span-2 bg-surface-card rounded-2xl border border-border shadow-sm overflow-hidden flex flex-col">
      <div className="p-5 border-b border-border flex items-center justify-between bg-surface-card">
        <div>
          <h2 className="font-headline text-headline-sm text-secondary">Quick Verification Queue</h2>
          <p className="text-xs text-on-surface-muted">
            Devotee UPI payment screenshots awaiting administrative audit
          </p>
        </div>
        <Link
          to="/payments"
          className="text-primary hover:underline text-xs font-label font-semibold flex items-center gap-1"
        >
          <span>View All ({totalPendingCount})</span>
          <span className="material-symbols-outlined text-sm">open_in_new</span>
        </Link>
      </div>

      <div className="overflow-x-auto flex-1">
        <table className="w-full text-left border-collapse text-body-sm">
          <thead>
            <tr className="bg-surface-muted/60 border-b border-border text-on-surface-muted font-label text-[11px] uppercase tracking-wider">
              <th className="py-3 px-4">Receipt ID</th>
              <th className="py-3 px-4">Member Name</th>
              <th className="py-3 px-4">Event</th>
              <th className="py-3 px-4">Amount</th>
              <th className="py-3 px-4">Screenshot</th>
              <th className="py-3 px-4 text-right">Quick Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {contributions.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-8 text-center text-on-surface-muted text-xs">
                  No pending payment proofs awaiting review. All submissions audited!
                </td>
              </tr>
            ) : (
              contributions.map((c) => (
                <tr key={c._id} className="hover:bg-surface-muted/40 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-semibold text-secondary">
                    #RCP-{c._id.slice(-4).toUpperCase()}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-primary/20 text-primary font-bold text-xs flex items-center justify-center">
                        {getInitials(c.member?.name)}
                      </span>
                      <span className="font-medium text-secondary">{c.member?.name}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-xs max-w-[160px] truncate">
                    {c.event?.title}
                  </td>
                  <td className="py-3.5 px-4 font-bold font-mono text-secondary">
                    {formatCurrencyINR(c.amount)}
                  </td>
                  <td className="py-3.5 px-4">
                    {c.paymentProofUrl ? (
                      <Link
                        to="/payments"
                        className="inline-flex items-center gap-1 text-xs text-primary hover:underline font-medium"
                      >
                        <span className="material-symbols-outlined text-sm">image</span>
                        <span>Preview Proof</span>
                      </Link>
                    ) : (
                      <span className="text-on-surface-muted text-xs italic">Offline</span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <Link
                      to="/payments"
                      className="bg-primary hover:bg-[#C85A17] text-white px-3 py-1 rounded-full text-xs font-label font-semibold inline-flex items-center gap-1 shadow-sm transition"
                    >
                      <span>Verify</span>
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
