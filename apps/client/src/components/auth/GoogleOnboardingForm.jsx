import React, { useState } from "react";
import MaterialIcon from "@/components/ui/MaterialIcon";

/**
 * First-time Google OAuth completion form collecting required Mobile Number and Address.
 */
export default function GoogleOnboardingForm({
  profile,
  onSubmit,
  onCancel,
  isLoading = false,
  errorMessage = "",
}) {
  const [formData, setFormData] = useState({
    name: profile?.name || "",
    mobileNumber: "",
    building: "",
    district: "",
    pinCode: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "pinCode" ? value.replace(/\D/g, "").slice(0, 6) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(formData);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-muted border border-border">
        {profile?.picture ? (
          <img
            src={profile.picture}
            alt={profile.name || "Google account"}
            className="w-10 h-10 rounded-full object-cover border border-accent/40 shrink-0"
          />
        ) : (
          <div className="w-10 h-10 rounded-full bg-primary/15 text-primary flex items-center justify-center shrink-0 font-bold text-sm">
            {(profile?.name || "G").charAt(0).toUpperCase()}
          </div>
        )}
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold text-secondary truncate">{profile?.name}</p>
          <p className="text-[11px] text-on-surface-muted truncate">{profile?.email}</p>
          <span className="inline-flex items-center gap-1 text-[10px] text-success font-semibold mt-0.5">
            <MaterialIcon name="verified" className="text-xs" />
            <span>Verified via Google</span>
          </span>
        </div>
      </div>

      <p className="text-xs text-on-surface-muted leading-relaxed">
        One quick step to finish creating your devotee profile—no email verification link needed.
      </p>

      {errorMessage && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-start gap-2">
          <MaterialIcon name="error" className="text-base shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="block text-xs font-label font-bold text-secondary mb-1">
            Full Name *
          </label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-surface text-on-surface text-xs rounded-xl border border-border focus:outline-none focus:border-primary"
          />
        </div>

        <div>
          <label className="block text-xs font-label font-bold text-secondary mb-1">
            Mobile Number (10 digits) *
          </label>
          <input
            type="tel"
            name="mobileNumber"
            required
            pattern="[0-9]{10}"
            value={formData.mobileNumber}
            onChange={handleChange}
            placeholder="9876543210"
            className="w-full px-3 py-2 bg-surface text-on-surface text-xs rounded-xl border border-border focus:outline-none focus:border-primary"
          />
        </div>

        <div>
          <label className="block text-xs font-label font-bold text-secondary mb-1">
            Building / Street *
          </label>
          <input
            type="text"
            name="building"
            required
            value={formData.building}
            onChange={handleChange}
            placeholder="e.g. 14 Sannadhi Street"
            className="w-full px-3 py-2 bg-surface text-on-surface text-xs rounded-xl border border-border focus:outline-none focus:border-primary"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-label font-bold text-secondary mb-1">
              District *
            </label>
            <input
              type="text"
              name="district"
              required
              value={formData.district}
              onChange={handleChange}
              placeholder="e.g. Madurai"
              className="w-full px-3 py-2 bg-surface text-on-surface text-xs rounded-xl border border-border focus:outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-xs font-label font-bold text-secondary mb-1">
              PIN Code (Postal Code) *
            </label>
            <input
              type="text"
              name="pinCode"
              required
              maxLength={6}
              inputMode="numeric"
              pattern="[0-9]{6}"
              value={formData.pinCode}
              onChange={handleChange}
              placeholder="625001"
              className="w-full px-3 py-2 bg-surface text-on-surface text-xs rounded-xl border border-border focus:outline-none focus:border-primary font-mono"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-primary hover:bg-[#C85A17] disabled:opacity-60 text-white py-3 px-4 rounded-full font-label text-xs font-bold shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer mt-2"
        >
          {isLoading ? (
            <>
              <MaterialIcon name="progress_activity" className="animate-spin text-base" />
              <span>Completing Sign-In...</span>
            </>
          ) : (
            <>
              <span>Complete Sign-In</span>
              <MaterialIcon name="arrow_forward" className="text-base" />
            </>
          )}
        </button>
      </form>

      <button
        type="button"
        disabled={isLoading}
        onClick={onCancel}
        className="w-full text-center text-xs text-on-surface-muted hover:text-secondary py-1 cursor-pointer"
      >
        Use a different account
      </button>
    </div>
  );
}
