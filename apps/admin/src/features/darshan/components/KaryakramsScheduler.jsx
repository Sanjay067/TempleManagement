import React from 'react';

export default function KaryakramsScheduler({
  karyakrams = [],
  onItemChange,
  onAddItem,
  onRemoveItem
}) {
  return (
    <div className="bg-surface-card rounded-2xl p-6 border border-border shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-headline text-sm font-bold text-secondary uppercase tracking-wider flex items-center gap-2">
            <span className="material-symbols-outlined text-accent text-lg">auto_awesome</span>
            <span>Daily Karyakrams Schedule (SRS Section 5.3)</span>
          </h3>
          <p className="text-on-surface-muted text-xs mt-0.5">
            The exact chronological rituals celebrated daily in the sanctum sanctorum.
          </p>
        </div>

        <button
          type="button"
          onClick={onAddItem}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-border bg-surface-muted hover:bg-border text-secondary font-label text-xs font-semibold transition"
        >
          <span className="material-symbols-outlined text-xs">add</span>
          <span>Add Pooja Slot</span>
        </button>
      </div>

      <div className="space-y-3 pt-2">
        {karyakrams.map((item, index) => (
          <div
            key={index}
            className="p-4 rounded-xl border border-border bg-surface flex flex-col md:flex-row md:items-center gap-3"
          >
            <div className="w-full md:w-36 shrink-0">
              <label className="block text-[10px] font-bold text-on-surface-muted uppercase mb-1 font-label">
                Time Slot
              </label>
              <input
                type="text"
                required
                value={item.time}
                onChange={(e) => onItemChange(index, 'time', e.target.value)}
                className="w-full p-2 rounded-lg border border-border bg-surface-card text-xs font-mono font-semibold text-secondary"
              />
            </div>

            <div className="flex-1">
              <label className="block text-[10px] font-bold text-on-surface-muted uppercase mb-1 font-label">
                Ritual / Seva Title
              </label>
              <input
                type="text"
                required
                value={item.title}
                onChange={(e) => onItemChange(index, 'title', e.target.value)}
                className="w-full p-2 rounded-lg border border-border bg-surface-card text-xs font-bold text-secondary font-headline"
              />
            </div>

            <div className="flex-1">
              <label className="block text-[10px] font-bold text-on-surface-muted uppercase mb-1 font-label">
                Ritual Details
              </label>
              <input
                type="text"
                value={item.details}
                onChange={(e) => onItemChange(index, 'details', e.target.value)}
                className="w-full p-2 rounded-lg border border-border bg-surface-card text-xs text-on-surface-muted"
              />
            </div>

            <button
              type="button"
              onClick={() => onRemoveItem(index)}
              className="p-2 text-on-surface-muted hover:text-error hover:bg-error/10 rounded-lg self-end md:self-center transition"
              title="Remove Slot"
            >
              <span className="material-symbols-outlined text-base">delete</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
