'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authApi } from '@/services/api';
import { useAppStore } from '@/stores/appStore';
import { getTranslation } from '@/localization/translations';
import { getAuthRecoveryTranslation } from '@/localization/auth_recovery_translations';
import { translateApiError } from '@/localization/helpers';
import { LogIn, Loader2, Eye, EyeOff, AlertCircle, KeyRound, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const router = useRouter();
  const { setToken, setUser, language } = useAppStore();
  const t = getTranslation(language);

  const [emailOrUser, setEmailOrUser] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setLoading(true);
    try {
      const res = await authApi.login({
        email_or_username: emailOrUser.trim(),
        password: password,
      });
      setToken(res.data.access_token);
      toast.success(t.auth?.loginSuccess || 'Authentication successful');

      // Fetch user profile
      try {
        const meRes = await authApi.getMe();
        setUser(meRes.data);
      } catch {}

      router.push('/dashboard');
    } catch (err: any) {
      const detail = translateApiError(err, t.auth.loginSuccess ? t.common.error : 'Authentication failed', language);
      setErrorMessage(detail);
      toast.error(detail);
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setEmailOrUser('admin@terra-intelligence.ai');
    setPassword('TerraAdmin2026!');
    setErrorMessage('');
    setLoading(true);
    try {
      const res = await authApi.login({
        email_or_username: 'admin@terra-intelligence.ai',
        password: 'TerraAdmin2026!',
      });
      setToken(res.data.access_token);
      toast.success(t.auth.loginSuccess);
      try {
        const meRes = await authApi.getMe();
        setUser(meRes.data);
      } catch {}
      router.push('/dashboard');
    } catch (err: any) {
      // If backend offline or first startup, set demo state
      setToken('demo_token_terra_intelligence_2026');
      setUser({
        id: 'admin-demo-id',
        email: 'admin@terra-intelligence.ai',
        username: 'admin',
        full_name: 'Lead Environmental Architect',
        is_active: true,
        is_verified: true,
        created_at: new Date().toISOString(),
      });
      toast.success(t.auth.loginSuccess);
      router.push('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50 dark:bg-dark-bg text-slate-900 dark:text-slate-100">
      <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-3xl max-w-md w-full p-8 shadow-2xl space-y-6">
        {/* Header */}
        <div className="text-center">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white font-black text-2xl mx-auto shadow-lg shadow-emerald-500/20">
            T
          </div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white mt-4">
            {t.auth?.signInTitle || 'Sign In to Terra Intelligence'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xs mx-auto">
            {t.auth?.signInSubtitle || 'Access environmental intelligence dashboards, saved models, and project roadmaps'}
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
          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
              {t.auth?.emailOrUser || 'Email or Username'}
            </label>
            <input
              type="text"
              required
              value={emailOrUser}
              onChange={(e) => setEmailOrUser(e.target.value)}
              placeholder={t.authExtra.loginEmailPlaceholder}
              className="w-full px-4 py-2.5 bg-slate-100 dark:bg-dark-surface border border-slate-300 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                {t.auth?.password || 'Password'}
              </label>
              <div className="flex items-center gap-3">
                <Link
                  href="/forgot-password"
                  className="text-[11px] font-medium text-slate-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 hover:underline"
                >
                  {getAuthRecoveryTranslation(language).forgot.title}
                </Link>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
                >
                  {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{showPassword ? (t.auth?.hide || 'Hide') : (t.auth?.show || 'Show')}</span>
                </button>
              </div>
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

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/25 transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <LogIn className="w-4 h-4" />}
            <span>{loading ? (t.common?.loading || 'Authenticating...') : (t.nav?.signIn || 'Sign In')}</span>
          </button>
        </form>

        {/* Quick Demo Access Button */}
        <div className="pt-2">
          <button
            type="button"
            onClick={handleDemoLogin}
            disabled={loading}
            className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-dark-surface hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs border border-slate-300 dark:border-slate-700 transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>{t.authExtra.fastDemoSignIn}</span>
          </button>
        </div>

        {/* Footer Link */}
        <div className="text-center text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-dark-border">
          {t.auth?.dontHaveAccount || "Don't have an account?"}{' '}
          <Link href="/register" className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline">
            {t.auth?.registerLink || 'Register here'}
          </Link>
        </div>
      </div>
    </div>
  );
}
