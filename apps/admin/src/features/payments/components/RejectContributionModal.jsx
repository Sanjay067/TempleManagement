import React from 'react';
import { Modal } from '../../../components/ui';
import { formatCurrencyINR } from '../../../utils/formatters';

export default function RejectContributionModal({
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
      title={`Reject Offering of ${formatCurrencyINR(contribution.amount)}?`}
      subtitle={`Devotee: ${contribution.member?.name || 'Devotee'}. Rejection requires a mandatory reason.`}
      maxWidth="max-w-md"
    >
      {error && (
        <div className="mb-3 p-2 bg-error/10 text-error text-xs rounded-lg border border-error/20">
          {error}
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-3">
        <div>
          <label className="block text-xs font-bold text-secondary mb-1">
            Reason for Rejection *
          </label>
          <textarea
            required
            rows={2}
            placeholder="e.g. Screenshot blurry, amount mismatch, or incomplete transaction confirmation..."
            value={reason}
            onChange={(e) => onReasonChange(e.target.value)}
            className="w-full p-2.5 border border-border rounded-xl text-xs focus:ring-2 focus:ring-primary focus:outline-none bg-surface"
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
            className="px-4 py-2 bg-secondary text-white rounded-full text-xs font-bold shadow-sm"
          >
            Confirm Rejection
          </button>
        </div>
      </form>
    </Modal>
  );
}
