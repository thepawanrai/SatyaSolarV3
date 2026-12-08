import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  KeyRound,
  Lock,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import { useAdminAuth } from '../../contexts/AdminAuthContext';
import { useSiteSettings } from '../../contexts/SiteSettingsContext';
import { SeoMeta } from '../../components/seo/SeoMeta';
import { PrimaryButton } from '../../components/ui/Button';

interface AuthStatus {
  dbConnected: boolean;
  envAdminConfigured: boolean;
  setupRequired: boolean;
}

export function AdminLoginPage() {
  const { setSession } = useAdminAuth();
  const { settings } = useSiteSettings();
  const [status, setStatus] = useState<AuthStatus | null>(null);
  const [mode, setMode] = useState<'login' | 'setup' | 'forgot' | 'reset'>('login');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    fetch('/api/v1/admin/auth/status')
      .then((r) => r.json())
      .then((data) => {
        setStatus({
          dbConnected: Boolean(data.dbConnected),
          envAdminConfigured: Boolean(data.envAdminConfigured),
          setupRequired: Boolean(data.setupRequired),
        });
        if (data.setupRequired) {
          setMode('setup');
        }
      })
      .catch(() => {
        setStatus({ dbConnected: false, envAdminConfigured: false, setupRequired: false });
      });
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setNotice('');
    try {
      const res = await fetch('/api/v1/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok || !data.token || !data.user) {
        setError(data.message || 'Sign in failed. Verify your credentials.');
        return;
      }
      setSession(data.token, data.user);
    } catch {
      setError('Unable to reach the authentication server.');
    } finally {
      setLoading(false);
    }
  };

  const handleSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setNotice('');
    try {
      const res = await fetch('/api/v1/admin/auth/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok || !data.token || !data.user) {
        setError(data.message || 'Initial admin setup failed.');
        return;
      }
      setSession(data.token, data.user);
    } catch {
      setError('Unable to complete initial setup.');
    } finally {
      setLoading(false);
    }
  };

  const handleForgot = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setNotice('');
    try {
      const res = await fetch('/api/v1/admin/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || 'Failed to process reset request.');
        return;
      }
      setNotice(data.message);
    } catch {
      setError('Unable to process request.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setNotice('');
    try {
      const res = await fetch('/api/v1/admin/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: resetToken, newPassword: password }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.message || 'Reset failed.');
        return;
      }
      setNotice(data.message);
      setPassword('');
      setResetToken('');
      setMode('login');
    } catch {
      setError('Unable to reset password.');
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#111827] px-3.5 py-2.5 text-sm text-[#164059] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FBD40B]';

  return (
    <div className="min-h-screen bg-white dark:bg-[#111827] flex flex-col justify-center px-4 py-12">
      <SeoMeta
        title="Admin Portal Sign In"
        description="Authorized management portal for Satya Solar Solution CRM, website content, service requests, and calculator configuration."
        noIndex
      />

      <div className="max-w-md w-full mx-auto space-y-6">
        <div className="text-center space-y-2">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#217B3F] dark:text-[#63A838] hover:underline mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to {settings.brandName} Website</span>
          </Link>
          <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-[#1F2937] border border-[#FBD40B]/60 flex items-center justify-center mx-auto">
            <Sun className="w-6 h-6 text-[#FBD40B]" aria-hidden="true" />
          </div>
          <h1 className="text-2xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
            {settings.brandName} Admin Portal
          </h1>
          <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">
            Secure Role-Based CRM, CMS & Operations Console
          </p>
        </div>

        {status && !status.dbConnected ? (
          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700/60 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div className="text-xs text-amber-900 dark:text-amber-100 space-y-1">
              <p className="font-bold">MongoDB Not Connected</p>
              <p>
                Set <code className="font-mono-tabular">MONGODB_URI</code> in your environment to enable persistent CRM records and database-backed admin accounts.
                {status.envAdminConfigured
                  ? ' Environment admin sign-in is active for inspection.'
                  : ' Configure ADMIN_EMAIL and ADMIN_PASSWORD_HASH or connect MongoDB to run first-time setup.'}
              </p>
            </div>
          </div>
        ) : null}

        <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 shadow-lg space-y-5">
          {status?.setupRequired && mode === 'setup' ? (
            <form onSubmit={handleSetup} className="space-y-4">
              <div className="flex items-center gap-2 text-[#217B3F] dark:text-[#63A838]">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                <h2 className="text-base font-bold">First-Run Super Admin Setup</h2>
              </div>
              <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">
                No admin users exist yet. Create the initial Super Admin account to manage {settings.brandName}.
              </p>

              {error ? (
                <p className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 text-xs text-red-700 dark:text-red-200">
                  {error}
                </p>
              ) : null}

              <div>
                <label className="block text-xs font-semibold mb-1.5 text-[#164059] dark:text-[#CBD5E1]">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Anand Yadav"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5 text-[#164059] dark:text-[#CBD5E1]">
                  Admin Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@company.com"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5 text-[#164059] dark:text-[#CBD5E1]">
                  Strong Password (min 8 characters)
                </label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={inputClass}
                />
              </div>

              <PrimaryButton type="submit" disabled={loading} className="w-full">
                {loading ? 'Creating Super Admin...' : 'Initialize Admin Account'}
              </PrimaryButton>
            </form>
          ) : mode === 'forgot' ? (
            <form onSubmit={handleForgot} className="space-y-4">
              <div className="flex items-center gap-2 text-[#164059] dark:text-[#F9FAFB]">
                <KeyRound className="w-5 h-5 text-[#FBD40B]" aria-hidden="true" />
                <h2 className="text-base font-bold">Request Password Reset</h2>
              </div>
              {error ? (
                <p className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 text-xs text-red-700 dark:text-red-200">
                  {error}
                </p>
              ) : null}
              {notice ? (
                <p className="p-3 rounded-lg bg-[#EAF5EE] dark:bg-[#1F2937] text-xs text-[#175E2E] dark:text-[#63A838] flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{notice}</span>
                </p>
              ) : null}
              <div>
                <label className="block text-xs font-semibold mb-1.5 text-[#164059] dark:text-[#CBD5E1]">
                  Registered Admin Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                />
              </div>
              <PrimaryButton type="submit" disabled={loading} className="w-full">
                {loading ? 'Sending...' : 'Request Reset Token'}
              </PrimaryButton>
              <div className="flex justify-between text-xs pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setError('');
                    setNotice('');
                    setMode('login');
                  }}
                  className="text-[#217B3F] dark:text-[#63A838] font-semibold hover:underline cursor-pointer"
                >
                  Back to Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setError('');
                    setNotice('');
                    setMode('reset');
                  }}
                  className="text-[#64748B] dark:text-[#CBD5E1] hover:underline cursor-pointer"
                >
                  Have a Reset Token?
                </button>
              </div>
            </form>
          ) : mode === 'reset' ? (
            <form onSubmit={handleReset} className="space-y-4">
              <h2 className="text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                Complete Password Reset
              </h2>
              {error ? (
                <p className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 text-xs text-red-700 dark:text-red-200">
                  {error}
                </p>
              ) : null}
              <div>
                <label className="block text-xs font-semibold mb-1.5 text-[#164059] dark:text-[#CBD5E1]">
                  Reset Token
                </label>
                <input
                  type="text"
                  required
                  value={resetToken}
                  onChange={(e) => setResetToken(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5 text-[#164059] dark:text-[#CBD5E1]">
                  New Password (min 8 characters)
                </label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={inputClass}
                />
              </div>
              <PrimaryButton type="submit" disabled={loading} className="w-full">
                {loading ? 'Updating...' : 'Update Password'}
              </PrimaryButton>
              <button
                type="button"
                onClick={() => setMode('login')}
                className="text-xs font-semibold text-[#217B3F] dark:text-[#63A838] hover:underline cursor-pointer"
              >
                Back to Sign In
              </button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="flex items-center gap-2 text-[#164059] dark:text-[#F9FAFB]">
                <Lock className="w-4 h-4 text-[#217B3F] dark:text-[#63A838]" aria-hidden="true" />
                <h2 className="text-base font-bold">Sign In to Admin Dashboard</h2>
              </div>

              {error ? (
                <p className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 text-xs text-red-700 dark:text-red-200">
                  {error}
                </p>
              ) : null}
              {notice ? (
                <p className="p-3 rounded-lg bg-[#EAF5EE] dark:bg-[#1F2937] text-xs text-[#175E2E] dark:text-[#63A838]">
                  {notice}
                </p>
              ) : null}

              <div>
                <label
                  htmlFor="admin-login-email"
                  className="block text-xs font-semibold mb-1.5 text-[#164059] dark:text-[#CBD5E1]"
                >
                  Admin Email
                </label>
                <input
                  id="admin-login-email"
                  type="email"
                  required
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="admin-login-password"
                  className="block text-xs font-semibold mb-1.5 text-[#164059] dark:text-[#CBD5E1]"
                >
                  Password
                </label>
                <input
                  id="admin-login-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={inputClass}
                />
              </div>

              <PrimaryButton type="submit" disabled={loading} className="w-full">
                {loading ? 'Verifying...' : 'Sign In'}
              </PrimaryButton>

              <div className="flex items-center justify-between pt-1 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setError('');
                    setNotice('');
                    setMode('forgot');
                  }}
                  className="text-[#64748B] dark:text-[#CBD5E1] hover:text-[#217B3F] dark:hover:text-[#63A838] cursor-pointer"
                >
                  Forgot Password?
                </button>
                {status?.setupRequired ? (
                  <button
                    type="button"
                    onClick={() => setMode('setup')}
                    className="font-semibold text-[#217B3F] dark:text-[#63A838] hover:underline cursor-pointer"
                  >
                    Run First-Time Setup
                  </button>
                ) : null}
              </div>
            </form>
          )}
        </div>

        <p className="text-[11px] text-center text-[#64748B] dark:text-slate-400">
          Sessions are kept in memory only and cleared automatically on page reload or sign out for enhanced security.
        </p>
      </div>
    </div>
  );
}
