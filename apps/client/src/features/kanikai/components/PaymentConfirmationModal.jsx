import React from "react";
import MaterialIcon from "@/components/ui/MaterialIcon";
import { formatCurrency } from "@/utils/formatCurrency";

/**
 * PaymentConfirmationModal — Confirmation dialog before irreversibly submitting contribution.
 *
 * @param {object} props
 * @param {boolean} props.isOpen
 * @param {function} props.onClose
 * @param {function} props.onConfirm
 * @param {number|string} props.amount
 * @param {string} props.eventName
 * @param {string} [props.beneficiary="Sree Bathira Kaali Amman Kovil Trust"]
 * @param {boolean} [props.isSubmitting=false]
 */
export default function PaymentConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  amount,
  eventName,
  beneficiary = "Sree Bathira Kaali Amman Kovil Trust",
  isSubmitting = false,
}) {
  if (!isOpen) return null;

  const numericAmount = Number(amount) || 0;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div
        data-component-id="modal-standard"
        className="bg-surface-card w-full max-w-sm rounded-2xl border border-border shadow-2xl p-6 text-center animate-in fade-in zoom-in duration-200"
      >
        {/* Success / Question Checkmark */}
        <div className="w-14 h-14 rounded-full bg-success/15 text-success flex items-center justify-center mx-auto mb-3.5">
          <MaterialIcon name="task_alt" className="text-3xl" />
        </div>

        <h3 className="font-headline text-headline-sm text-secondary mb-2 text-lg font-bold">
          Confirm Payment Submission
        </h3>

        <p className="text-body-sm text-on-surface-muted text-xs leading-relaxed mb-4">
          Did you successfully transfer{" "}
          <span className="font-bold text-secondary font-mono">
            {formatCurrency(numericAmount)}
          </span>{" "}
          via your UPI app and attach the correct screenshot? Pending submissions cannot be edited once sent.
        </p>

        {/* Verification Summary Card */}
        <div className="bg-surface-muted rounded-xl p-3 text-left border border-border mb-5 text-[11px] text-on-surface-muted space-y-1">
          <div className="flex justify-between">
            <span>Event:</span>
            <span className="font-semibold text-secondary truncate ml-2">
              {eventName}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Beneficiary:</span>
            <span className="font-semibold text-secondary">{beneficiary}</span>
          </div>
          <div className="flex justify-between">
            <span>Status after submission:</span>
            <span className="font-bold text-warning">Pending Verification</span>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-2">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onConfirm}
            className="w-full bg-primary hover:bg-[#C85A17] disabled:opacity-50 text-white py-2.5 px-4 rounded-full font-label text-label-md font-bold block shadow-sm transition-colors cursor-pointer"
          >
            {isSubmitting ? "Submitting..." : "Yes, Submit for Verification"}
          </button>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
            className="w-full border border-border text-on-surface-muted hover:bg-surface-muted py-2.5 px-4 rounded-full font-label text-label-md font-medium transition-colors cursor-pointer"
          >
            Cancel &amp; Review
          </button>
        </div>
      </div>
    </div>
  );
}
