import React from 'react';
import { PaymentStatus, EventStatus, TargetAudience } from '../../contracts';

const PAYMENT_STATUS_STYLES = {
  [PaymentStatus.PAID]: 'bg-success/10 text-success',
  [PaymentStatus.PENDING]: 'bg-warning/15 text-warning font-mono',
  [PaymentStatus.REJECTED]: 'bg-error/10 text-error',
  [PaymentStatus.NOT_PAID]: 'bg-surface-muted text-on-surface-muted'
};

const EVENT_STATUS_STYLES = {
  [EventStatus.CANCELLED]: 'bg-error text-white',
  [EventStatus.PAST]: 'bg-surface-muted text-secondary',
  [EventStatus.UPCOMING]: 'bg-primary text-white'
};

const AUDIENCE_STYLES = {
  [TargetAudience.ALL]: 'bg-secondary/10 text-secondary',
  [TargetAudience.PAID]: 'bg-success/10 text-success',
  [TargetAudience.UNPAID]: 'bg-warning/15 text-warning',
  [TargetAudience.INDIVIDUAL]: 'bg-accent/20 text-on-accent'
};

export function PaymentStatusBadge({ status }) {
  const style = PAYMENT_STATUS_STYLES[status] || PAYMENT_STATUS_STYLES[PaymentStatus.NOT_PAID];
  return (
    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full inline-block ${style}`}>
      {status}
    </span>
  );
}

export function EventStatusBadge({ status, compact = false }) {
  const style = EVENT_STATUS_STYLES[status] || 'bg-surface-muted text-secondary';
  const sizeClass = compact
    ? 'text-[10px] px-2 py-0.5 font-semibold'
    : 'text-[11px] font-extrabold px-2.5 py-1 shadow-sm';

  return (
    <span className={`rounded-full font-mono ${sizeClass} ${style}`}>
      {status}
    </span>
  );
}

export function AudienceBadge({ audience }) {
  const style = AUDIENCE_STYLES[audience] || 'bg-surface-muted text-secondary';
  return (
    <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full font-mono uppercase tracking-wider ${style}`}>
      Audience: {audience}
    </span>
  );
}
