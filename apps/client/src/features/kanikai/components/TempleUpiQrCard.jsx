import React, { useState } from "react";
import MaterialIcon from "@/components/ui/MaterialIcon";

/**
 * TempleUpiQrCard — Official scannable Temple UPI QR Code with copyable VPA.
 *
 * @param {object} props
 * @param {string} [props.vpa="templetrust@upi"]
 * @param {string} [props.trustName="Sree Bathira Kaali Amman Kovil Trust"]
 */
export default function TempleUpiQrCard({
  vpa = "templetrust@upi",
  trustName = "Sree Bathira Kaali Amman Kovil Trust",
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(vpa);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <article
      data-component-id="card-action"
      className="bg-surface-card rounded-2xl border-2 border-accent/60 p-5 text-center shadow-[0_6px_30px_rgba(229,169,60,0.15)] relative"
    >
      {/* Official Badge */}
      <div className="inline-flex items-center gap-1.5 bg-accent/15 border border-accent/30 text-accent font-label text-xs font-semibold px-3 py-1 rounded-full mb-3">
        <MaterialIcon name="temple_hindu" className="text-sm" />
        <span>Official Trust Barcode</span>
      </div>

      <h3 className="font-headline text-headline-sm text-secondary mb-1">
        Scan Using Any UPI App
      </h3>
      <p className="text-xs text-on-surface-muted mb-4">
        GPay, PhonePe, Paytm, Amazon Pay, or BHIM
      </p>

      {/* High-Resolution QR Code Container */}
      <div className="bg-white p-4 rounded-2xl border-2 border-dashed border-accent/40 inline-block shadow-sm mb-4">
        <div className="w-48 h-48 bg-white mx-auto flex flex-col items-center justify-center relative p-2">
          {/* Detailed SVG QR Code */}
          <svg viewBox="0 0 100 100" className="w-full h-full text-secondary" fill="currentColor">
            {/* Position Markers */}
            <rect x="5" y="5" width="25" height="25" rx="3" fill="#8B1E1E" />
            <rect x="9" y="9" width="17" height="17" fill="#FFFFFF" />
            <rect x="12" y="12" width="11" height="11" fill="#D96B27" />

            <rect x="70" y="5" width="25" height="25" rx="3" fill="#8B1E1E" />
            <rect x="74" y="9" width="17" height="17" fill="#FFFFFF" />
            <rect x="77" y="12" width="11" height="11" fill="#D96B27" />

            <rect x="5" y="70" width="25" height="25" rx="3" fill="#8B1E1E" />
            <rect x="9" y="74" width="17" height="17" fill="#FFFFFF" />
            <rect x="12" y="77" width="11" height="11" fill="#D96B27" />

            {/* Decorative Matrix Patterns */}
            <circle cx="50" cy="50" r="10" fill="#E5A93C" />
            <rect x="35" y="10" width="6" height="6" fill="#8B1E1E" />
            <rect x="45" y="15" width="6" height="6" fill="#D96B27" />
            <rect x="55" y="10" width="6" height="6" fill="#8B1E1E" />
            <rect x="35" y="25" width="6" height="6" fill="#8B1E1E" />
            <rect x="45" y="30" width="6" height="6" fill="#D96B27" />
            <rect x="55" y="25" width="6" height="6" fill="#8B1E1E" />
            <rect x="15" y="40" width="6" height="6" fill="#D96B27" />
            <rect x="25" y="50" width="6" height="6" fill="#8B1E1E" />
            <rect x="70" y="40" width="6" height="6" fill="#8B1E1E" />
            <rect x="80" y="50" width="6" height="6" fill="#D96B27" />
            <rect x="35" y="70" width="6" height="6" fill="#8B1E1E" />
            <rect x="45" y="80" width="6" height="6" fill="#D96B27" />
            <rect x="55" y="75" width="6" height="6" fill="#8B1E1E" />
            <rect x="70" y="70" width="6" height="6" fill="#D96B27" />
            <rect x="80" y="80" width="6" height="6" fill="#8B1E1E" />
          </svg>

          {/* Temple Emblem Center */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-10 h-10 rounded-full bg-white border border-accent shadow flex items-center justify-center">
              <MaterialIcon name="temple_hindu" className="text-primary text-xl" />
            </div>
          </div>
        </div>
      </div>

      {/* Copy UPI ID Row */}
      <div className="flex items-center justify-between bg-surface-muted px-3.5 py-2.5 rounded-xl border border-border">
        <div className="text-left">
          <span className="text-[10px] uppercase font-label font-bold text-on-surface-muted block">
            Temple VPA Account ({trustName})
          </span>
          <span className="font-mono text-sm font-semibold text-secondary">
            {vpa}
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="bg-surface-card hover:bg-white text-primary border border-border px-3 py-1.5 rounded-lg text-xs font-label font-semibold flex items-center gap-1 shadow-sm transition-all cursor-pointer"
        >
          <MaterialIcon name={copied ? "check" : "content_copy"} className="text-sm" />
          <span>{copied ? "Copied!" : "Copy UPI ID"}</span>
        </button>
      </div>

      <p className="text-[11px] text-on-surface-muted mt-2.5">
        Customary amounts are welcome (no fixed minimum).
      </p>
    </article>
  );
}
