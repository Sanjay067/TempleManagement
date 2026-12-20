import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import MaterialIcon from "@/components/ui/MaterialIcon";
import GoogleSignInButton from "@/components/auth/GoogleSignInButton";
import GoogleOnboardingForm from "@/components/auth/GoogleOnboardingForm";
import { useAuthStore } from "@/store/authStore";
import { completeGoogleOnboarding, googleLogin, loginMember } from "@/services/authApi";
import { templeLogo } from "@/assets";

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const returnUrl = location.state?.returnUrl || "/";
  const { setAuth } = useAuthStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [pendingGoogle, setPendingGoogle] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage("");

    try {
      const res = await loginMember(email, password);
      if (res?.success && res?.data) {
        setAuth(res.data.member, res.data.token);
        navigate(returnUrl);
        return;
      }
      setErrorMessage(res?.message || "Login failed. Please check credentials.");
    } catch (err) {
      const msg =
        err.response?.data?.error?.message ||
        err.message ||
        "Login failed. Please check credentials.";
      setErrorMessage(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleCredential = async (idToken) => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const res = await googleLogin(idToken);
      const data = res?.data;
      if (data?.status === "AUTHENTICATED" && data?.token && data?.member) {
        setAuth(data.member, data.token);
        navigate(returnUrl);
        return;
      }
      if (data?.status === "NEEDS_PROFILE" && data?.profile) {
        setPendingGoogle({ idToken, profile: data.profile });
        return;
      }
      setErrorMessage("Unexpected response from Google Sign-In.");
    } catch (err) {
      setErrorMessage(
        err.response?.data?.error?.message || err.message || "Google Sign-In failed."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleCompleteGoogleProfile = async (profileFields) => {
    if (!pendingGoogle?.idToken) return;
    setIsLoading(true);
    setErrorMessage("");
    try {
      const res = await completeGoogleOnboarding({
        idToken: pendingGoogle.idToken,
        ...profileFields,
      });
      const data = res?.data;
      if (data?.token && data?.member) {
        setAuth(data.member, data.token);
        navigate(returnUrl);
        return;
      }
      setErrorMessage("Unable to complete Google registration.");
    } catch (err) {
      setErrorMessage(
        err.response?.data?.error?.message || err.message || "Unable to complete profile."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col justify-center px-4 py-8 max-w-md mx-auto">
      {/* Brand Header */}
      <div className="text-center space-y-2 mb-6">
        <div className="w-16 h-16 rounded-full bg-secondary/15 text-secondary flex items-center justify-center mx-auto border border-accent/40 overflow-hidden shadow-sm">
          {templeLogo ? (
            <img src={templeLogo} alt="Sree Bathira Kaali Amman Kovil" className="w-full h-full object-cover" />
          ) : (
            <MaterialIcon name="temple_hindu" className="text-3xl text-primary" />
          )}
        </div>
        <h1 className="font-headline text-2xl font-bold text-secondary">
          Sree Bathira Kaali Amman Kovil
        </h1>
        <p className="text-xs text-on-surface-muted">
          Temple Management Platform — Devotee Portal
        </p>
      </div>

      {/* Form Card */}
      <div className="bg-surface-card rounded-2xl border border-border p-6 shadow-sm space-y-4">
        <h2 className="font-headline text-lg font-bold text-secondary text-center">
          {pendingGoogle ? "Complete Your Profile" : "Devotee Sign In"}
        </h2>

        {pendingGoogle ? (
          <GoogleOnboardingForm
            profile={pendingGoogle.profile}
            onSubmit={handleCompleteGoogleProfile}
            onCancel={() => {
              setPendingGoogle(null);
              setErrorMessage("");
            }}
            isLoading={isLoading}
            errorMessage={errorMessage}
          />
        ) : (
          <>
            {errorMessage && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-start gap-2">
                <MaterialIcon name="error" className="text-base shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-label font-bold text-secondary mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. devotee@example.com"
                  className="w-full px-3.5 py-2.5 bg-surface text-on-surface text-xs rounded-xl border border-border focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-label font-bold text-secondary">
                    Password
                  </label>
                  <Link
                    to="/forgot-password"
                    className="text-[11px] text-primary hover:underline font-label"
                  >
                    Forgot?
                  </Link>
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 bg-surface text-on-surface text-xs rounded-xl border border-border focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-primary hover:bg-[#C85A17] disabled:opacity-60 text-white py-3 px-4 rounded-full font-label text-xs font-bold shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer mt-2"
              >
                {isLoading ? (
                  <>
                    <MaterialIcon name="progress_activity" className="animate-spin text-base" />
                    <span>Signing In...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In</span>
                    <MaterialIcon name="arrow_forward" className="text-base" />
                  </>
                )}
              </button>
            </form>

            <GoogleSignInButton
              onCredential={handleGoogleCredential}
              onError={setErrorMessage}
              disabled={isLoading}
            />

            <div className="text-center pt-2 border-t border-border/60">
              <p className="text-xs text-on-surface-muted">
                New devotee?{" "}
                <Link to="/register" className="text-primary font-bold hover:underline">
                  Create an Account
                </Link>
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
