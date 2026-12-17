import React from "react";
import MaterialIcon from "@/components/ui/MaterialIcon";

/**
 * TempleHoursBanner — Displays today's operational darshan hours.
 *
 * @param {object} props
 * @param {string} [props.darshanHoursText="05:00 AM - 12:30 PM | 04:00 PM - 09:00 PM"]
 */
export default function TempleHoursBanner({
  darshanHoursText = "05:00 AM - 12:30 PM | 04:00 PM - 09:00 PM",
}) {
  return (
    <div className="bg-surface-muted/90 border border-border rounded-xl p-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 text-body-sm shadow-sm">
      <div className="flex items-center gap-2 shrink-0">
        <MaterialIcon name="door_open" className="text-primary text-lg" />
        <span className="font-label text-xs font-semibold text-secondary">
          TODAY'S DARSHAN HOURS
        </span>
      </div>
      <span className="text-xs font-mono text-on-surface-muted break-words sm:text-right">
        {darshanHoursText}
      </span>
    </div>
  );
}
