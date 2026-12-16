import React, { useState } from 'react';
import { Modal } from '../../../components/ui';
import { api } from '../../../services/api';

/**
 * Shared Create / Edit Temple Event modal with Cloudinary/disk image upload support.
 */
export default function EventFormModal({
  isOpen,
  mode = 'create',
  onClose,
  formData,
  onChange,
  onSubmit,
  error
}) {
  const isEdit = mode === 'edit';
  const [isUploadingImages, setIsUploadingImages] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const handleImageFileSelect = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploadingImages(true);
    setUploadError('');
    try {
      const res = await api.uploadEventImages(files);
      const uploadedUrls = res?.data?.urls || [];
      if (uploadedUrls.length > 0) {
        const existing = String(formData.imagesInput || '').trim();
        const combined = existing
          ? `${existing}\n${uploadedUrls.join('\n')}`
          : uploadedUrls.join('\n');
        onChange({ ...formData, imagesInput: combined });
      }
    } catch (err) {
      setUploadError(err.message || 'Image upload failed');
    } finally {
      setIsUploadingImages(false);
      e.target.value = '';
    }
  };

  const previewUrls = String(formData.imagesInput || '')
    .split('\n')
    .map((u) => u.trim())
    .filter(Boolean);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEdit ? 'Edit Event Details' : 'Create New Temple Event'}
      maxWidth="max-w-xl"
    >
      {isEdit && (
        <div className="mb-3 p-3 bg-accent/15 border border-accent/30 rounded-xl text-on-accent text-xs">
          <strong>SRS 3.2 Invariant:</strong> Existing payment audit records will never be modified or deleted through event editing.
        </div>
      )}

      {(error || uploadError) && (
        <div className="mb-3 p-3 rounded-xl bg-error/10 text-error text-xs border border-error/20">
          {error || uploadError}
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-4 text-xs">
        <div>
          <label className="block font-bold text-secondary mb-1">Event Title *</label>
          <input
            type="text"
            required
            placeholder="e.g. Maha Kumbhabhishekam & Special Yagasalai"
            value={formData.title}
            onChange={(e) => onChange({ ...formData, title: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-surface focus:outline-none focus:ring-2 focus:ring-primary text-xs font-body text-secondary"
          />
        </div>

        <div>
          <label className="block font-bold text-secondary mb-1">Description *</label>
          <textarea
            rows={3}
            required
            placeholder="Details of the pooja, rituals, significance, and prasadam arrangements..."
            value={formData.description}
            onChange={(e) => onChange({ ...formData, description: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-surface focus:outline-none focus:ring-2 focus:ring-primary text-xs font-body"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-bold text-secondary mb-1">Event Date &amp; Time *</label>
            <input
              type="datetime-local"
              required
              value={formData.eventDateTime}
              onChange={(e) => onChange({ ...formData, eventDateTime: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-border bg-surface text-xs font-mono"
            />
          </div>

          <div>
            <label className="block font-bold text-secondary mb-1">Expiry Date &amp; Time *</label>
            <input
              type="datetime-local"
              required
              value={formData.expiryTime}
              onChange={(e) => onChange({ ...formData, expiryTime: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-border bg-surface text-xs font-mono"
            />
            {!isEdit && (
              <span className="text-[10px] text-on-surface-muted">
                Auto transitions to Past Events after this
              </span>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="block font-bold text-secondary">
              Event Banner Images (Upload or Paste URLs)
            </label>
            <label className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-muted hover:bg-border text-secondary font-label font-semibold cursor-pointer border border-border transition-colors">
              <span className="material-symbols-outlined text-sm">upload</span>
              <span>{isUploadingImages ? 'Uploading...' : 'Upload Images'}</span>
              <input
                type="file"
                multiple
                accept="image/png,image/jpeg,image/webp"
                disabled={isUploadingImages}
                onChange={handleImageFileSelect}
                className="hidden"
              />
            </label>
          </div>

          {previewUrls.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {previewUrls.map((url, idx) => (
                <img
                  key={`${url}-${idx}`}
                  src={url}
                  alt={`Preview ${idx + 1}`}
                  className="w-16 h-12 rounded-lg object-cover border border-border"
                />
              ))}
            </div>
          )}

          <textarea
            rows={2}
            placeholder="https://res.cloudinary.com/... (one URL per line)"
            value={formData.imagesInput}
            onChange={(e) => onChange({ ...formData, imagesInput: e.target.value })}
            className="w-full px-3.5 py-2 rounded-xl border border-border bg-surface text-xs font-mono"
          />
          {!isEdit && (
            <span className="text-[10px] text-on-surface-muted block">
              SRS 3.1: If left blank, canonical temple images will be displayed automatically.
            </span>
          )}
        </div>

        <div className="p-3 bg-surface-muted rounded-xl border border-border flex items-center justify-between">
          <div>
            <span className="font-bold text-secondary">Requires Kanikai Offering</span>
            <p className="text-[11px] text-on-surface-muted">
              Enables online UPI contribution and payment proof submission
            </p>
          </div>
          <input
            type="checkbox"
            checked={formData.isContributionRequired}
            onChange={(e) => onChange({ ...formData, isContributionRequired: e.target.checked })}
            className="w-4 h-4 text-primary rounded"
          />
        </div>

        <div className="pt-3 border-t border-border flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-full border border-border text-on-surface-muted hover:bg-surface-muted font-semibold text-xs"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isUploadingImages}
            className="px-5 py-2 rounded-full bg-primary hover:bg-[#C85A17] disabled:opacity-50 text-white font-bold text-xs shadow-sm transition"
          >
            {isEdit ? 'Save Changes' : 'Publish Event'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
