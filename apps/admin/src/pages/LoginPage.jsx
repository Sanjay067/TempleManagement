import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { ForgotPasswordModal } from '../features/auth/components';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const [forgotModalOpen, setForgotModalOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSubmitted, setForgotSubmitted] = useState(false);
  const [forgotMessage, setForgotMessage] = useState('');
  const [forgotError, setForgotError] = useState('');
  const [forgotLoading, setForgotLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    if (!forgotEmail.trim()) return;
    setForgotError('');
    setForgotLoading(true);
    try {
      const res = await api.forgotPassword(forgotEmail.trim());
      setForgotMessage(
        res?.data?.message ||
          `If ${forgotEmail.trim()} matches our trustee account, recovery instructions have been dispatched.`
      );
      setForgotSubmitted(true);
    } catch (err) {
      setForgotError(err.message || 'Unable to process recovery request.');
      setForgotSubmitted(false);
    } finally {
      setForgotLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col justify-center items-center p-4 relative overflow-hidden font-body text-on-surface">
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-md w-full relative z-10">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-secondary text-accent border border-accent/40 mx-auto flex items-center justify-center shadow-md mb-4">
            <span className="material-symbols-outlined text-4xl">temple_hindu</span>
          </div>
          <h1 className="text-headline-lg font-headline text-secondary tracking-tight">
            Kovil Admin
          </h1>
          <p className="text-body-sm text-on-surface-muted mt-1 font-title">
            Trust Management Portal · Sree Bathira Kaali Amman Kovil
          </p>
        </div>

        <div className="bg-surface-card rounded-2xl p-8 border border-border shadow-xl">
          <div className="flex items-center justify-between pb-4 mb-5 border-b border-border">
            <span className="text-label-sm font-bold uppercase tracking-wider text-primary flex items-center gap-1.5 font-title" />
          </div>

          {error && (
            <div className="mb-5 p-3.5 rounded-xl bg-error/10 border border-error/30 text-error text-body-sm flex items-start gap-2.5">
              <span className="material-symbols-outlined text-lg shrink-0 mt-0.5">error</span>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-body-sm">
            <div>
              <label className="block text-on-surface font-semibold mb-1.5 font-label">
                Trustee Email Address
              </label>
              <div className="relative">
                <span className="material-symbols-outlined text-on-surface-muted absolute left-3.5 top-1/2 -translate-y-1/2 text-lg">
                  mail
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@bathirakaali.org"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-surface border border-border text-on-surface placeholder-on-surface-muted/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-body-sm transition-colors"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-on-surface font-semibold font-label">Password</label>
                <button
                  type="button"
                  onClick={() => {
                    setForgotEmail(email);
                    setForgotSubmitted(false);
                    setForgotMessage('');
                    setForgotError('');
                    setForgotModalOpen(true);
                  }}
                  className="text-label-sm text-primary hover:text-secondary hover:underline transition-colors font-medium"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <span className="material-symbols-outlined text-on-surface-muted absolute left-3.5 top-1/2 -translate-y-1/2 text-lg">
                  lock
                </span>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-surface border border-border text-on-surface placeholder-on-surface-muted/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-body-sm transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-3 rounded-xl bg-primary hover:bg-[#c25a1b] text-white font-label font-semibold text-label-md shadow-md shadow-primary/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <span>{loading ? 'Authenticating...' : 'Sign In to Kovil Operations'}</span>
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </button>
          </form>
        </div>

        <p className="text-center text-on-surface-muted text-xs mt-6 font-title">
          Sree Bathira Kaali Amman Kovil Trust
        </p>
      </div>

      <ForgotPasswordModal
        isOpen={forgotModalOpen}
        onClose={() => setForgotModalOpen(false)}
        email={forgotEmail}
        onEmailChange={setForgotEmail}
        onSubmit={handleForgotSubmit}
        submitted={forgotSubmitted}
        message={forgotMessage}
        error={forgotError}
        isSubmitting={forgotLoading}
      />
    </div>
  );
}
