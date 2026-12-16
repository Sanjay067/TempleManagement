import React from 'react';
import { EventStatus } from '../../../contracts';
import { EventStatusBadge } from '../../../components/ui';
import { formatDateTimeIN } from '../../../utils/formatters';

const DEFAULT_TEMPLE_IMAGE = '/images/default-temple-banner.jpg';

export default function EventCard({ event, onEdit, onCancel }) {
  const displayImage = event.images && event.images.length > 0 ? event.images[0] : DEFAULT_TEMPLE_IMAGE;
  const isCancelled = event.status === EventStatus.CANCELLED;

  return (
    <div
      className={`bg-surface-card rounded-2xl border overflow-hidden shadow-sm flex flex-col ${
        isCancelled ? 'border-error/40 bg-error/5' : 'border-border'
      }`}
    >
      {/* Image Banner */}
      <div className="relative h-44 bg-surface-muted overflow-hidden">
        <img
          src={displayImage}
          alt={event.title}
          onError={(e) => {
            if (!e.currentTarget.dataset.fallbackApplied) {
              e.currentTarget.dataset.fallbackApplied = '1';
              e.currentTarget.src = DEFAULT_TEMPLE_IMAGE;
            }
          }}
          className={`w-full h-full object-cover ${isCancelled ? 'grayscale-50' : ''}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        <div className="absolute top-3 left-3">
          <EventStatusBadge status={event.status} />
        </div>

        {event.images?.length > 1 && (
          <div className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-black/60 text-white text-[10px] font-bold flex items-center gap-1 backdrop-blur-xs">
            <span className="material-symbols-outlined text-xs">image</span>
            +{event.images.length - 1} photos
          </div>
        )}

        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="text-white font-headline font-bold text-base leading-snug line-clamp-1">
            {event.title}
          </h3>
        </div>
      </div>

      {/* Event Details */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
        <p className="text-xs text-on-surface-muted line-clamp-2 leading-relaxed">
          {event.description}
        </p>

        <div className="space-y-2 text-xs text-on-surface-muted pt-2 border-t border-border">
          <div className="flex items-center justify-between">
            <span className="font-label">Event Date:</span>
            <span className="font-semibold text-secondary font-mono">
              {formatDateTimeIN(event.eventDateTime)}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="font-label">Auto Expiry:</span>
            <span className="font-semibold text-secondary font-mono">
              {formatDateTimeIN(event.expiryTime)}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="font-label">Kanikai Offering:</span>
            <span
              className={`font-semibold px-2 py-0.5 rounded text-[11px] ${
                event.isContributionRequired
                  ? 'bg-success/10 text-success'
                  : 'bg-surface-muted text-on-surface-muted'
              }`}
            >
              {event.isContributionRequired ? 'Required (Online UPI)' : 'Free / Not Required'}
            </span>
          </div>

          {isCancelled && event.cancelledAt && (
            <div className="p-2 rounded-lg bg-error/10 text-error text-[11px] flex items-start gap-1.5 border border-error/20">
              <span className="material-symbols-outlined text-sm mt-0.5">warning</span>
              <div>
                <strong>Cancelled:</strong> {formatDateTimeIN(event.cancelledAt)}
                <p className="text-[10px] text-error mt-0.5">
                  SRS 3.3: Offering records preserved. No refunds.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="pt-2 flex items-center justify-end gap-2 border-t border-border">
          <button
            type="button"
            onClick={() => onEdit(event)}
            className="px-3 py-1.5 rounded-full border border-border text-secondary hover:bg-surface-muted font-semibold text-xs flex items-center gap-1 transition"
          >
            <span className="material-symbols-outlined text-xs">edit</span>
            <span>Edit</span>
          </button>

          {!isCancelled && (
            <button
              type="button"
              onClick={() => onCancel(event)}
              className="px-3 py-1.5 rounded-full border border-error/30 text-error hover:bg-error/10 font-semibold text-xs flex items-center gap-1 transition"
            >
              <span className="material-symbols-outlined text-xs">cancel</span>
              <span>Cancel Event</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
