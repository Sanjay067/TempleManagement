import React from "react";

/**
 * EventContextCard — Shows context for the event the devotee is contributing towards.
 *
 * @param {object} props
 * @param {object} props.event
 * @param {string} props.event.title
 * @param {string} [props.event.poojaDetails]
 * @param {string} [props.event.imageUrl]
 */
export default function EventContextCard({ event }) {
  if (!event) return null;

  return (
    <div className="bg-surface-card rounded-xl border border-border p-3.5 flex items-center gap-3 shadow-sm">
      {event.imageUrl && (
        <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-border">
          <img
            src={event.imageUrl}
            alt={event.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <span className="text-[10px] font-label font-bold uppercase tracking-wider text-primary">
          Contributing Towards
        </span>
        <h2 className="font-headline text-body-md font-bold text-secondary truncate text-sm">
          {event.title}
        </h2>
        {event.poojaDetails && (
          <p className="text-xs text-on-surface-muted truncate">
            {event.poojaDetails}
          </p>
        )}
      </div>
    </div>
  );
}
