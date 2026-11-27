'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authApi } from '@/services/api';
import { useAppStore } from '@/stores/appStore';
import { getTranslation } from '@/localization/translations';
import { translateApiError } from '@/localization/helpers';
import {
  UserPlus,
  Loader2,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  Shield,
  Briefcase,
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function RegisterPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const { language } = useAppStore();
  const t = getTranslation(language);

  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('farmer');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    setMounted(true);
  }, []);

  // Password strength check
  const hasMinLength = password.length >= 8;
  const hasNumber = /\d/.test(password);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  const passwordsMatch = password && confirmPassword && password === confirmPassword;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!hasMinLength) {
      setErrorMessage(t?.auth?.passwordLengthError || 'Password must be at least 8 characters long');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage(t?.auth?.passwordMismatch || 'Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      await authApi.register({
        email: email.trim().toLowerCase(),
        username: username.trim(),
        full_name: fullName.trim(),
        password,
      });
      toast.success(t?.auth?.registerSuccess || 'Account registered successfully! Please sign in.');
      router.push('/login');
    } catch (err: any) {
      const detail = translateApiError(err, t.common.error, language);
      setErrorMessage(detail);
      toast.error(detail);
    } finally {
      setLoading(false);
    }
  };

  const roles = [
    { id: 'farmer', label: t.authExtra.roleFarmer },
    { id: 'energy_engineer', label: t.authExtra.roleEnergy },
    { id: 'researcher', label: t.authExtra.roleResearcher },
    { id: 'investor_planner', label: t.authExtra.roleInvestor },
    { id: 'individual', label: t.authExtra.roleStudent },
  ];

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50 dark:bg-dark-bg text-slate-900 dark:text-slate-100">
        <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-3xl max-w-md w-full p-8 shadow-2xl flex flex-col items-center justify-center py-16 space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-emerald-500/20">
            T
          </div>
          <Loader2 className="w-6 h-6 animate-spin text-emerald-600" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50 dark:bg-dark-bg text-slate-900 dark:text-slate-100">
      <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-3xl max-w-md w-full p-8 shadow-2xl space-y-6">
        {/* Header */}
        <div className="text-center">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white font-black text-2xl mx-auto shadow-lg shadow-emerald-500/20">
            T
          </div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white mt-4">
            {t?.auth?.createAccountTitle || 'Create Terra Account'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xs mx-auto">
            {t?.auth?.createAccountSubtitle || 'Join the scientific environmental intelligence & sustainability platform'}
          </p>
        </div>

        {/* Error Notification Banner */}
        {errorMessage && (
          <div className="flex items-center gap-2 p-3.5 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 rounded-xl text-xs text-rose-700 dark:text-rose-300">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name */}
          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
              {t?.auth?.fullName || 'Full Name'}
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder={t.authExtra.regNamePlaceholder}
              className="w-full px-4 py-2.5 bg-slate-100 dark:bg-dark-surface border border-slate-300 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
            />
          </div>

          {/* Username */}
          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
              {t?.auth?.username || 'Username'}
            </label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder={t.authExtra.regUserPlaceholder}
              className="w-full px-4 py-2.5 bg-slate-100 dark:bg-dark-surface border border-slate-300 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
              {t?.auth?.email || 'Email Address'}
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.authExtra.regEmailPlaceholder}
              className="w-full px-4 py-2.5 bg-slate-100 dark:bg-dark-surface border border-slate-300 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
            />
          </div>

          {/* Primary Role Selector */}
          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
              {t?.auth?.primaryRole || 'Primary Specialization'}
            </label>
            <div className="relative">
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-100 dark:bg-dark-surface border border-slate-300 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all appearance-none cursor-pointer"
              >
                {roles.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.label}
                  </option>
                ))}
              </select>
              <Briefcase className="w-4 h-4 text-slate-400 absolute right-3 top-2.5 pointer-events-none" />
            </div>
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                {t?.auth?.password || 'Password'}
              </label>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
              >
                {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{showPassword ? (t?.auth?.hide || 'Hide') : (t?.auth?.show || 'Show')}</span>
              </button>
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full px-4 py-2.5 bg-slate-100 dark:bg-dark-surface border border-slate-300 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
              {t?.auth?.confirmPassword || 'Confirm Password'}
            </label>
            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••••••"
              className={`w-full px-4 py-2.5 bg-slate-100 dark:bg-dark-surface border rounded-xl text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                confirmPassword && password !== confirmPassword
                  ? 'border-rose-400 focus:ring-rose-500'
                  : 'border-slate-300 dark:border-slate-700 focus:ring-emerald-500'
              }`}
            />
          </div>

          {/* Password Security Meter */}
          {password && (
            <div className="p-3 bg-slate-50 dark:bg-dark-surface/60 rounded-xl border border-slate-200 dark:border-dark-border space-y-1.5 text-[11px]">
              <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400 font-semibold">
                <Shield className="w-3.5 h-3.5 text-emerald-600" />
                <span>{t?.auth?.securityChecklist || 'Password Security Requirements:'}</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                <div className={`flex items-center gap-1 ${hasMinLength ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}`}>
                  <CheckCircle2 className="w-3 h-3" />
                  <span>{t.authExtra.req8Chars}</span>
                </div>
                <div className={`flex items-center gap-1 ${hasNumber ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}`}>
                  <CheckCircle2 className="w-3 h-3" />
                  <span>{t.authExtra.reqNumbers}</span>
                </div>
                <div className={`flex items-center gap-1 ${hasSpecial ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}`}>
                  <CheckCircle2 className="w-3 h-3" />
                  <span>{t.authExtra.reqSymbol}</span>
                </div>
                <div className={`flex items-center gap-1 ${passwordsMatch ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}`}>
                  <CheckCircle2 className="w-3 h-3" />
                  <span>{t.authExtra.reqMatch}</span>
                </div>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/25 transition-all flex items-center justify-center gap-2 disabled:opacity-50 mt-2 cursor-pointer"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <UserPlus className="w-4 h-4" />}
            <span>{loading ? (t?.common?.loading || 'Creating Account...') : (t?.auth?.registerButton || 'Complete Registration')}</span>
          </button>
        </form>

        {/* Footer Link */}
        <div className="text-center text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-dark-border">
          {t?.auth?.alreadyHaveAccount || 'Already have a verified account?'}{' '}
          <Link href="/login" className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline">
            {t?.auth?.signInLink || 'Sign In here'}
          </Link>
        </div>
      </div>
    </div>
  );
}
