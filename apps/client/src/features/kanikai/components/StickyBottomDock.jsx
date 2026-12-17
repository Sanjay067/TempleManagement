import React from "react";
import MaterialIcon from "@/components/ui/MaterialIcon";
import { formatCurrency } from "@/utils/formatCurrency";

/**
 * StickyBottomDock — Fixed bottom action container displaying contribution total and submit CTA.
 *
 * @param {object} props
 * @param {number|string} props.amount
 * @param {function} props.onSubmitClick
 * @param {boolean} [props.disabled=false]
 */
export default function StickyBottomDock({
  amount,
  onSubmitClick,
  disabled = false,
}) {
  const numericAmount = Number(amount) || 0;

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 bg-surface-card/95 backdrop-blur-md border-t border-border shadow-2xl pb-[env(safe-area-inset-bottom)]">
      <div className="p-4 max-w-md md:max-w-lg mx-auto">
        <div className="flex items-center justify-between mb-2 text-xs">
          <span className="text-on-surface-muted font-label">
            Devotee Offering:
          </span>
          <span className="font-headline font-bold text-secondary text-base font-mono">
            {formatCurrency(numericAmount)}
          </span>
        </div>

        <button
          type="button"
          disabled={disabled || numericAmount <= 0}
          onClick={onSubmitClick}
          className="w-full bg-primary hover:bg-[#C85A17] active:bg-[#B34E11] disabled:opacity-50 disabled:cursor-not-allowed text-white py-3.5 px-6 rounded-full font-label text-label-lg font-bold text-center shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <MaterialIcon name="verified" className="text-xl" />
          <span>I Have Paid (Submit Proof)</span>
        </button>
      </div>
    </div>
  );
}
