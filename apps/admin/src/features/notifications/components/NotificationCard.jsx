import React from 'react';
import { AudienceBadge } from '../../../components/ui';
import { formatDateIN, formatDateTimeIN } from '../../../utils/formatters';

export default function NotificationCard({ notification, onEdit, onDelete }) {
  const isExpired = new Date(notification.expiryDate) < new Date();

  return (
    <div
      className={`bg-surface-card rounded-2xl p-5 border transition shadow-sm flex flex-col md:flex-row md:items-start justify-between gap-4 ${
        isExpired ? 'border-border opacity-60 bg-surface-muted/30' : 'border-border hover:border-primary/40'
      }`}
    >
      <div className="space-y-2 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <AudienceBadge audience={notification.targetAudience} />

          {isExpired ? (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full font-mono bg-surface-muted text-on-surface-muted">
              Expired
            </span>
          ) : (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full font-mono bg-success/10 text-success flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
              Active on Feed &amp; Email
            </span>
          )}
        </div>

        <h3 className="font-headline font-bold text-base text-secondary leading-snug">
          {notification.title}
        </h3>
        <p className="text-xs text-on-surface-muted leading-relaxed max-w-3xl">
          {notification.message}
        </p>

        <div className="flex flex-wrap items-center gap-4 text-[11px] text-on-surface-muted font-mono pt-1">
          <span>Published: {formatDateIN(notification.createdAt, { dateStyle: 'medium' })}</span>
          <span>Expires: {formatDateTimeIN(notification.expiryDate)}</span>
          {notification.targetMemberIds?.length > 0 && (
            <span className="text-secondary font-semibold">
              Targeted: {notification.targetMemberIds.length} devotee(s)
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 self-end md:self-start shrink-0">
        <button
          type="button"
          onClick={() => onEdit(notification)}
          className="p-1.5 rounded-full border border-border hover:bg-surface-muted text-secondary transition"
          title="Edit Announcement"
        >
          <span className="material-symbols-outlined text-base">edit</span>
        </button>

        <button
          type="button"
          onClick={() => onDelete(notification._id)}
          className="p-1.5 rounded-full border border-error/20 hover:bg-error/10 text-error transition"
          title="Delete Announcement"
        >
          <span className="material-symbols-outlined text-base">delete</span>
        </button>
      </div>
    </div>
  );
}
