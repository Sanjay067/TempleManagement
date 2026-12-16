import React from 'react';
import { Modal } from '../../../components/ui';

export default function CancelEventModal({ isOpen, event, onClose, onConfirm }) {
  if (!event) return null;

  return (
    <Modal isOpen={isOpen} maxWidth="max-w-md" borderTone="border-error/30">
      <div className="w-12 h-12 rounded-full bg-error/10 text-error flex items-center justify-center mb-4">
        <span className="material-symbols-outlined text-2xl">warning</span>
      </div>

      <h3 className="font-headline text-headline-sm text-secondary">
        Cancel &quot;{event.title}&quot;?
      </h3>

      <div className="mt-3 p-3 rounded-xl bg-error/10 border border-error/20 text-error text-xs space-y-1.5">
        <p className="font-bold">SRS Section 3.3 Non-Negotiable Invariants:</p>
        <ul className="list-disc pl-4 space-y-1 text-[11px]">
          <li>Offering records remain permanently preserved in the ledger.</li>
          <li>Cancelled event displays on member feed for 24h with a Cancelled label.</li>
          <li><strong>Strictly no refunds</strong> are provided.</li>
        </ul>
      </div>

      <div className="mt-6 flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 rounded-full border border-border text-on-surface-muted hover:bg-surface-muted font-semibold text-xs"
        >
          Go Back
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className="px-5 py-2 rounded-full bg-error text-white font-bold text-xs shadow-sm transition"
        >
          Yes, Cancel Event
        </button>
      </div>
    </Modal>
  );
}
