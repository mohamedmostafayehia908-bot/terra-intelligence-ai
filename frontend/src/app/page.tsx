'use client';

import React from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/stores/appStore';
import { getTranslation } from '@/localization/translations';
import {
  Globe2,
  Sun,
  Sprout,
  ArrowRight,
  Sparkles,
  Bot,
  Globe,
  Compass,
  TrendingUp,
  ShieldCheck,
  Award,
  Activity,
  MessageSquare,
  CheckCircle2,
} from 'lucide-react';

const EarthGlobe = dynamic(() => import('@/components/EarthGlobe'), {
  ssr: false,
  loading: () => (
    <div className="w-full max-w-[340px] aspect-square mx-auto rounded-full bg-[#0B131E] border border-emerald-500/20 flex items-center justify-center">
      <Globe2 className="w-12 h-12 text-emerald-500/40 animate-pulse" />
    </div>
  ),
});

export default function LandingPage() {
  const router = useRouter();
  const { language, setLanguage, user, isGuest, setGuestMode, setUserRole, startJudgeDemo } = useAppStore();
  const t = getTranslation(language);
  const h = t.home;
  const jd = t.judgeDemo;
  const hp = t.heroPreview;
  const ro = t.roleOnboarding;

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'ar', label: 'العربية (RTL)' },
    { code: 'fr', label: 'Français' },
    { code: 'es', label: 'Español' },
    { code: 'de', label: 'Deutsch' },
    { code: 'tr', label: 'Türkçe' },
    { code: 'pt', label: 'Português' },
    { code: 'zh', label: '简体中文' },
    { code: 'ru', label: 'Русский' },
  ];

  const handleStartLiveTour = () => {
    if (!user && !isGuest) setGuestMode(true);
    setUserRole('judge');
    startJudgeDemo();
    router.push('/map');
  };

  const handleSelectRoleFromLanding = (
    roleId: 'investor' | 'farmer' | 'planner' | 'judge',
    targetHref: string
  ) => {
    if (!user && !isGuest) setGuestMode(true);
    setUserRole(roleId);
    if (roleId === 'judge') {
      startJudgeDemo();
    }
    router.push(targetHref);
  };

  const signatureExperiences = [
    {
      title: h.exp1Title,
      desc: h.exp1Desc,
      href: '/map',
      cta: h.exp1Cta,
      icon: Globe2,
      accent: 'from-emerald-500 to-teal-500',
      glow: 'terra-glow-emerald',
    },
    {
      title: h.exp2Title,
      desc: h.exp2Desc,
      href: '/studio',
      cta: h.exp2Cta,
      icon: Sparkles,
      accent: 'from-amber-500 to-orange-500',
      glow: 'terra-glow-gold',
    },
    {
      title: h.exp3Title,
      desc: h.exp3Desc,
      href: '/modules/ai-assistant',
      cta: h.exp3Cta,
      icon: Bot,
      accent: 'from-emerald-600 to-sky-500',
      glow: 'terra-glow-emerald',
    },
  ];

  const roleCards = [
    {
      id: 'investor' as const,
      role: ro.roles.investor.title,
      goal: ro.roles.investor.desc,
      badge: ro.roles.investor.badge,
      href: '/studio',
      icon: TrendingUp,
    },
    {
      id: 'farmer' as const,
      role: ro.roles.farmer.title,
      goal: ro.roles.farmer.desc,
      badge: ro.roles.farmer.badge,
      href: '/modules/iot-telemetry',
      icon: Sprout,
    },
    {
      id: 'planner' as const,
      role: ro.roles.planner.title,
      goal: ro.roles.planner.desc,
      badge: ro.roles.planner.badge,
      href: '/modules/energy',
      icon: Sun,
    },
    {
      id: 'judge' as const,
      role: ro.roles.judge.title,
      goal: ro.roles.judge.desc,
      badge: ro.roles.judge.badge,
      href: '/map',
      icon: Award,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#0B131E] text-slate-100 selection:bg-emerald-500 selection:text-white">
      {/* Top Navigation (solid surface, zero blur overhead) */}
      <header className="h-20 border-b border-emerald-500/20 px-6 lg:px-10 flex items-center justify-between bg-[#0B131E] sticky top-0 z-40">
        <Link href="/" className="flex items-center gap-3">
          <img
            src="/logo-icon.png"
            alt="Terra Intelligence"
            className="w-10 h-10 object-contain"
          />
          <div>
            <span className="font-extrabold text-sm sm:text-base tracking-tight text-white block">
              {t.appName}
            </span>
            <span className="text-[10px] text-emerald-400 font-semibold tracking-wider uppercase block">
              {h.brandSubtitle}
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-slate-300">
          <Link href="/map" className="hover:text-emerald-400 transition-colors">
            {t.simpleSidebar.items.pickLand.label}
          </Link>
          <Link href="/studio" className="text-emerald-400 font-bold hover:text-emerald-300 transition-colors">
            {t.simpleSidebar.items.projectGen.label}
          </Link>
          <Link href="/modules/iot-telemetry" className="text-amber-400 font-bold hover:text-amber-300 transition-colors">
            {t.simpleSidebar.items.soilSensors.label}
          </Link>
          <Link href="/modules/ai-assistant" className="hover:text-emerald-400 transition-colors">
            {t.simpleSidebar.items.aiAdvisor.label}
          </Link>
          <Link href="/dashboard" className="hover:text-emerald-400 transition-colors">
            {t.nav.dashboard}
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-[#111C2D] border border-emerald-500/25 rounded-lg px-2.5 py-1.5">
            <Globe className="w-3.5 h-3.5 text-emerald-400" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-transparent text-xs text-slate-200 focus:outline-none cursor-pointer"
            >
              {languages.map((l) => (
                <option key={l.code} value={l.code} className="bg-[#0B131E] text-white">
                  {l.label}
                </option>
              ))}
            </select>
          </div>

          <Link
            href={user ? '/dashboard' : '/login'}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors"
          >
            {user ? t.nav.dashboard : t.nav.signIn}
          </Link>
        </div>
      </header>

      {/* Hero Section with Interactive 3D Spinning Earth */}
      <section className="relative overflow-hidden py-14 lg:py-20 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Core Value Proposition & Actions */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-start terra-stagger-1">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#111C2D] border border-emerald-500/30 text-emerald-300 text-xs font-bold">
              <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{h.heroBadge}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.1]">
              {h.heroTitle}
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {h.heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <button
                type="button"
                onClick={handleStartLiveTour}
                className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-black text-sm flex items-center gap-2 transition-transform hover:scale-[1.02] cursor-pointer"
              >
                <Award className="w-4 h-4" />
                <span>{jd.ctaButton}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </button>

              <Link
                href="/studio"
                className="px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm flex items-center gap-2 transition-transform hover:scale-[1.02]"
              >
                <Sparkles className="w-4 h-4" />
                <span>{h.ctaStudio}</span>
              </Link>

              <Link
                href="/map"
                className="px-5 py-3.5 rounded-2xl bg-[#111C2D] hover:bg-[#16243A] border border-emerald-500/25 text-slate-100 font-bold text-sm flex items-center gap-2 transition-colors"
              >
                <Compass className="w-4 h-4 text-emerald-400" />
                <span>{h.ctaLivingEarth}</span>
              </Link>
            </div>
          </div>

          {/* Right: Interactive 3D Spinning Earth Globe Card */}
          <div className="lg:col-span-5 terra-stagger-2">
            <div className="bg-[#111C2D] border border-emerald-500/25 rounded-3xl p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-emerald-500/15 pb-3">
                <div>
                  <div className="text-xs font-extrabold text-white">{t.globe.title}</div>
                  <div className="text-[11px] text-emerald-400 font-semibold">{t.globe.dragHint}</div>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[10px] font-bold">
                  <Activity className="w-3 h-3" />
                  <span>{hp.activeStatus}</span>
                </span>
              </div>

              <EarthGlobe />

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="p-2.5 rounded-xl bg-[#0B131E] border border-emerald-500/20 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">{hp.moistureLabel}</span>
                  <span className="font-black text-emerald-400" dir="ltr">36.4%</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#0B131E] border border-amber-500/20 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">{hp.roiLabel}</span>
                  <span className="font-black text-amber-400" dir="ltr">24.8%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Signature Experiences */}
      <section className="py-10 px-6 lg:px-10 max-w-7xl mx-auto w-full space-y-6">
        <div className="text-center space-y-1.5">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
            {h.archEyebrow}
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            {h.archTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {signatureExperiences.map((exp, idx) => {
            const Icon = exp.icon;
            return (
              <Link
                key={idx}
                href={exp.href}
                className={`group bg-[#111C2D] border border-emerald-500/20 rounded-3xl p-6 flex flex-col justify-between ${exp.glow}`}
              >
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${exp.accent} flex items-center justify-center text-white`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-extrabold text-white">{exp.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{exp.desc}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-emerald-500/15 flex items-center justify-between text-xs font-bold text-emerald-400 group-hover:text-emerald-300">
                  <span>{exp.cta}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Meet Terra AI Spotlight (inspired by clean assistant showcase) */}
      <section className="py-10 px-6 lg:px-10 max-w-7xl mx-auto w-full">
        <div className="bg-gradient-to-br from-[#111C2D] via-[#0F1B2E] to-[#0B131E] border border-emerald-500/30 rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
              <Bot className="w-3.5 h-3.5" />
              <span>{t.landingShowcase.meetAiBadge}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white leading-snug">
              {t.landingShowcase.meetAiTitle}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {t.landingShowcase.meetAiDesc}
            </p>
            <Link
              href={user ? '/modules/ai-assistant' : '/register'}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs shadow-lg shadow-emerald-600/20 transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{t.landingShowcase.meetAiCta}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>

          <div className="lg:col-span-5 space-y-2.5">
            {t.landingShowcase.meetAiSamples.map((q, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-[#0B131E]/90 border border-emerald-500/20 flex items-center gap-3 text-xs text-slate-200"
              >
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{q}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Guided Experience */}
      <section className="py-10 px-6 lg:px-10 max-w-7xl mx-auto w-full space-y-6">
        <div className="text-center space-y-1.5">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
            {t.landingShowcase.journeyEyebrow}
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            {t.landingShowcase.journeyTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.landingShowcase.steps.map((st) => (
            <div
              key={st.num}
              className="p-5 rounded-2xl bg-[#111C2D] border border-emerald-500/20 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-lg font-black font-mono text-amber-400">{st.num}</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>
              <h3 className="text-sm font-extrabold text-white">{st.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{st.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center pt-2">
          <Link
            href={user ? '/dashboard' : '/register'}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-black text-xs shadow-lg shadow-amber-500/20 transition-transform hover:scale-[1.02]"
          >
            <span>{t.landingShowcase.startJourneyCta}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </div>
      </section>

      {/* 4 Role-Based Quick Start Paths */}
      <section className="py-10 px-6 lg:px-10 max-w-7xl mx-auto w-full space-y-6">
        <h2 className="text-xl sm:text-2xl font-black text-white text-center">
          {ro.title}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {roleCards.map((p) => {
            const Icon = p.icon;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelectRoleFromLanding(p.id, p.href)}
                className="text-start p-5 rounded-2xl bg-[#111C2D] border border-emerald-500/20 terra-glow-emerald flex flex-col justify-between gap-4 cursor-pointer"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="p-2.5 rounded-xl bg-emerald-500/15 text-emerald-400 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
                      {p.badge}
                    </span>
                  </div>
                  <h3 className="font-bold text-sm text-white">{p.role}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{p.goal}</p>
                </div>
                <div className="flex items-center gap-1 text-xs font-bold text-emerald-400">
                  <span>{t.common.viewDetails}</span>
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Clean Footer */}
      <footer className="mt-auto py-8 px-6 lg:px-10 border-t border-emerald-500/20 bg-[#070D16]">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2.5 font-bold text-white">
            <img src="/logo-icon.png" alt="Terra Intelligence" className="w-6 h-6 object-contain" />
            <span>{t.appName}</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/dashboard" className="hover:text-emerald-400">{t.nav.dashboard}</Link>
            <Link href="/map" className="hover:text-emerald-400">{t.simpleSidebar.items.pickLand.label}</Link>
            <Link href="/crops" className="hover:text-emerald-400">{t.simpleSidebar.items.bestCrops.label}</Link>
            <Link href="/studio" className="hover:text-emerald-400">{t.simpleSidebar.items.projectGen.label}</Link>
            <Link href="/reports" className="hover:text-emerald-400">{t.simpleSidebar.items.pdfReport.label}</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
