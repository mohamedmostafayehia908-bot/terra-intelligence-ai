'use client';

import React from 'react';
import Link from 'next/link';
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
  Leaf,
  Globe,
  Compass,
  TrendingUp,
  ShieldCheck,
  Award,
  Activity,
  Droplets,
  Flame,
} from 'lucide-react';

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
      {/* Top Navigation */}
      <header className="h-20 border-b border-emerald-500/20 px-6 lg:px-10 flex items-center justify-between bg-[#0B131E]/90 backdrop-blur-md sticky top-0 z-40">
        <Link href="/" className="flex items-center gap-3">
          <img
            src="/logo-icon.png"
            alt="Terra Intelligence"
            className="w-10 h-10 object-contain drop-shadow-[0_0_12px_rgba(16,185,129,0.35)]"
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
            {t.shell.livingEarth}
          </Link>
          <Link href="/studio" className="text-emerald-400 font-bold hover:text-emerald-300 transition-colors">
            {t.shell.projectStudio}
          </Link>
          <Link href="/modules/iot-telemetry" className="text-amber-400 font-bold hover:text-amber-300 transition-colors">
            {t.iotModule.navLabel}
          </Link>
          <Link href="/modules/ai-assistant" className="hover:text-emerald-400 transition-colors">
            {t.nav.aiAssistant}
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
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg shadow-emerald-600/20 transition-all"
          >
            {user ? t.nav.dashboard : t.nav.signIn}
          </Link>
        </div>
      </header>

      {/* Flagship Hero Section */}
      <section className="relative overflow-hidden py-16 lg:py-24 px-6 lg:px-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(16,185,129,0.18),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(245,158,11,0.12),_transparent_50%)] pointer-events-none" />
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
                className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-black text-sm shadow-xl shadow-amber-500/25 flex items-center gap-2 transition-all hover:scale-[1.03] cursor-pointer"
              >
                <Award className="w-4 h-4" />
                <span>{jd.ctaButton}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </button>

              <Link
                href="/studio"
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-black text-sm shadow-xl shadow-emerald-600/25 flex items-center gap-2 transition-all hover:scale-[1.03]"
              >
                <Sparkles className="w-4 h-4" />
                <span>{h.ctaStudio}</span>
              </Link>

              <Link
                href="/map"
                className="px-5 py-3.5 rounded-2xl bg-[#111C2D] hover:bg-[#16243A] border border-emerald-500/25 text-slate-100 font-bold text-sm flex items-center gap-2 transition-all"
              >
                <Compass className="w-4 h-4 text-emerald-400" />
                <span>{h.ctaLivingEarth}</span>
              </Link>
            </div>
          </div>

          {/* Right: Interactive Animated Earth & Telemetry Preview Card */}
          <div className="lg:col-span-5 terra-stagger-2">
            <div className="relative bg-[#111C2D] border border-emerald-500/25 rounded-3xl p-6 shadow-2xl space-y-5 terra-glow-emerald">
              <div className="flex items-center justify-between border-b border-emerald-500/15 pb-4">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img
                      src="/logo.png"
                      alt="Terra Intelligence"
                      className="w-12 h-12 rounded-xl object-cover border border-emerald-500/30"
                    />
                    <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-[#111C2D] animate-pulse" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-white">{hp.liveTelemetryLabel}</div>
                    <div className="text-[11px] text-emerald-400 font-semibold">{hp.siteLabel}</div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[10px] font-bold">
                  <Activity className="w-3 h-3 animate-pulse" />
                  <span>{hp.activeStatus}</span>
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-[#0B131E] border border-emerald-500/20">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-semibold">
                    <Droplets className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{hp.moistureLabel}</span>
                  </div>
                  <div className="text-xl font-black text-emerald-400 mt-1" dir="ltr">36.4%</div>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#0B131E] border border-amber-500/20">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-semibold">
                    <Sun className="w-3.5 h-3.5 text-amber-400" />
                    <span>{hp.solarLabel}</span>
                  </div>
                  <div className="text-xl font-black text-amber-400 mt-1" dir="ltr">2,280 kWh/m²</div>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#0B131E] border border-emerald-500/20">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-semibold">
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{hp.roiLabel}</span>
                  </div>
                  <div className="text-xl font-black text-white mt-1" dir="ltr">24.8%</div>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#0B131E] border border-amber-500/20">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-semibold">
                    <Flame className="w-3.5 h-3.5 text-amber-400" />
                    <span>{hp.co2Label}</span>
                  </div>
                  <div className="text-xl font-black text-white mt-1" dir="ltr">184 t/yr</div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleStartLiveTour}
                className="w-full py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>{jd.ctaButton}</span>
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Three Signature Experiences */}
      <section className="py-12 px-6 lg:px-10 max-w-7xl mx-auto w-full space-y-8">
        <div className="text-center space-y-2">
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
                className={`group relative bg-[#111C2D] border border-emerald-500/20 rounded-3xl p-6 flex flex-col justify-between shadow-xl ${exp.glow}`}
              >
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${exp.accent} flex items-center justify-center text-white shadow-lg`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-extrabold text-white">{exp.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{exp.desc}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-emerald-500/15 flex items-center justify-between text-xs font-bold text-emerald-400 group-hover:text-emerald-300">
                  <span>{exp.cta}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4 Role-Based Quick Start Paths */}
      <section className="py-12 px-6 lg:px-10 max-w-7xl mx-auto w-full space-y-6">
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

      {/* Footer Strip */}
      <footer className="mt-auto py-8 px-6 lg:px-10 border-t border-emerald-500/20 bg-[#070D16]">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2.5 font-bold text-white">
            <img src="/logo-icon.png" alt="Terra Intelligence" className="w-6 h-6 object-contain" />
            <span>{t.appName}</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/dashboard" className="hover:text-emerald-400">{t.nav.dashboard}</Link>
            <Link href="/crops" className="hover:text-emerald-400">{t.nav.crops}</Link>
            <Link href="/modules/energy" className="hover:text-emerald-400">{t.modules.energy}</Link>
            <Link href="/modules/irrigation" className="hover:text-emerald-400">{t.modules.irrigation}</Link>
            <Link href="/modules/iot-telemetry" className="hover:text-emerald-400">{t.iotModule.navLabel}</Link>
            <Link href="/modules/satellite" className="hover:text-emerald-400">{t.modules.satellite}</Link>
            <Link href="/projects" className="hover:text-emerald-400">{t.nav.projects}</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
