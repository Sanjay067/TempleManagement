import React from 'react';

/**
 * Reusable dialog modal with backdrop and consistent surface card styling.
 */
export default function Modal({
  isOpen,
  onClose,
  title,
  subtitle,
  icon,
  iconTone = 'text-secondary',
  maxWidth = 'max-w-lg',
  borderTone = 'border-border',
  children
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
      <div
        className={`bg-surface-card rounded-2xl ${maxWidth} w-full p-6 shadow-2xl border ${borderTone} max-h-[90vh] overflow-y-auto`}
      >
        {(title || onClose) && (
          <div className="flex items-start justify-between pb-3 border-b border-border gap-3">
            <div className="flex items-center gap-2 min-w-0">
              {icon && (
                <span className={`material-symbols-outlined text-2xl shrink-0 ${iconTone}`}>
                  {icon}
                </span>
              )}
              <div className="min-w-0">
                {title && (
                  <h3 className="font-headline font-bold text-secondary text-base truncate">
                    {title}
                  </h3>
                )}
                {subtitle && (
                  <p className="text-[11px] text-on-surface-muted mt-0.5">{subtitle}</p>
                )}
              </div>
            </div>
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="text-on-surface-muted hover:text-secondary p-1 shrink-0"
                aria-label="Close modal"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            )}
          </div>
        )}

        <div className={title || onClose ? 'mt-4' : ''}>{children}</div>
      </div>
    </div>
  );
}
