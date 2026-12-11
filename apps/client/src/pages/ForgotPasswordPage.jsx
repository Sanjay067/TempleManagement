import React, { useState } from "react";
import { Link } from "react-router";
import MaterialIcon from "@/components/ui/MaterialIcon";
import { requestPasswordReset } from "@/services/authApi";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage("");

    try {
      await requestPasswordReset(email);
      setSent(true);
    } catch (err) {
      const msg =
        err.response?.data?.error?.message ||
        err.message ||
        "Failed to request password reset.";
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
            <MaterialIcon name="lock_reset" className="text-2xl" />
          </div>
          <h1 className="font-headline text-lg font-bold text-secondary">
            Password Recovery
          </h1>
          <p className="text-xs text-on-surface-muted">
            Enter your registered email address to receive password reset instructions.
          </p>
        </div>

        {errorMessage && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-start gap-2">
            <MaterialIcon name="error" className="text-base shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        )}

        {sent ? (
          <div className="space-y-4 text-center">
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-800">
              If an account exists for <strong>{email}</strong>, a reset link has been dispatched to your inbox.
            </div>
            <Link
              to="/login"
              className="w-full bg-primary hover:bg-[#C85A17] text-white py-2.5 px-4 rounded-full font-label text-xs font-bold block text-center"
            >
              Return to Sign In
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-label font-bold text-secondary mb-1">
                Registered Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="devotee@example.com"
                className="w-full px-3 py-2 bg-surface text-on-surface text-xs rounded-xl border border-border focus:outline-none focus:border-primary"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary hover:bg-[#C85A17] disabled:opacity-60 text-white py-2.5 px-4 rounded-full font-label text-xs font-bold block transition-colors cursor-pointer text-center"
            >
              {isLoading ? "Sending Link..." : "Send Reset Link"}
            </button>

            <div className="text-center pt-2 border-t border-border/60">
              <Link to="/login" className="text-xs text-primary hover:underline">
                Remember your password? Sign In
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
