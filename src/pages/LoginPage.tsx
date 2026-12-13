import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, Eye, EyeOff, LogIn } from 'lucide-react';
import { useLifeDrop } from '../context/LifeDropContext';
import { isValidEmail } from '../utils/bloodCompatibility';
import { LifeDropLogo } from '../components/LifeDropLogo';

export function LoginPage() {
  const { loginUser, rememberedEmail, currentUser } = useLifeDrop();
  const navigate = useNavigate();

  const [email, setEmail] = useState(rememberedEmail || '');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(Boolean(rememberedEmail));
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});

  // Forgot password demo UI state
  const [forgotMode, setForgotMode] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetError, setResetError] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { email?: string; password?: string } = {};
    if (!isValidEmail(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!password) {
      nextErrors.password = 'Please enter your password.';
    }
    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    const result = loginUser(email, password, rememberMe);
    if (!result.success) {
      setError(result.error || 'Login failed.');
      return;
    }

    navigate('/find-donors');
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(resetEmail)) {
      setResetError('Please enter a valid email address.');
      return;
    }
    setResetError('');
    setResetSent(true);
  };

  return (
    <div className="bg-[#F6F8FB] min-h-[calc(100vh-4rem)] py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-7 sm:p-9 space-y-6">
        <div className="space-y-2">
          <LifeDropLogo size="sm" />
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#102A43] tracking-tight pt-2">
            {forgotMode ? 'Reset Password' : 'Member Login'}
          </h1>
          <p className="text-sm text-slate-600">
            {forgotMode
              ? 'Demo password recovery interface (frontend simulation only).'
              : 'Sign in with your locally registered LIFE DROP demo account.'}
          </p>
        </div>

        {currentUser && !forgotMode && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 text-sm text-[#102A43]">
            Signed in as <strong>{currentUser.fullName}</strong> ({currentUser.email}).
          </div>
        )}

        {forgotMode ? (
          <div className="space-y-4">
            {resetSent ? (
              <div
                role="status"
                className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 space-y-2"
              >
                <div className="flex items-center gap-2 text-emerald-800 font-semibold text-sm">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Demo Reset Link Generated</span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  In a live system, recovery instructions would be sent to{' '}
                  <strong>{resetEmail}</strong>. For this frontend demo, you can sign in with{' '}
                  <span className="font-mono">elena.vance@lifedrop.org</span> /{' '}
                  <span className="font-mono">donor123</span> or create a new account.
                </p>
              </div>
            ) : (
              <form onSubmit={handleForgotSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="reset-email"
                    className="block text-sm font-semibold text-[#102A43] mb-1.5"
                  >
                    Account Email
                  </label>
                  <input
                    id="reset-email"
                    type="email"
                    value={resetEmail}
                    onChange={(e) => {
                      setResetEmail(e.target.value);
                      setResetError('');
                    }}
                    placeholder="name@example.com"
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm text-[#102A43] focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
                  />
                  {resetError && (
                    <p className="mt-1 text-xs font-medium text-[#E53945]">
                      {resetError}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  className="w-full h-11 text-sm font-semibold text-white bg-[#1565C0] hover:bg-[#0F4FA0] rounded-lg transition-colors cursor-pointer"
                >
                  Send Demo Reset Instructions
                </button>
              </form>
            )}

            <button
              type="button"
              onClick={() => {
                setForgotMode(false);
                setResetSent(false);
                setResetError('');
              }}
              className="w-full text-center text-sm font-semibold text-[#1565C0] hover:text-[#0F4FA0] cursor-pointer"
            >
              Back to Login
            </button>
          </div>
        ) : (
          <>
            {error && (
              <div
                role="alert"
                className="bg-[#FDECEE] border border-[#E53945]/30 text-[#B71C28] text-sm rounded-lg px-4 py-3"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="login-email"
                  className="block text-sm font-semibold text-[#102A43] mb-1.5"
                >
                  Email
                </label>
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError('');
                    setFieldErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="elena.vance@lifedrop.org"
                  aria-invalid={Boolean(fieldErrors.email)}
                  className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm text-[#102A43] focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
                />
                {fieldErrors.email && (
                  <p className="mt-1 text-xs font-medium text-[#E53945]">
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="block text-sm font-semibold text-[#102A43] mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError('');
                      setFieldErrors((prev) => ({ ...prev, password: undefined }));
                    }}
                    placeholder="Enter your password"
                    aria-invalid={Boolean(fieldErrors.password)}
                    className="w-full h-11 pl-3.5 pr-11 rounded-lg border border-slate-300 text-sm text-[#102A43] focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 inline-flex items-center justify-center rounded text-slate-500 hover:text-[#102A43] cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {fieldErrors.password && (
                  <p className="mt-1 text-xs font-medium text-[#E53945]">
                    {fieldErrors.password}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between gap-2 pt-0.5">
                <label
                  htmlFor="login-remember"
                  className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer"
                >
                  <input
                    id="login-remember"
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 accent-[#1565C0]"
                  />
                  <span>Remember Me</span>
                </label>

                <button
                  type="button"
                  onClick={() => {
                    setForgotMode(true);
                    setResetEmail(email);
                  }}
                  className="text-sm font-semibold text-[#1565C0] hover:text-[#0F4FA0] cursor-pointer"
                >
                  Forgot Password?
                </button>
              </div>

              <button
                type="submit"
                className="w-full h-11 inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-[#1565C0] hover:bg-[#0F4FA0] rounded-lg transition-colors cursor-pointer"
              >
                <LogIn className="h-4 w-4" aria-hidden="true" />
                <span>Login</span>
              </button>
            </form>

            <div className="bg-[#F6F8FB] border border-slate-200 rounded-lg p-3.5 text-xs text-slate-600 space-y-1">
              <p className="font-semibold text-[#102A43]">Demo Member Credentials</p>
              <p>
                Email: <span className="font-mono text-[#102A43]">elena.vance@lifedrop.org</span>
              </p>
              <p>
                Password: <span className="font-mono text-[#102A43]">donor123</span>
              </p>
            </div>

            <p className="text-center text-sm text-slate-600 pt-2 border-t border-slate-100">
              New to LIFE DROP?{' '}
              <Link
                to="/signup"
                className="font-semibold text-[#E53945] hover:text-[#C82834]"
              >
                Create New Account
              </Link>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
