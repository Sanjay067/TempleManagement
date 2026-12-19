import React from 'react';
import { Modal } from '../../../components/ui';

/**
 * SRS 9.7 email-based admin password recovery modal.
 */
export default function ForgotPasswordModal({
  isOpen,
  onClose,
  email,
  onEmailChange,
  onSubmit,
  submitted,
  message,
  error,
  isSubmitting = false
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Admin Password Recovery"
      subtitle="Per SRS Section 9.7, admin password recovery is strictly handled via email verification link."
      maxWidth="max-w-sm"
    >
      {error && (
        <div className="mb-3 p-3.5 bg-error/10 border border-error/30 rounded-xl text-error text-body-sm flex items-start gap-2.5">
          <span className="material-symbols-outlined text-lg shrink-0 mt-0.5">error</span>
          <span>{error}</span>
        </div>
      )}

      {submitted ? (
        <div className="p-3.5 bg-success/10 border border-success/30 rounded-xl text-success text-body-sm flex items-start gap-2.5">
          <span className="material-symbols-outlined text-lg shrink-0 mt-0.5">check_circle</span>
          <span>{message}</span>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-3.5 text-body-sm">
          <div>
            <label className="block text-on-surface font-semibold mb-1 font-label">
              Trustee Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => onEmailChange(e.target.value)}
              placeholder="admin@bathirakaali.org"
              className="w-full p-2.5 rounded-xl bg-surface border border-border text-on-surface focus:outline-none focus:ring-2 focus:ring-primary text-body-sm"
            />
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2.5 bg-primary hover:bg-[#c25a1b] text-white font-semibold rounded-xl text-label-md transition shadow-sm disabled:opacity-50"
          >
            {isSubmitting ? 'Sending Recovery Link...' : 'Send Recovery Link'}
          </button>
        </form>
      )}

      <button
        type="button"
        onClick={onClose}
        className="w-full mt-4 py-2 border border-border text-on-surface-muted hover:text-on-surface hover:bg-surface-muted rounded-xl text-body-sm transition"
      >
        Close
      </button>
    </Modal>
  );
}
