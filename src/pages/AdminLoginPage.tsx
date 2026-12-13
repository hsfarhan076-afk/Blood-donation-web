import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { useLifeDrop } from '../context/LifeDropContext';
import { LifeDropLogo } from '../components/LifeDropLogo';

export function AdminLoginPage() {
  const { isAdmin, loginAdmin } = useLifeDrop();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAdmin) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [isAdmin, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password) {
      setError('Please enter both the admin username and password.');
      return;
    }

    const result = loginAdmin(username, password);
    if (!result.success) {
      setError(result.error || 'Invalid credentials.');
      return;
    }

    navigate('/admin/dashboard');
  };

  return (
    <div className="bg-[#F6F8FB] min-h-[calc(100vh-4rem)] py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-7 sm:p-9 space-y-6">
        <div className="space-y-2">
          <LifeDropLogo size="sm" />
          <div className="pt-2 flex items-center gap-2 text-[#1565C0]">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Administrator Portal
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#102A43] tracking-tight">
            Admin Access
          </h1>
          <p className="text-sm text-slate-600">
            Sign in to manage local demo donors, registered users, and emergency blood requests.
          </p>
        </div>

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
              htmlFor="admin-username"
              className="block text-sm font-semibold text-[#102A43] mb-1.5"
            >
              Username
            </label>
            <input
              id="admin-username"
              type="text"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setError('');
              }}
              placeholder="admin"
              className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm text-[#102A43] focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-sm font-semibold text-[#102A43] mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError('');
                }}
                placeholder="Enter admin password"
                className="w-full h-11 pl-3.5 pr-11 rounded-lg border border-slate-300 text-sm text-[#102A43] focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide admin password' : 'Show admin password'}
                className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 inline-flex items-center justify-center rounded text-slate-500 hover:text-[#102A43] cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full h-11 text-sm font-semibold text-white bg-[#102A43] hover:bg-[#1A3B5C] rounded-lg transition-colors cursor-pointer"
          >
            Sign In to Admin Dashboard
          </button>
        </form>

        <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-lg p-4 text-xs text-[#102A43] space-y-1">
          <p className="font-bold">Demo Admin Credentials</p>
          <p>
            Username: <span className="font-mono font-semibold">admin</span>
          </p>
          <p>
            Password: <span className="font-mono font-semibold">admin123</span>
          </p>
        </div>
      </div>
    </div>
  );
}
