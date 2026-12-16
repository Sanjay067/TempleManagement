import React, { useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { api } from '../services/api';

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') || '';
  const navigate = useNavigate();

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!token) {
      setError('Missing password reset token.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    setLoading(true);
    try {
      await api.resetPassword(token, newPassword);
      setSuccess(true);
      setTimeout(() => navigate('/login'), 2500);
    } catch (err) {
      setError(err.message || 'Invalid or expired password reset link.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col justify-center items-center p-4 font-body text-on-surface">
      <div className="max-w-md w-full bg-surface-card rounded-2xl p-8 border border-border shadow-xl space-y-5">
        <div className="text-center space-y-1">
          <div className="w-12 h-12 rounded-2xl bg-secondary text-accent border border-accent/40 mx-auto flex items-center justify-center mb-3">
            <span className="material-symbols-outlined text-2xl">key</span>
          </div>
          <h1 className="font-headline text-headline-sm text-secondary font-bold">
            Reset Trustee Password
          </h1>
          <p className="text-xs text-on-surface-muted">
            Sree Bathira Kaali Amman Kovil Trust
          </p>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-error/10 border border-error/30 text-error text-xs">
            {error}
          </div>
        )}

        {success ? (
          <div className="p-4 rounded-xl bg-success/10 border border-success/30 text-success text-xs text-center space-y-1">
            <span className="material-symbols-outlined text-3xl">check_circle</span>
            <p className="font-bold">Admin password updated successfully!</p>
            <p>Redirecting to sign in...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-on-surface mb-1">
                New Password (min 8 characters) *
              </label>
              <input
                type="password"
                required
                minLength={8}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-surface border border-border text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block font-semibold text-on-surface mb-1">
                Confirm New Password *
              </label>
              <input
                type="password"
                required
                minLength={8}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-surface border border-border text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-xl bg-primary hover:bg-[#c25a1b] text-white font-semibold transition cursor-pointer disabled:opacity-50"
            >
              {loading ? 'Updating Password...' : 'Set New Admin Password'}
            </button>
          </form>
        )}

        <div className="text-center pt-2 border-t border-border">
          <Link to="/login" className="text-xs text-primary hover:underline font-medium">
            Back to Admin Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
