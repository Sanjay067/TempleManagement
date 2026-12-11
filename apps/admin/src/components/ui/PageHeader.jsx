import React from 'react';

/**
 * Consistent top section header for admin pages.
 */
export default function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h2 className="font-headline text-headline-sm text-secondary">{title}</h2>
        {subtitle && <p className="text-xs text-on-surface-muted">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-2 self-start sm:self-auto">{actions}</div>}
    </div>
  );
}
