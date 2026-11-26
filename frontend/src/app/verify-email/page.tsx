'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { authApi } from '@/services/api';
import { useAppStore } from '@/stores/appStore';
import { getTranslation } from '@/localization/translations';
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  MailCheck,
  ArrowRight,
  ShieldCheck,
  Send,
} from 'lucide-react';
import toast from 'react-hot-toast';

function VerifyEmailContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tokenParam = searchParams.get('token') || '';

  const { language, user, setUser } = useAppStore();
  const t = getTranslation(language);

  const [token, setToken] = useState(tokenParam);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isVerified, setIsVerified] = useState(false);

  useEffect(() => {
    if (tokenParam) {
      setToken(tokenParam);
      handleVerify(tokenParam);
    }
  }, [tokenParam]);

  const handleVerify = async (tokenToUse?: string) => {
    const activeToken = tokenToUse || token;
    if (!activeToken.trim()) {
      setErrorMessage(language === 'ar' ? 'رمز التحقق مفقود' : 'Verification token is required');
      return;
    }

    setErrorMessage('');
    setLoading(true);

    try {
      await authApi.verifyEmail(activeToken.trim());
      setIsVerified(true);
      if (user) {
        setUser({ ...user, is_verified: true });
      }
      toast.success(language === 'ar' ? 'تم تأكيد البريد الإلكتروني بنجاح!' : 'Email address verified successfully!');
    } catch (err: any) {
      const detail = err.response?.data?.detail || 'Invalid or expired verification token.';
      setErrorMessage(detail);
      toast.error(detail);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    setErrorMessage('');
    try {
      const res = await authApi.sendVerification();
      toast.success(language === 'ar' ? 'تم إنشاء رابط تحقق جديد!' : 'New verification link generated!');
      if (res.data?.verification_url) {
        router.push(res.data.verification_url);
      }
    } catch (err: any) {
      const detail = err.response?.data?.detail || 'Please sign in first to request a verification link.';
      toast.error(detail);
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-3xl max-w-md w-full p-8 shadow-2xl space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white font-black text-2xl mx-auto shadow-lg shadow-emerald-500/20">
          <MailCheck className="w-7 h-7" />
        </div>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white mt-4">
          {language === 'ar' ? 'تأكيد البريد الإلكتروني' : 'Verify Email Address'}
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xs mx-auto">
          {language === 'ar'
            ? 'تأكيد هويتك لحماية مشاريعك الزراعية ومحاكاة الطاقة النظيفة'
            : 'Confirm your identity to enable full access to AI planning and satellite layers.'}
        </p>
      </div>

      {/* Error Message */}
      {errorMessage && (
        <div className="flex items-center gap-2 p-3.5 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 rounded-xl text-xs text-rose-700 dark:text-rose-300">
          <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
          <span>{errorMessage}</span>
        </div>
      )}

      {isVerified ? (
        <div className="space-y-4 text-center">
          <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl space-y-2">
            <CheckCircle2 className="w-8 h-8 text-emerald-600 dark:text-emerald-400 mx-auto" />
            <h3 className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
              {language === 'ar' ? 'تم التحقق من الحساب بنجاح' : 'Account Successfully Verified'}
            </h3>
            <p className="text-xs text-emerald-700 dark:text-emerald-300">
              {language === 'ar'
                ? 'تم التحقق من بريدك الإلكتروني. جميع ميزات المنصة والذكاء الاصطناعي متاحة لك الآن.'
                : 'Your email has been confirmed. All scientific datasets and export tools are now unlocked.'}
            </p>
          </div>

          <Link
            href="/dashboard"
            className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/25 transition-all flex items-center justify-center gap-2"
          >
            <span>{language === 'ar' ? 'الانتقال إلى لوحة التحكم' : 'Proceed to Dashboard'}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
              {language === 'ar' ? 'رمز التحقق (Token)' : 'Verification Token'}
            </label>
            <input
              type="text"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="Paste token or open link from email"
              className="w-full px-4 py-2.5 bg-slate-100 dark:bg-dark-surface border border-slate-300 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all font-mono"
            />
          </div>

          <button
            type="button"
            onClick={() => handleVerify()}
            disabled={loading || !token.trim()}
            className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/25 transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
            <span>{loading ? (language === 'ar' ? 'جاري التحقق...' : 'Verifying...') : (language === 'ar' ? 'تأكيد الحساب' : 'Confirm Verification')}</span>
          </button>

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={handleResend}
              disabled={resending}
              className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-dark-surface hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs border border-slate-300 dark:border-slate-700 transition-all flex items-center justify-center gap-2"
            >
              {resending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
              <span>{language === 'ar' ? 'طلب رابط تحقق جديد' : 'Generate New Verification Link'}</span>
            </button>
          </div>

          <div className="text-center pt-2">
            <Link
              href="/login"
              className="text-xs text-slate-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 font-semibold"
            >
              {language === 'ar' ? 'العودة لتسجيل الدخول' : 'Return to Sign In'}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50 dark:bg-dark-bg text-slate-900 dark:text-slate-100">
      <Suspense
        fallback={
          <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-3xl max-w-md w-full p-8 shadow-2xl flex flex-col items-center justify-center py-16 space-y-4">
            <Loader2 className="w-6 h-6 animate-spin text-emerald-600" />
          </div>
        }
      >
        <VerifyEmailContent />
      </Suspense>
    </div>
  );
}