import React from 'react';

export default function TempleHoursForm({ settings, onChange }) {
  return (
    <div className="bg-surface-card rounded-2xl p-6 border border-border shadow-sm space-y-4">
      <h3 className="font-headline text-sm font-bold text-secondary uppercase tracking-wider flex items-center gap-2">
        <span className="material-symbols-outlined text-accent text-lg">schedule</span>
        <span>Temple Operational Hours &amp; General Pooja Timings</span>
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
        <div>
          <label className="block font-bold text-secondary mb-1">
            Morning Opening Time *
          </label>
          <input
            type="text"
            required
            value={settings.openingHours}
            onChange={(e) => onChange('openingHours', e.target.value)}
            className="w-full p-2.5 rounded-xl border border-border bg-surface focus:ring-2 focus:ring-primary focus:outline-none font-mono text-secondary"
          />
        </div>

        <div>
          <label className="block font-bold text-secondary mb-1">
            Night Closing Time *
          </label>
          <input
            type="text"
            required
            value={settings.closingHours}
            onChange={(e) => onChange('closingHours', e.target.value)}
            className="w-full p-2.5 rounded-xl border border-border bg-surface focus:ring-2 focus:ring-primary focus:outline-none font-mono text-secondary"
          />
        </div>
      </div>

      <div>
        <label className="block font-bold text-secondary mb-1">
          General Pooja Timings Summary *
        </label>
        <input
          type="text"
          required
          value={settings.poojaTimings}
          onChange={(e) => onChange('poojaTimings', e.target.value)}
          className="w-full p-2.5 rounded-xl border border-border bg-surface focus:ring-2 focus:ring-primary focus:outline-none font-mono text-secondary"
        />
      </div>

      <div>
        <label className="block font-bold text-secondary mb-1">
          General Darshan Notices &amp; Devotee Guidelines
        </label>
        <textarea
          rows={3}
          value={settings.generalInfo}
          onChange={(e) => onChange('generalInfo', e.target.value)}
          placeholder="Guidelines regarding traditional dress codes, footwear counters, senior citizen queues, etc."
          className="w-full p-2.5 rounded-xl border border-border bg-surface focus:ring-2 focus:ring-primary focus:outline-none text-xs font-body"
        />
      </div>
    </div>
  );
}
