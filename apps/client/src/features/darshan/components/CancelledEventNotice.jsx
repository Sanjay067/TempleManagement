import React from "react";
import MaterialIcon from "@/components/ui/MaterialIcon";

/**
 * CancelledEventNotice — Amber/crimson banner displayed when an event was recently cancelled.
 * Persists for 24 hours per SRS Section 3.3.
 *
 * @param {object} props
 * @param {object} [props.notice]
 * @param {string} props.notice.eventName - Name of cancelled event
 * @param {string} [props.notice.reason] - Reason for cancellation
 * @param {string} [props.notice.message] - Clarification message (e.g. contributions preserved)
 */
export default function CancelledEventNotice({ notice }) {
  if (!notice || !notice.eventName) return null;

  return (
    <div className="bg-amber-500/10 border-l-4 border-amber-600 rounded-r-xl p-3 flex items-start gap-2.5 shadow-sm">
      <MaterialIcon
        name="announcement"
        className="text-amber-700 text-lg shrink-0 mt-0.5"
      />
      <div className="text-xs text-amber-900 leading-relaxed">
        <span className="font-bold">Notice:</span>{" "}
        <span className="font-semibold">{notice.eventName}</span>{" "}
        {notice.reason ? `has been cancelled due to ${notice.reason}.` : "has been cancelled."}{" "}
        <span className="underline">
          {notice.message || "All contributions are preserved in temple records."}
        </span>
      </div>
    </div>
  );
}
