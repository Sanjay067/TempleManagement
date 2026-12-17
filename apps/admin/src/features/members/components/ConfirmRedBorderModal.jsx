import React from 'react';
import { Modal } from '../../../components/ui';

export default function ConfirmRedBorderModal({
  isOpen,
  member,
  onClose,
  onConfirm,
  error,
  isSubmitting = false
}) {
  if (!member) return null;

  const isApplying = !member.hasRedBorder;

  return (
    <Modal
      isOpen={isOpen}
      onClose={isSubmitting ? undefined : onClose}
      maxWidth="max-w-md"
      borderTone={isApplying ? 'border-error/30' : 'border-border'}
    >
      <div className="flex items-center gap-3">
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
            isApplying ? 'bg-error/10 text-error' : 'bg-secondary/10 text-secondary'
          }`}
        >
          <span className="material-symbols-outlined text-xl">
            {isApplying ? 'warning' : 'verified_user'}
          </span>
        </div>

        <h3 className="font-headline text-headline-sm text-secondary">
          {isApplying
            ? `Apply Red Border to "${member.name}"?`
            : `Clear Red Border for "${member.name}"?`}
        </h3>
      </div>

      <div
        className={`mt-3 p-3 rounded-xl border text-xs space-y-1.5 ${isApplying
            ? 'bg-error/10 border-error/20 text-error'
            : 'bg-surface-muted border-border text-on-surface'
          }`}
      >
        <p className="font-bold">Fraud Oversight:</p>
        <p className="text-[11px] leading-relaxed">
          {isApplying
            ? `Applying the Red Border flag to ${member.name} will make it visible across the entire platform.`
            : `This will manually clear the public Red Border status for ${member.name}. Historical fraud logs will remain permanently saved.`}
        </p>
      </div>

      {error && (
        <div className="mt-3 p-2.5 rounded-xl bg-error/10 text-error text-xs border border-error/20">
          {error}
        </div>
      )}

      <div className="mt-6 flex items-center justify-end gap-3">
        <button
          type="button"
          disabled={isSubmitting}
          onClick={onClose}
          className="px-4 py-2 rounded-full border border-border text-on-surface-muted hover:bg-surface-muted font-semibold text-xs disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="button"
          disabled={isSubmitting}
          onClick={onConfirm}
          className={`px-5 py-2 rounded-full text-white font-bold text-xs shadow-sm transition disabled:opacity-50 ${isApplying
              ? 'bg-error hover:bg-error/90'
              : 'bg-secondary hover:bg-secondary/90'
            }`}
        >
          {isSubmitting
            ? 'Updating...'
            : isApplying
              ? 'Apply Red Border'
              : 'Clear Red Border'}
        </button>
      </div>
    </Modal>
  );
}
