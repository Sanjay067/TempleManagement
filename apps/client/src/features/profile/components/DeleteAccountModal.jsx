import React from "react";
import MaterialIcon from "@/components/ui/MaterialIcon";

/**
 * DeleteAccountModal — Self-account deletion confirmation modal (Soft delete: isActive = false).
 *
 * @param {object} props
 * @param {boolean} props.isOpen
 * @param {function} props.onClose
 * @param {function} props.onConfirm
 * @param {boolean} [props.isDeleting=false]
 */
export default function DeleteAccountModal({
  isOpen,
  onClose,
  onConfirm,
  isDeleting = false,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-surface-card w-full max-w-sm rounded-2xl border border-border shadow-2xl p-6 text-center animate-in fade-in zoom-in duration-200">
        <div className="w-14 h-14 rounded-full bg-error/15 text-error flex items-center justify-center mx-auto mb-3.5">
          <MaterialIcon name="warning" className="text-3xl" />
        </div>

        <h3 className="font-headline text-headline-sm text-secondary mb-2 text-lg font-bold">
          Delete Member Account?
        </h3>

        <p className="text-body-sm text-on-surface-muted text-xs leading-relaxed mb-4">
          Your profile will be deactivated immediately. As per temple trust financial audit regulations,{" "}
          <span className="font-bold text-secondary">
            all your past contribution and payment records will remain permanently preserved
          </span>{" "}
          in temple records.
        </p>

        <div className="space-y-2">
          <button
            type="button"
            disabled={isDeleting}
            onClick={onConfirm}
            className="w-full bg-error hover:bg-red-700 disabled:opacity-50 text-white py-2.5 px-4 rounded-full font-label text-sm font-bold block shadow-sm transition-colors cursor-pointer"
          >
            {isDeleting ? "Deactivating..." : "Yes, Delete My Account"}
          </button>
          <button
            type="button"
            disabled={isDeleting}
            onClick={onClose}
            className="w-full border border-border text-on-surface-muted hover:bg-surface-muted py-2.5 px-4 rounded-full font-label text-sm font-medium transition-colors cursor-pointer"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
