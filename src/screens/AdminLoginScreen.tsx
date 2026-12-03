import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Globe,
  KeyRound,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AdminLoginScreen: React.FC = () => {
  const {
    branding,
    loginAsAdmin,
    navigate,
    showToast,
    adminLanguage,
    setAdminLanguage,
    adminT,
    adminIsRtl,
  } = useApp();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const BackArrow = adminIsRtl ? ArrowRight : ArrowLeft;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!email.trim() || !password) {
      setErrorMessage(adminT.errMissingFields);
      return;
    }

    setLoading(true);
    try {
      const result = await loginAsAdmin(email, password);
      if (result.success) {
        showToast(adminT.loginSuccess, 'success');
        navigate('admin-dashboard');
      } else {
        setErrorMessage(result.error || adminT.errUnauthorized);
      }
    } catch (err: unknown) {
      setErrorMessage(err instanceof Error ? err.message : adminT.errInvalidCreds);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      dir={adminIsRtl ? 'rtl' : 'ltr'}
      lang={adminLanguage}
      className="min-h-screen w-full bg-warm-ivory text-primary-text flex flex-col items-center justify-between px-4 py-8 selection:bg-soft-green selection:text-deep-emerald"
    >
      {/* Top Admin Language Switcher */}
      <div className="w-full max-w-md flex items-center justify-end">
        <div
          role="group"
          aria-label={adminT.languageLabel}
          className="inline-flex items-center gap-1 p-1 rounded-control bg-white-surface border border-border-subtle shadow-card"
        >
          <Globe className="w-3.5 h-3.5 text-deep-emerald ms-1.5 me-0.5 shrink-0" />
          <button
            type="button"
            onClick={() => setAdminLanguage('en')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
              adminLanguage === 'en'
                ? 'bg-deep-emerald text-white'
                : 'text-secondary-text hover:text-primary-text'
            }`}
          >
            {adminT.langEn}
          </button>
          <button
            type="button"
            onClick={() => setAdminLanguage('ur')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors font-urdu leading-normal ${
              adminLanguage === 'ur'
                ? 'bg-deep-emerald text-white'
                : 'text-secondary-text hover:text-primary-text'
            }`}
          >
            {adminT.langUr}
          </button>
        </div>
      </div>

      <div className="w-full max-w-md flex flex-col gap-6 my-auto py-4">
        {/* Brand Header */}
        <header className="flex flex-col items-center text-center gap-3">
          <div className="w-16 h-16 rounded-xl bg-white-surface p-1.5 border border-antique-gold shadow-sm flex items-center justify-center">
            <img
              src={branding.logoUrl}
              alt={branding.foundationName}
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-soft-green text-deep-emerald text-xs font-semibold mb-1">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>{adminT.loginBadge}</span>
            </span>
            <h1
              className={`text-2xl font-bold text-primary-text ${
                adminIsRtl ? 'font-urdu-heading leading-relaxed' : ''
              }`}
            >
              {adminT.loginTitle}
            </h1>
            <p className="text-xs sm:text-sm text-secondary-text mt-1 max-w-sm leading-relaxed">
              {adminT.loginSubtitle}
            </p>
          </div>
        </header>

        {/* Error Alert if any */}
        {errorMessage && (
          <div className="p-3.5 rounded-control bg-error-red/10 border border-error-red/30 text-error-red text-xs sm:text-sm flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span className="leading-relaxed">{errorMessage}</span>
          </div>
        )}

        {/* Admin Sign In Card */}
        <section className="bg-white-surface border border-border-subtle rounded-card p-6 shadow-featured flex flex-col gap-5">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-bold text-primary-text">{adminT.emailLabel}</span>
              <div className="relative flex items-center">
                <input
                  type="email"
                  dir="ltr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@faizaneraza.org"
                  required
                  className="w-full rounded-control border border-border-subtle bg-warm-ivory ps-4 pe-10 py-3 text-sm text-primary-text placeholder:text-muted-text focus:border-deep-emerald focus:ring-1 focus:ring-deep-emerald focus:outline-none"
                />
                <Mail className="w-4 h-4 text-muted-text absolute end-3 pointer-events-none" />
              </div>
            </label>

            <label className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-primary-text">{adminT.passwordLabel}</span>
                <button
                  type="button"
                  onClick={() => showToast(adminT.resetToast)}
                  className="text-xs font-semibold text-deep-emerald hover:underline"
                >
                  {adminT.resetPassword}
                </button>
              </div>
              <div className="relative flex items-center">
                <input
                  type={showPassword ? 'text' : 'password'}
                  dir="ltr"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={adminT.passwordPlaceholder}
                  required
                  className="w-full rounded-control border border-border-subtle bg-warm-ivory ps-4 pe-11 py-3 text-sm text-primary-text placeholder:text-muted-text focus:border-deep-emerald focus:ring-1 focus:ring-deep-emerald focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                  className="absolute end-3 text-muted-text hover:text-primary-text"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </label>

            <label className="flex items-center gap-2.5 cursor-pointer py-1">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded text-deep-emerald focus:ring-deep-emerald w-4 h-4 shrink-0"
              />
              <span className="text-xs text-secondary-text leading-normal">
                {adminT.keepSignedIn}
              </span>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-control bg-deep-emerald text-white text-sm font-semibold hover:bg-deep-emerald/90 transition-colors shadow-sm disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {loading ? (
                <span>{adminT.verifying}</span>
              ) : (
                <>
                  <KeyRound className="w-4 h-4 shrink-0" />
                  <span>{adminT.signInButton}</span>
                </>
              )}
            </button>
          </form>

          <div className="pt-2 border-t border-border-subtle text-center text-xs text-muted-text leading-relaxed">
            {adminT.restrictedNote}
          </div>
        </section>

        {/* Footer Link back to public portal */}
        <footer className="text-center">
          <button
            type="button"
            onClick={() => {
              window.history.pushState({}, '', '/');
              navigate('home');
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-deep-emerald hover:underline"
          >
            <BackArrow className="w-4 h-4 shrink-0" />
            <span>{adminT.returnPublic}</span>
          </button>
        </footer>
      </div>

      <div className="h-4" />
    </div>
  );
};
