import React from "react";
import { Link } from "react-router";
import MaterialIcon from "@/components/ui/MaterialIcon";
import { formatCurrency } from "@/utils/formatCurrency";

/**
 * SubmissionSuccessView — Screen displayed after a contribution proof is successfully uploaded.
 *
 * @param {object} props
 * @param {number|string} props.amount
 * @param {string} props.eventName
 * @param {string} [props.referenceId]
 */
export default function SubmissionSuccessView({
  amount,
  eventName,
  referenceId = "KANIKAI-SUB-" + Math.floor(100000 + Math.random() * 900000),
}) {
  const numericAmount = Number(amount) || 0;

  return (
    <div className="bg-surface-card rounded-2xl border border-border p-6 shadow-sm text-center space-y-4 animate-in fade-in zoom-in duration-200">
      {/* Icon */}
      <div className="w-16 h-16 rounded-full bg-warning/15 text-warning flex items-center justify-center mx-auto">
        <MaterialIcon name="schedule" className="text-3xl" />
      </div>

      <div className="space-y-1">
        <span className="inline-block bg-warning/15 text-warning px-3 py-1 rounded-full text-xs font-label font-bold">
          PENDING ADMIN VERIFICATION
        </span>
        <h2 className="font-headline text-headline-sm text-secondary font-bold text-lg pt-2">
          Offering Submitted
        </h2>
        <p className="text-xs text-on-surface-muted leading-relaxed">
          Your contribution of{" "}
          <span className="font-bold text-secondary font-mono">
            {formatCurrency(numericAmount)}
          </span>{" "}
          for <span className="font-semibold text-secondary">{eventName}</span>{" "}
          has been safely recorded. Temple administrators will verify the transaction screenshot shortly.
        </p>
      </div>

      {/* Audit Detail Box */}
      <div className="bg-surface-muted rounded-xl p-3 text-left border border-border text-xs text-on-surface-muted space-y-1 font-mono">
        <div className="flex justify-between">
          <span className="text-[11px]">Submission Ref:</span>
          <span className="font-semibold text-secondary">{referenceId}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[11px]">Timestamp:</span>
          <span>{new Date().toLocaleString("en-IN")}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[11px]">Status:</span>
          <span className="text-warning font-bold">Pending Review</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="pt-2 space-y-2">
        <Link
          to="/profile"
          className="w-full bg-primary hover:bg-[#C85A17] text-white py-3 px-4 rounded-full font-label text-sm font-bold block shadow-sm transition-colors text-center"
        >
          View My Contribution History
        </Link>
        <Link
          to="/"
          className="w-full border border-border text-on-surface-muted hover:bg-surface-muted py-2.5 px-4 rounded-full font-label text-sm font-medium block transition-colors text-center"
        >
          Back to Darshan Feed
        </Link>
      </div>
    </div>
  );
}
