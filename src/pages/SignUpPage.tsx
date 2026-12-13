import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, UserPlus } from 'lucide-react';
import { useLifeDrop } from '../context/LifeDropContext';
import { SUPPORTED_CITIES } from '../data/seedData';
import { validateSignUpForm } from '../utils/bloodCompatibility';
import { LifeDropLogo } from '../components/LifeDropLogo';

export function SignUpPage() {
  const { users, registerUser } = useLifeDrop();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    password: '',
    confirmPassword: '',
    city: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setFormError('');
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateSignUpForm(
      form,
      users.map((u) => u.email)
    );
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const result = registerUser({
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phoneNumber: form.phoneNumber.trim(),
      password: form.password,
      city: form.city.trim(),
    });

    if (!result.success) {
      setFormError(result.error || 'Could not create demo account.');
      return;
    }

    navigate('/find-donors');
  };

  return (
    <div className="bg-[#F6F8FB] min-h-[calc(100vh-4rem)] py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="w-full max-w-lg bg-white border border-slate-200 rounded-2xl p-7 sm:p-9 space-y-6">
        <div className="space-y-2">
          <LifeDropLogo size="sm" />
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#102A43] tracking-tight pt-2">
            Create Your Account
          </h1>
          <p className="text-sm text-slate-600">
            Join the LIFE DROP community registry. Demo account details are saved locally in your browser.
          </p>
        </div>

        {formError && (
          <div
            role="alert"
            className="bg-[#FDECEE] border border-[#E53945]/30 text-[#B71C28] text-sm rounded-lg px-4 py-3"
          >
            {formError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="signup-fullname"
              className="block text-sm font-semibold text-[#102A43] mb-1.5"
            >
              Full Name
            </label>
            <input
              id="signup-fullname"
              type="text"
              value={form.fullName}
              onChange={(e) => handleChange('fullName', e.target.value)}
              placeholder="e.g. Morgan Taylor"
              aria-invalid={Boolean(errors.fullName)}
              className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm text-[#102A43] focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
            />
            {errors.fullName && (
              <p className="mt-1 text-xs font-medium text-[#E53945]">
                {errors.fullName}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="signup-email"
                className="block text-sm font-semibold text-[#102A43] mb-1.5"
              >
                Email
              </label>
              <input
                id="signup-email"
                type="email"
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder="name@example.com"
                aria-invalid={Boolean(errors.email)}
                className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm text-[#102A43] focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
              />
              {errors.email && (
                <p className="mt-1 text-xs font-medium text-[#E53945]">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="signup-phone"
                className="block text-sm font-semibold text-[#102A43] mb-1.5"
              >
                Phone Number
              </label>
              <input
                id="signup-phone"
                type="tel"
                value={form.phoneNumber}
                onChange={(e) => handleChange('phoneNumber', e.target.value)}
                placeholder="(212) 555-0140"
                aria-invalid={Boolean(errors.phoneNumber)}
                className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm text-[#102A43] focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
              />
              {errors.phoneNumber && (
                <p className="mt-1 text-xs font-medium text-[#E53945]">
                  {errors.phoneNumber}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="signup-city"
              className="block text-sm font-semibold text-[#102A43] mb-1.5"
            >
              City
            </label>
            <select
              id="signup-city"
              value={form.city}
              onChange={(e) => handleChange('city', e.target.value)}
              aria-invalid={Boolean(errors.city)}
              className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-sm text-[#102A43] focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
            >
              <option value="">Select your city</option>
              {SUPPORTED_CITIES.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
            {errors.city && (
              <p className="mt-1 text-xs font-medium text-[#E53945]">
                {errors.city}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="signup-password"
              className="block text-sm font-semibold text-[#102A43] mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="signup-password"
                type={showPassword ? 'text' : 'password'}
                value={form.password}
                onChange={(e) => handleChange('password', e.target.value)}
                placeholder="At least 6 characters"
                aria-invalid={Boolean(errors.password)}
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
            {errors.password && (
              <p className="mt-1 text-xs font-medium text-[#E53945]">
                {errors.password}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="signup-confirm-password"
              className="block text-sm font-semibold text-[#102A43] mb-1.5"
            >
              Confirm Password
            </label>
            <div className="relative">
              <input
                id="signup-confirm-password"
                type={showConfirmPassword ? 'text' : 'password'}
                value={form.confirmPassword}
                onChange={(e) => handleChange('confirmPassword', e.target.value)}
                placeholder="Re-enter your password"
                aria-invalid={Boolean(errors.confirmPassword)}
                className="w-full h-11 pl-3.5 pr-11 rounded-lg border border-slate-300 text-sm text-[#102A43] focus:border-[#1565C0] focus:ring-2 focus:ring-[#1565C0]/20"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                aria-label={
                  showConfirmPassword
                    ? 'Hide confirm password'
                    : 'Show confirm password'
                }
                className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 inline-flex items-center justify-center rounded text-slate-500 hover:text-[#102A43] cursor-pointer"
              >
                {showConfirmPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="mt-1 text-xs font-medium text-[#E53945]">
                {errors.confirmPassword}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full h-11 inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-[#E53945] hover:bg-[#C82834] rounded-lg transition-colors mt-2 cursor-pointer"
          >
            <UserPlus className="h-4 w-4" aria-hidden="true" />
            <span>Create Account</span>
          </button>
        </form>

        <p className="text-center text-sm text-slate-600 pt-2 border-t border-slate-100">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-[#1565C0] hover:text-[#0F4FA0]"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
