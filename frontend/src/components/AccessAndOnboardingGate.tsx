'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAppStore } from '@/stores/appStore';
import { getTranslation } from '@/localization/translations';
import {
  TrendingUp,
  Sprout,
  Sun,
  Award,
  ArrowRight,
  LogIn,
  UserPlus,
  Compass,
  Sparkles,
} from 'lucide-react';

const PUBLIC_PATHS = new Set([
  '/',
  '/login',
  '/register',
  '/signup',
  '/forgot-password',
  '/reset-password',
  '/verify-email',
]);

export const AccessAndOnboardingGate: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const {
    hydrated,
    token,
    user,
    isGuest,
    userRole,
    language,
    setGuestMode,
    setUserRole,
    startJudgeDemo,
  } = useAppStore();

  const isAuthorized = Boolean(token || user || isGuest);

  useEffect(() => {
    if (hydrated && pathname && !PUBLIC_PATHS.has(pathname) && !isAuthorized) {
      // Keep judge deep-links accessible by staying on gate modal instead of forcing redirect loop
    }
  }, [hydrated, pathname, isAuthorized, router]);

  if (!hydrated || !pathname || PUBLIC_PATHS.has(pathname)) {
    return null;
  }

  const t = getTranslation(language);
  const ag = t.authGate;
  const ro = t.roleOnboarding;

  const handleInstantJudgeDemo = () => {
    setGuestMode(true);
    setUserRole('judge');
    startJudgeDemo();
    if (pathname === '/login' || pathname === '/register' || pathname === '/signup') {
      router.push('/dashboard');
    }
  };

  // Step 1: Sign-In / Create Account Gate + One-Click Judge Demo (no sign-up needed for evaluators)
  if (!isAuthorized) {
    return (
      <div className="fixed inset-0 z-50 bg-[#0B131E] flex items-center justify-center p-4 terra-page-enter">
        <div className="max-w-md w-full bg-[#111C2D] border border-emerald-500/25 rounded-3xl p-7 sm:p-8 shadow-2xl space-y-6 text-center">
          <div className="flex flex-col items-center space-y-3">
            <img
              src="/logo.png"
              alt="Terra Intelligence"
              className="h-24 w-auto object-contain rounded-2xl bg-[#0B131E] p-1.5 border border-emerald-500/30"
            />
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>{ag.badge}</span>
            </span>
            <h2 className="text-2xl font-black text-white tracking-tight">{ag.title}</h2>
            <p className="text-xs text-slate-300 leading-relaxed">{ag.subtitle}</p>
          </div>

          <div className="space-y-3">
            <Link
              href="/login"
              className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 transition-all"
            >
              <LogIn className="w-4 h-4" />
              <span>{ag.signInBtn}</span>
            </Link>

            <Link
              href="/register"
              className="w-full py-3 px-4 rounded-xl bg-[#16243A] hover:bg-[#1e314e] border border-emerald-500/20 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all"
            >
              <UserPlus className="w-4 h-4 text-emerald-400" />
              <span>{ag.createAccountBtn}</span>
            </Link>

            <div className="pt-2 border-t border-slate-700/60">
              <button
                type="button"
                onClick={handleInstantJudgeDemo}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-black text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
              >
                <Award className="w-4 h-4" />
                <span>
                  {language === 'ar'
                    ? 'تجربة فورية للمحكّمين (بدون تسجيل)'
                    : language === 'zh'
                    ? '评委免注册即时体验'
                    : language === 'fr'
                    ? 'Démo Jury Instantanée (Sans inscription)'
                    : language === 'es'
                    ? 'Demo Instantánea para Jurado (Sin registro)'
                    : language === 'de'
                    ? 'Sofortige Jury-Demo (Ohne Anmeldung)'
                    : language === 'tr'
                    ? 'Anında Jüri Demosu (Kayıt Yok)'
                    : language === 'pt'
                    ? 'Demo Instantânea para Jurados (Sem cadastro)'
                    : language === 'ru'
                    ? 'Мгновенное демо для жюри (без регистрации)'
                    : 'Try Instant Judge Demo (No Sign-Up)'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Step 2: Role-Based Onboarding ("How will you use Terra Intelligence?")
  if (!userRole) {
    const roles = [
      {
        id: 'investor' as const,
        icon: TrendingUp,
        accent: 'text-amber-400 bg-amber-500/15 border-amber-500/30',
        data: ro.roles.investor,
      },
      {
        id: 'farmer' as const,
        icon: Sprout,
        accent: 'text-emerald-400 bg-emerald-500/15 border-emerald-500/30',
        data: ro.roles.farmer,
      },
      {
        id: 'planner' as const,
        icon: Sun,
        accent: 'text-sky-400 bg-sky-500/15 border-sky-500/30',
        data: ro.roles.planner,
      },
      {
        id: 'judge' as const,
        icon: Award,
        accent: 'text-amber-300 bg-amber-500/20 border-amber-400/40',
        data: ro.roles.judge,
      },
    ];

    const handleSelectRole = (roleId: 'investor' | 'farmer' | 'planner' | 'judge') => {
      setUserRole(roleId);
      if (roleId === 'judge') {
        startJudgeDemo();
      }
      router.push('/dashboard');
    };

    return (
      <div className="fixed inset-0 z-50 bg-[#0B131E]/95 flex items-center justify-center p-4 overflow-y-auto terra-page-enter">
        <div className="max-w-3xl w-full bg-[#111C2D] border border-emerald-500/25 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 my-auto">
          <div className="text-center space-y-2">
            <div className="flex justify-center mb-2">
              <img
                src="/logo.png"
                alt="Terra Intelligence"
                className="h-24 w-auto object-contain rounded-2xl bg-[#0B131E] p-1.5 border border-emerald-500/30"
              />
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>{ro.badge}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">{ro.title}</h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">{ro.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {roles.map((r) => {
              const Icon = r.icon;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => handleSelectRole(r.id)}
                  className="text-start p-5 rounded-2xl bg-[#0B131E]/80 border border-emerald-500/20 hover:border-emerald-400 terra-glow-emerald flex flex-col justify-between gap-4 cursor-pointer group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${r.accent}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                        {r.data.badge}
                      </span>
                    </div>
                    <h3 className="font-extrabold text-sm text-white group-hover:text-emerald-300 transition-colors">
                      {r.data.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{r.data.desc}</p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-400">
                    <span>{t.common.viewDetails}</span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return null;
};
