import React from 'react';
import { Modal } from '../../../components/ui';
import { PaymentMode, PaymentStatus } from '../../../contracts';

export default function OfflineOfferingModal({
  isOpen,
  onClose,
  formData,
  onChange,
  members = [],
  events = [],
  onSubmit,
  error
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Record Offline Offering"
      subtitle="Manually register cash, counter UPI, or bank transfer offerings received at the temple office."
      maxWidth="max-w-md"
    >
      {error && (
        <div className="mb-3 p-2 bg-error/10 text-error text-xs rounded-lg border border-error/20">
          {error}
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-3.5 text-xs">
        <div>
          <label className="block font-bold text-secondary mb-1">Select Devotee *</label>
          <select
            required
            value={formData.memberId}
            onChange={(e) => onChange({ ...formData, memberId: e.target.value })}
            className="w-full p-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary focus:outline-none bg-surface font-body"
          >
            <option value="">-- Choose registered devotee --</option>
            {members
              .filter((m) => m.isActive)
              .map((m) => (
                <option key={m._id} value={m._id}>
                  {m.name} ({m.mobileNumber})
                </option>
              ))}
          </select>
        </div>

        <div>
          <label className="block font-bold text-secondary mb-1">Select Event *</label>
          <select
            required
            value={formData.eventId}
            onChange={(e) => onChange({ ...formData, eventId: e.target.value })}
            className="w-full p-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary focus:outline-none bg-surface font-body"
          >
            <option value="">-- Choose event --</option>
            {events.map((e) => (
              <option key={e._id} value={e._id}>
                {e.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block font-bold text-secondary mb-1">Offering Amount (₹) *</label>
          <input
            type="number"
            required
            min="1"
            placeholder="e.g. 1001"
            value={formData.amount}
            onChange={(e) => onChange({ ...formData, amount: e.target.value })}
            className="w-full p-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary focus:outline-none bg-surface font-mono font-bold"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block font-bold text-secondary mb-1">Payment Mode *</label>
            <select
              value={formData.paymentMode}
              onChange={(e) => onChange({ ...formData, paymentMode: e.target.value })}
              className="w-full p-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary focus:outline-none bg-surface font-body"
            >
              <option value={PaymentMode.CASH}>Cash Offering</option>
              <option value={PaymentMode.UPI}>Counter UPI QR</option>
              <option value={PaymentMode.BANK_TRANSFER}>Bank Transfer (NEFT)</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-secondary mb-1">Status *</label>
            <select
              value={formData.status}
              onChange={(e) => onChange({ ...formData, status: e.target.value })}
              className="w-full p-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary focus:outline-none bg-surface font-body"
            >
              <option value={PaymentStatus.PAID}>Paid</option>
              <option value={PaymentStatus.NOT_PAID}>Not Paid (Pledged)</option>
            </select>
          </div>
        </div>

        <div className="p-2.5 rounded-xl bg-surface-muted text-on-surface-muted text-[11px]">
          <strong>SRS 6.4 Invariant:</strong> Records your admin ID and the timestamp into the permanent audit ledger.
        </div>

        <div className="flex items-center justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border border-border rounded-full font-semibold text-on-surface-muted hover:bg-surface-muted"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 bg-primary hover:bg-[#C85A17] text-white font-bold rounded-full shadow-sm"
          >
            Record Offering
          </button>
        </div>
      </form>
    </Modal>
  );
}
