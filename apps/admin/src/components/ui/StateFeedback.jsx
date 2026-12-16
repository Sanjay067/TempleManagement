import React from 'react';

export function LoadingState({ message = 'Loading...' }) {
  return (
    <div className="py-12 text-center text-on-surface-muted text-sm font-label">
      {message}
    </div>
  );
}

export function EmptyState({ icon, title, description }) {
  return (
    <div className="bg-surface-card rounded-2xl p-12 text-center border border-border text-on-surface-muted">
      {icon && <span className="material-symbols-outlined text-4xl text-accent mb-2">{icon}</span>}
      <p className="text-sm font-bold text-secondary font-headline">{title}</p>
      {description && <p className="text-xs text-on-surface-muted mt-1">{description}</p>}
    </div>
  );
}
