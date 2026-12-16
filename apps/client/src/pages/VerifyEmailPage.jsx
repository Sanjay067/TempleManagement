import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router";
import MaterialIcon from "@/components/ui/MaterialIcon";
import { verifyEmailToken } from "@/services/authApi";

export default function VerifyEmailPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const email = searchParams.get("email") || "your registered email";

  const [verifying, setVerifying] = useState(Boolean(token));
  const [isVerified, setIsVerified] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!token) return;

    let mounted = true;
    async function verify() {
      try {
        const res = await verifyEmailToken(token);
        if (mounted && res?.success) {
          setIsVerified(true);
        }
      } catch (err) {
        if (mounted) {
          const msg =
            err.response?.data?.error?.message ||
            err.message ||
            "Verification token is invalid or has expired.";
          setErrorMessage(msg);
        }
      } finally {
        if (mounted) setVerifying(false);
      }
    }

    verify();
    return () => {
      mounted = false;
    };
  }, [token]);

  return (
    <div className="min-h-screen bg-surface flex flex-col justify-center px-4 py-8 max-w-md mx-auto">
      <div className="bg-surface-card rounded-2xl border border-border p-6 shadow-sm text-center space-y-4">
        {verifying ? (
          <div className="py-8 space-y-3">
            <MaterialIcon name="progress_activity" className="animate-spin text-4xl text-primary mx-auto" />
            <h1 className="font-headline text-lg font-bold text-secondary">
              Verifying Your Email...
            </h1>
            <p className="text-xs text-on-surface-muted">
              Please wait while we activate your temple member account.
            </p>
          </div>
        ) : isVerified ? (
          <div className="py-4 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
              <MaterialIcon name="check_circle" className="text-4xl" />
            </div>
            <div className="space-y-1">
              <h1 className="font-headline text-xl font-bold text-secondary">
                Email Verified!
              </h1>
              <p className="text-xs text-on-surface-muted">
                Your member account has been successfully verified. You can now sign in and offer Kanikai.
              </p>
            </div>
            <Link
              to="/login"
              className="w-full bg-primary hover:bg-[#C85A17] text-white py-3 px-4 rounded-full font-label text-xs font-bold block shadow-sm text-center"
            >
              Sign In to Your Account
            </Link>
          </div>
        ) : errorMessage ? (
          <div className="py-4 space-y-4">
            <div className="w-16 h-16 rounded-full bg-red-50 text-red-600 flex items-center justify-center mx-auto border border-red-200">
              <MaterialIcon name="error" className="text-4xl" />
            </div>
            <div className="space-y-1">
              <h1 className="font-headline text-xl font-bold text-secondary">
                Verification Failed
              </h1>
              <p className="text-xs text-red-600 font-medium">
                {errorMessage}
              </p>
            </div>
            <Link
              to="/login"
              className="w-full bg-secondary hover:bg-secondary/90 text-white py-3 px-4 rounded-full font-label text-xs font-bold block shadow-sm text-center"
            >
              Back to Sign In
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto border border-primary/20">
              <MaterialIcon name="mark_email_unread" className="text-3xl" />
            </div>

            <div className="space-y-1">
              <h1 className="font-headline text-xl font-bold text-secondary">
                Verify Your Email
              </h1>
              <p className="text-xs text-on-surface-muted leading-relaxed">
                As per temple security guidelines, email verification is mandatory before accessing authenticated features.
              </p>
            </div>

            <div className="bg-surface-muted rounded-xl p-3 text-xs text-on-surface-muted border border-border">
              <span>We've sent a secure activation link to:</span>
              <span className="font-bold text-secondary font-mono block mt-1">
                {email}
              </span>
            </div>

            <div className="pt-2">
              <Link
                to="/login"
                className="w-full bg-primary hover:bg-[#C85A17] text-white py-2.5 px-4 rounded-full font-label text-xs font-bold block shadow-sm transition-colors text-center"
              >
                Return to Sign In
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
