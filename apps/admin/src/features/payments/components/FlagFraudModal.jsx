import React from 'react';
import { Modal } from '../../../components/ui';

export default function FlagFraudModal({
  contribution,
  reason,
  onReasonChange,
  onClose,
  onSubmit,
  error
}) {
  if (!contribution) return null;

  return (
    <Modal
      isOpen={Boolean(contribution)}
      onClose={onClose}
      title="Flag Offering as Fraudulent?"
      subtitle={`Devotee: ${contribution.member?.name || 'Devotee'} · Confirmed strikes: ${contribution.member?.fakePaymentCount || 0}/5`}
      icon="shield_with_heart"
      iconTone="text-error"
      maxWidth="max-w-md"
      borderTone="border-error/30"
    >
      <div className="mb-3 p-3 bg-error/10 border border-error/20 rounded-xl text-[11px] text-error space-y-1">
        <span className="font-bold">SRS Section 7 Fraud Threshold Rule:</span>
        <p>
          Confirmed fake attempts are permanently recorded. If strikes exceed 5, the devotee receives an automatic public <strong>Red Border</strong>.
        </p>
      </div>

      {error && (
        <div className="mb-3 p-2 bg-error/10 text-error text-xs rounded-lg border border-error/20">
          {error}
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-3">
        <div>
          <label className="block text-xs font-bold text-secondary mb-1">
            Fraud Detection Reason *
          </label>
          <textarea
            required
            rows={2}
            placeholder="e.g. Photoshop modified receipt, duplicate UTR from prior year..."
            value={reason}
            onChange={(e) => onReasonChange(e.target.value)}
            className="w-full p-2.5 border border-border rounded-xl text-xs focus:ring-2 focus:ring-error focus:outline-none bg-surface"
          />
        </div>

        <div className="flex items-center justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border border-border rounded-full text-xs font-semibold text-on-surface-muted hover:bg-surface-muted"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-error text-white rounded-full text-xs font-bold shadow-sm"
          >
            Confirm Fraud Flag
          </button>
        </div>
      </form>
    </Modal>
  );
}
