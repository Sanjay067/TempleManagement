import React, { useRef } from "react";
import MaterialIcon from "@/components/ui/MaterialIcon";
import { sampleUpiReceipt } from "@/assets";

/**
 * PaymentProofUploader — Upload dropzone and preview for UPI transaction screenshots.
 *
 * @param {object} props
 * @param {File|null} props.file - Selected file object
 * @param {string|null} props.previewUrl - Data URL or preview link
 * @param {function} props.onFileSelect - Callback when file is chosen
 * @param {function} props.onRemove - Callback when file is removed
 */
export default function PaymentProofUploader({
  file,
  previewUrl,
  onFileSelect,
  onRemove,
}) {
  const inputRef = useRef(null);

  const handleInputChange = (e) => {
    const selected = e.target.files?.[0];
    if (selected) {
      onFileSelect(selected);
    }
  };

  const hasAttachment = Boolean(file || previewUrl);
  const fileName = file?.name || "UPI_Receipt_1001_MahaShivaratri.jpg";
  const fileSize = file
    ? `${(file.size / 1024).toFixed(0)} KB`
    : "384 KB • Attached";

  return (
    <div className="bg-surface-card rounded-2xl border border-border p-4 shadow-sm space-y-3">
      <div className="flex items-center justify-between">
        <label className="font-label text-label-md font-bold text-secondary flex items-center gap-1.5 text-sm">
          <MaterialIcon name="receipt_long" className="text-primary text-lg" />
          <span>Upload Payment Screenshot</span>
        </label>
        <span
          className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full border ${
            hasAttachment
              ? "text-emerald-700 bg-emerald-50 border-emerald-200"
              : "text-amber-700 bg-amber-50 border-amber-200"
          }`}
        >
          {hasAttachment ? "Attached (1 File)" : "Proof Required"}
        </span>
      </div>

      <p className="text-xs text-on-surface-muted">
        Upload a clear screenshot of your successful UPI transaction showing UTR number.
      </p>

      {/* Hidden native input */}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleInputChange}
        className="hidden"
      />

      {hasAttachment ? (
        /* Attached Screenshot Preview Card */
        <div className="border-2 border-dashed border-primary/40 rounded-xl p-3 bg-surface-muted/40 relative">
          <div className="flex items-center gap-3">
            <div className="w-14 h-20 rounded-lg overflow-hidden border border-border shadow-sm shrink-0 bg-white">
              <img
                src={previewUrl || sampleUpiReceipt}
                alt="UPI Receipt Preview"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1 text-xs font-semibold text-secondary truncate">
                <span className="truncate">{fileName}</span>
              </div>
              <p className="text-[11px] font-mono text-on-surface-muted mt-0.5">
                {fileSize}
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className="inline-flex items-center gap-1 text-[11px] text-success font-semibold">
                  <MaterialIcon name="check_circle" className="text-xs" />
                  <span>Ready to Submit</span>
                </span>
                <button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  className="text-[11px] text-primary hover:underline cursor-pointer"
                >
                  Change
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Empty Upload Dropzone */
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="w-full border-2 border-dashed border-border hover:border-primary/60 rounded-xl p-6 bg-surface-muted/30 flex flex-col items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
            <MaterialIcon name="photo_camera" className="text-2xl" />
          </div>
          <span className="text-xs font-label font-bold text-secondary">
            Tap or drop to upload UPI screenshot
          </span>
          <span className="text-[10px] text-on-surface-muted font-mono">
            JPG, PNG or WEBP (Max 5MB)
          </span>
        </button>
      )}
    </div>
  );
}
