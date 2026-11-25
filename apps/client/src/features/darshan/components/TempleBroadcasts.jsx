import React from "react";
import MaterialIcon from "@/components/ui/MaterialIcon";

/**
 * TempleBroadcasts — Section showing active announcements from temple administration.
 *
 * @param {object} props
 * @param {Array<object>} props.broadcasts
 */
export default function TempleBroadcasts({ broadcasts = [] }) {
  if (!broadcasts || broadcasts.length === 0) return null;

  return (
    <section aria-labelledby="announcements-heading" className="space-y-2">
      <div className="flex items-center justify-between">
        <h2
          id="announcements-heading"
          className="font-headline text-headline-sm-mobile text-secondary flex items-center gap-1.5"
        >
          <MaterialIcon name="campaign" className="text-primary text-xl" />
          <span>Temple Broadcasts</span>
        </h2>
        <span className="text-xs text-on-surface-muted">
          {broadcasts.length} New
        </span>
      </div>

      <div className="space-y-2.5">
        {broadcasts.map((item) => (
          <div
            key={item.id}
            className={`bg-surface-card rounded-xl border p-3.5 shadow-sm relative overflow-hidden ${
              item.isToday ? "border-primary/30" : "border-border opacity-90"
            }`}
          >
            {item.isToday && (
              <div className="absolute top-0 left-0 bottom-0 w-1 bg-primary" />
            )}
            <div className="flex items-start justify-between gap-2 mb-1">
              <h3 className="font-label text-label-md font-bold text-secondary text-sm">
                {item.title}
              </h3>
              <span
                className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full shrink-0 ${
                  item.isToday
                    ? "text-primary bg-primary/10"
                    : "text-on-surface-muted bg-surface-muted"
                }`}
              >
                {item.dateBadge}
              </span>
            </div>
            <p className="text-body-sm text-on-surface-muted text-xs leading-relaxed">
              {item.message}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
