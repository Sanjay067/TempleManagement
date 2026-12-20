import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import MaterialIcon from "@/components/ui/MaterialIcon";
import GoogleSignInButton from "@/components/auth/GoogleSignInButton";
import GoogleOnboardingForm from "@/components/auth/GoogleOnboardingForm";
import { completeGoogleOnboarding, googleLogin, registerMember } from "@/services/authApi";
import { useAuthStore } from "@/store/authStore";
import { templeLogo } from "@/assets";

export default function RegisterPage() {
  const navigate = useNavigate();
  const { setAuth } = useAuthStore();
  const [formData, setFormData] = useState({
    name: "",
    mobileNumber: "",
    email: "",
    building: "",
    district: "",
    pinCode: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [pendingGoogle, setPendingGoogle] = useState(null);

  const handleGoogleCredential = async (idToken) => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const res = await googleLogin(idToken);
      const data = res?.data;
      if (data?.status === "AUTHENTICATED" && data?.token && data?.member) {
        setAuth(data.member, data.token);
        navigate("/");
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
        navigate("/");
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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "pinCode" ? value.replace(/\D/g, "").slice(0, 6) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage("");

    try {
      const res = await registerMember(formData);
      if (res?.success) {
        navigate("/verify-email?email=" + encodeURIComponent(formData.email));
        return;
      }
      setErrorMessage(res?.message || "Registration failed. Please check your details.");
    } catch (err) {
      const msg =
        err.response?.data?.error?.message ||
        err.message ||
        "Registration failed. Please check your details.";
      setErrorMessage(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col justify-center px-4 py-8 max-w-md mx-auto">
      {/* Brand Header */}
      <div className="text-center space-y-1 mb-5">
        <div className="w-14 h-14 rounded-full bg-secondary/15 text-secondary flex items-center justify-center mx-auto border border-accent/40 overflow-hidden shadow-sm">
          {templeLogo ? (
            <img src={templeLogo} alt="Sree Bathira Kaali Amman Kovil" className="w-full h-full object-cover" />
          ) : (
            <MaterialIcon name="temple_hindu" className="text-2xl text-primary" />
          )}
        </div>
        <h1 className="font-headline text-xl font-bold text-secondary">
          Member Registration
        </h1>
        <p className="text-xs text-on-surface-muted">
          Sree Bathira Kaali Amman Kovil Platform
        </p>
      </div>

      <div className="bg-surface-card rounded-2xl border border-border p-6 shadow-sm space-y-4">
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
            <GoogleSignInButton
              onCredential={handleGoogleCredential}
              onError={setErrorMessage}
              disabled={isLoading}
              dividerPosition="bottom"
            />

            {errorMessage && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-start gap-2">
                <MaterialIcon name="error" className="text-base shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5">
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
              placeholder="e.g. Ramesh Kumar"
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
              Email Address *
            </label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="devotee@example.com"
              className="w-full px-3 py-2 bg-surface text-on-surface text-xs rounded-xl border border-border focus:outline-none focus:border-primary"
            />
            <p className="text-[10px] text-on-surface-muted mt-0.5">
              Email is permanent and used for official receipt dispatches.
            </p>
          </div>

          <div className="space-y-3">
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
          </div>

          <div>
            <label className="block text-xs font-label font-bold text-secondary mb-1">
              Password (min. 8 characters) *
            </label>
            <input
              type="password"
              name="password"
              required
              minLength={8}
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full px-3 py-2 bg-surface text-on-surface text-xs rounded-xl border border-border focus:outline-none focus:border-primary"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary hover:bg-[#C85A17] disabled:opacity-60 text-white py-3 px-4 rounded-full font-label text-xs font-bold shadow-sm transition-all flex items-center justify-center gap-1 cursor-pointer mt-4"
          >
            {isLoading ? (
              <>
                <MaterialIcon name="progress_activity" className="animate-spin text-base" />
                <span>Registering...</span>
              </>
            ) : (
              <>
                <span>Register &amp; Continue</span>
                <MaterialIcon name="arrow_forward" className="text-base" />
              </>
            )}
          </button>
        </form>

        <div className="text-center pt-2 border-t border-border/60">
          <p className="text-xs text-on-surface-muted">
            Already registered?{" "}
            <Link to="/login" className="text-primary font-bold hover:underline">
              Sign In
            </Link>
          </p>
        </div>
          </>
        )}
      </div>
    </div>
  );
}
