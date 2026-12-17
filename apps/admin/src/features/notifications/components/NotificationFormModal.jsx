import React from 'react';
import { Modal } from '../../../components/ui';
import { TargetAudience } from '../../../contracts';

/**
 * Shared Create / Edit Temple Announcement modal.
 */
export default function NotificationFormModal({
  isOpen,
  mode = 'create',
  onClose,
  formData,
  onChange,
  members = [],
  onSubmit,
  error
}) {
  const isEdit = mode === 'edit';

  const handleToggleMember = (memberId, checked) => {
    const nextIds = checked
      ? [...formData.targetMemberIds, memberId]
      : formData.targetMemberIds.filter((id) => id !== memberId);
    onChange({ ...formData, targetMemberIds: nextIds });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEdit ? 'Edit Announcement' : 'Broadcast Temple Announcement'}
      maxWidth="max-w-lg"
    >
      {error && (
        <div className="mb-3 p-2.5 rounded-xl bg-error/10 text-error text-xs border border-error/20">
          {error}
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-4 text-xs">
        <div>
          <label className="block font-bold text-secondary mb-1">Announcement Title *</label>
          <input
            type="text"
            required
            placeholder="e.g. Special Annadhanam & Prasadam Notice"
            value={formData.title}
            onChange={(e) => onChange({ ...formData, title: e.target.value })}
            className="w-full p-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary focus:outline-none bg-surface font-body text-secondary"
          />
        </div>

        <div>
          <label className="block font-bold text-secondary mb-1">Message Body *</label>
          <textarea
            rows={3}
            required
            placeholder="Details of the announcement, pooja schedule changes, or guidelines..."
            value={formData.message}
            onChange={(e) => onChange({ ...formData, message: e.target.value })}
            className="w-full p-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary focus:outline-none bg-surface font-body"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="order-1">
            <label className="block font-bold text-secondary mb-1">
              Target Audience (SRS 8.2) *
            </label>
            <select
              value={formData.targetAudience}
              onChange={(e) => onChange({ ...formData, targetAudience: e.target.value })}
              className="w-full p-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary focus:outline-none bg-surface font-body"
            >
              <option value={TargetAudience.ALL}>All Members</option>
              <option value={TargetAudience.PAID}>Paid Members (Donors)</option>
              <option value={TargetAudience.UNPAID}>Unpaid Members</option>
              <option value={TargetAudience.INDIVIDUAL}>Selected Individual Members</option>
            </select>
          </div>

          {formData.targetAudience === TargetAudience.INDIVIDUAL && (
            <div className="order-2 sm:order-3 sm:col-span-2 p-3 bg-surface-muted rounded-xl border border-border">
              <label className="block font-bold text-secondary mb-1">
                Select Individual Devotees:
              </label>
              <div className="max-h-36 overflow-y-auto space-y-1">
                {members
                  .filter((m) => m.isActive)
                  .map((m) => (
                    <label key={m._id} className="flex items-center gap-2 text-secondary cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.targetMemberIds.includes(m._id)}
                        onChange={(e) => handleToggleMember(m._id, e.target.checked)}
                        className="rounded text-primary"
                      />
                      <span>
                        {m.name} ({m.mobileNumber})
                      </span>
                    </label>
                  ))}
              </div>
            </div>
          )}

          <div className="order-3 sm:order-2">
            <label className="block font-bold text-secondary mb-1">Expiry Date &amp; Time *</label>
            <input
              type="datetime-local"
              required
              value={formData.expiryDate}
              onChange={(e) => onChange({ ...formData, expiryDate: e.target.value })}
              className="w-full p-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary focus:outline-none bg-surface font-mono"
            />
          </div>
        </div>

        {!isEdit && (
          <div className="p-2.5 rounded-xl bg-surface-muted text-on-surface-muted text-[11px] flex items-center gap-2">
            <span className="material-symbols-outlined text-base text-primary">mail</span>
            <span>
              Delivered via website feed &amp; dispatched as email. Auto-marked read on viewing.
            </span>
          </div>
        )}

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
            {isEdit ? 'Save Changes' : 'Publish Announcement'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
