import React from "react";
import MaterialIcon from "@/components/ui/MaterialIcon";
import Badge from "@/components/ui/Badge";
import { formatCurrency } from "@/utils/formatCurrency";
import { formatDateTime } from "@/utils/formatDate";

/**
 * ContributionHistoryList — Member's personal offering history.
 *
 * @param {object} props
 * @param {Array<object>} props.contributions
 */
export default function ContributionHistoryList({ contributions = [] }) {
  const totalAmount = contributions
    .filter((c) => c.status === "PAID")
    .reduce((sum, c) => sum + (c.amount || 0), 0);

  const totalOfferings = contributions.length;

  return (
    <section aria-labelledby="history-heading" className="space-y-3">
      <div className="flex items-center justify-between">
        <h3
          id="history-heading"
          className="font-headline text-headline-sm-mobile text-secondary flex items-center gap-1.5"
        >
          <MaterialIcon name="volunteer_activism" className="text-primary text-xl" />
          <span>My Contribution History</span>
        </h3>
        <span className="text-xs text-on-surface-muted font-mono">
          {totalOfferings} Offerings
        </span>
      </div>

      {/* Summary Metrics Bar */}
      <div className="bg-surface-muted border border-border rounded-xl p-3 flex items-center justify-around text-center shadow-sm">
        <div>
          <span className="text-[10px] uppercase font-label font-bold text-on-surface-muted block">
            Approved Offerings
          </span>
          <span className="font-headline font-bold text-secondary text-base font-mono">
            {formatCurrency(totalAmount)}
          </span>
        </div>
        <div className="w-[1px] h-8 bg-border" />
        <div>
          <span className="text-[10px] uppercase font-label font-bold text-on-surface-muted block">
            Total Submissions
          </span>
          <span className="font-headline font-bold text-primary text-base font-mono">
            {totalOfferings}
          </span>
        </div>
      </div>

      {/* Contribution Cards */}
      {contributions.length === 0 ? (
        <div className="bg-surface-card rounded-2xl border border-border p-8 text-center text-on-surface-muted space-y-2">
          <MaterialIcon name="history_edu" className="text-4xl text-on-surface-muted/40" />
          <p className="text-xs">No contributions recorded yet.</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {contributions.map((item) => {
            const isCancelled = Boolean(item.isEventCancelled);
            const statusLower = (item.status || "pending").toLowerCase();

            return (
              <div
                key={item.id}
                className="bg-surface-card rounded-xl border border-border p-3.5 shadow-sm space-y-2 hover:border-primary/40 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h4 className="font-label text-label-md font-bold text-secondary text-sm truncate">
                      {item.eventName}
                    </h4>
                    <p className="text-[11px] text-on-surface-muted font-mono mt-0.5">
                      {formatDateTime(item.createdAt)} • {item.paymentMode || "UPI"}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="font-headline font-bold text-secondary text-sm font-mono block">
                      {formatCurrency(item.amount)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1 border-t border-border/60">
                  {/* Status Badge */}
                  <Badge variant={statusLower}>
                    {item.status === "PAID" && "Approved (Paid)"}
                    {item.status === "PENDING" && "Pending Verification"}
                    {item.status === "REJECTED" && "Rejected"}
                    {!["PAID", "PENDING", "REJECTED"].includes(item.status) &&
                      item.status}
                  </Badge>

                  {/* Cancelled Event Badge (SRS Section 3.3 & 6.5) */}
                  {isCancelled && (
                    <Badge variant="cancelled" icon="event_busy">
                      Cancelled Event
                    </Badge>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
