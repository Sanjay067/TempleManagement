import React, { useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router";
import MaterialIcon from "@/components/ui/MaterialIcon";
import { submitPasswordReset } from "@/services/authApi";

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") || "";
  const navigate = useNavigate();

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (newPassword !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    if (newPassword.length < 8) {
      setErrorMessage("Password must be at least 8 characters long.");
      return;
    }

    setIsLoading(true);

    try {
      await submitPasswordReset(token, newPassword);
      setSuccess(true);
      setTimeout(() => navigate("/login"), 2500);
    } catch (err) {
      const msg =
        err.response?.data?.error?.message ||
        err.message ||
        "Failed to reset password. Link may be invalid or expired.";
      setErrorMessage(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col justify-center px-4 py-8 max-w-md mx-auto">
      <div className="bg-surface-card rounded-2xl border border-border p-6 shadow-sm space-y-4">
        <div className="text-center space-y-1">
          <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto">
            <MaterialIcon name="key" className="text-2xl" />
          </div>
          <h1 className="font-headline text-lg font-bold text-secondary">
            Set New Password
          </h1>
          <p className="text-xs text-on-surface-muted">
            Enter and confirm your new secure account password.
          </p>
        </div>

        {errorMessage && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-start gap-2">
            <MaterialIcon name="error" className="text-base shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        )}

        {success ? (
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-center space-y-2">
            <MaterialIcon name="check_circle" className="text-3xl text-emerald-600 mx-auto" />
            <p className="text-xs font-bold text-emerald-800">
              Password reset successfully!
            </p>
            <p className="text-[11px] text-emerald-700">
              Redirecting you to the sign in page...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-label font-bold text-secondary mb-1">
                New Password (min 8 chars)
              </label>
              <input
                type="password"
                required
                minLength={8}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3 py-2 bg-surface text-on-surface text-xs rounded-xl border border-border focus:outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-label font-bold text-secondary mb-1">
                Confirm New Password
              </label>
              <input
                type="password"
                required
                minLength={8}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3 py-2 bg-surface text-on-surface text-xs rounded-xl border border-border focus:outline-none focus:border-primary"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary hover:bg-[#C85A17] disabled:opacity-60 text-white py-2.5 px-4 rounded-full font-label text-xs font-bold block transition-colors cursor-pointer text-center"
            >
              {isLoading ? "Updating Password..." : "Update Password"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
