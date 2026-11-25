/**
 * ImageUploader — Drag-and-drop or click-to-upload image component.
 *
 * Shows a dashed upload area in the default state, and an image
 * preview with file info in the attached state.
 *
 * @param {object} props
 * @param {function} props.onFileSelect - Called with the selected File object
 * @param {string} [props.preview] - Image preview URL (data URL or object URL)
 * @param {string} [props.fileName] - Display name of the attached file
 * @param {string} [props.fileSize] - Formatted file size string (e.g. "2.4 MB")
 * @param {function} [props.onRemove] - Called when "Change" button is clicked
 * @param {string} [props.label='Upload Image'] - Label text
 * @param {string} [props.helpText] - Help text below the uploader
 */
import React, { useRef } from "react";
import { cn } from "@/utils/cn";
import MaterialIcon from "./MaterialIcon";
import Badge from "./Badge";

export default function ImageUploader({
  onFileSelect,
  preview,
  fileName,
  fileSize,
  onRemove,
  label = "Upload Image",
  helpText,
}) {
  const fileInputRef = useRef(null);

  function handleClick() {
    fileInputRef.current?.click();
  }

  function handleChange(e) {
    const file = e.target.files?.[0];
    if (file) onFileSelect(file);
  }

  function handleDrop(e) {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) onFileSelect(file);
  }

  function handleDragOver(e) {
    e.preventDefault();
  }

  const hasFile = !!preview;

  return (
    <div className="space-y-1.5">
      {/* Label */}
      {label && (
        <label className="block font-label text-label-md font-bold text-secondary">
          {label}
        </label>
      )}

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleChange}
      />

      {hasFile ? (
        /* Attached state — preview with file info */
        <div className="flex items-center gap-3 p-3 rounded-xl border-2 border-success/30 bg-success/5">
          {/* Thumbnail */}
          <img
            src={preview}
            alt={fileName || "Uploaded preview"}
            className="w-14 h-14 rounded-lg object-cover border border-border"
          />

          {/* File info */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-on-surface truncate">
              {fileName || "Image"}
            </p>
            {fileSize && (
              <p className="text-xs text-on-surface-muted">{fileSize}</p>
            )}
            <Badge variant="success" icon="check_circle" className="mt-1">
              Ready to Submit
            </Badge>
          </div>

          {/* Change button */}
          {onRemove && (
            <button
              type="button"
              onClick={onRemove}
              className="text-xs font-label font-semibold text-primary hover:underline cursor-pointer"
            >
              Change
            </button>
          )}
        </div>
      ) : (
        /* Default state — dashed upload area */
        <button
          type="button"
          onClick={handleClick}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          className={cn(
            "w-full flex flex-col items-center justify-center gap-2 p-6",
            "rounded-xl border-2 border-dashed border-border",
            "bg-surface-muted/50 hover:bg-surface-muted transition-colors duration-150",
            "cursor-pointer"
          )}
        >
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            <MaterialIcon name="photo_camera" className="text-2xl text-primary" />
          </div>
          <span className="text-sm font-label font-semibold text-on-surface-muted">
            Tap to upload
          </span>
          <span className="text-xs text-on-surface-muted/70">
            or drag and drop an image
          </span>
        </button>
      )}

      {/* Help text */}
      {helpText && (
        <p className="text-xs text-on-surface-muted font-body">{helpText}</p>
      )}
    </div>
  );
}
