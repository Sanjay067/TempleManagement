import React, { useState, useEffect } from "react";
import MaterialIcon from "@/components/ui/MaterialIcon";
import { defaultAvatar } from "@/assets";

/**
 * EditProfileModal — Update member name, mobile number, address, and avatar photo.
 * Streams photo via multipart FormData to Cloudinary / server upload pipeline.
 */
export default function EditProfileModal({
  isOpen,
  onClose,
  member,
  onSave,
  isSaving = false,
  error = "",
}) {
  const [name, setName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [address, setAddress] = useState("");
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);

  useEffect(() => {
    if (isOpen && member) {
      setName(member.name || "");
      setMobileNumber(member.mobileNumber || "");
      setAddress(member.address || "");
      setPhotoFile(null);
      setPhotoPreview(member.profilePhotoUrl || null);
    }
  }, [isOpen, member]);

  if (!isOpen || !member) return null;

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoFile(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", name.trim());
    formData.append("mobileNumber", mobileNumber.trim());
    formData.append("address", address.trim());
    if (photoFile) {
      formData.append("profilePhoto", photoFile);
    }
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-surface-card w-full max-w-md rounded-2xl border border-border shadow-2xl p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-3 border-b border-border">
          <h3 className="font-headline text-base font-bold text-secondary">
            Edit Devotee Profile
          </h3>
          <button
            type="button"
            disabled={isSaving}
            onClick={onClose}
            className="text-on-surface-muted hover:text-secondary p-1 cursor-pointer"
          >
            <MaterialIcon name="close" className="text-xl" />
          </button>
        </div>

        {error && (
          <div className="mt-3 p-3 bg-error/10 border border-error/20 rounded-xl text-xs text-error">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-xs">
          {/* Avatar Upload */}
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-accent/40 shrink-0 bg-surface-muted">
              <img
                src={photoPreview || defaultAvatar}
                alt={name || "Profile"}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <label className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface-muted hover:bg-border text-secondary font-label font-semibold cursor-pointer border border-border transition-colors">
                <MaterialIcon name="photo_camera" className="text-sm" />
                <span>{photoFile ? "Change Selected Photo" : "Upload Profile Photo"}</span>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handlePhotoChange}
                  className="hidden"
                />
              </label>
              <p className="text-[10px] text-on-surface-muted mt-1">
                JPG, PNG, or WebP up to 5MB.
              </p>
            </div>
          </div>

          <div>
            <label className="block font-label font-bold text-secondary mb-1">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-border bg-surface text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block font-label font-bold text-secondary mb-1">
              Mobile Number *
            </label>
            <input
              type="tel"
              required
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-border bg-surface text-secondary font-mono focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block font-label font-bold text-secondary mb-1">
              Residential Address *
            </label>
            <textarea
              rows={2}
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-border bg-surface text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block font-label font-bold text-on-surface-muted mb-1">
              Email Address (Immutable)
            </label>
            <input
              type="email"
              disabled
              value={member.email || ""}
              className="w-full p-2.5 rounded-xl border border-border bg-surface-muted text-on-surface-muted cursor-not-allowed"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-2">
            <button
              type="button"
              disabled={isSaving}
              onClick={onClose}
              className="px-4 py-2 rounded-full border border-border text-on-surface-muted hover:bg-surface-muted font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="px-5 py-2 rounded-full bg-primary hover:bg-[#C85A17] disabled:opacity-50 text-white font-bold shadow-sm transition-colors cursor-pointer"
            >
              {isSaving ? "Saving..." : "Save Profile"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
