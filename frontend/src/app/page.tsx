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
  Droplets,
  Satellite,
  ArrowRight,
  Sparkles,
  Bot,
  Layers,
  Leaf,
  Globe,
  Compass,
  TrendingUp,
  ShieldCheck,
  Award,
} from 'lucide-react';

export default function LandingPage() {
  const router = useRouter();
  const { language, setLanguage, user, startJudgeDemo } = useAppStore();
  const t = getTranslation(language);
  const h = t.home;
  const jd = t.judgeDemo;

  const handleStartJudgeDemo = () => {
    startJudgeDemo();
    router.push('/map');
  };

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

  const signatureExperiences = [
    {
      title: h.exp1Title,
      desc: h.exp1Desc,
      href: '/map',
      cta: h.exp1Cta,
      icon: Globe2,
      accent: 'from-emerald-500 to-teal-500',
    },
    {
      title: h.exp2Title,
      desc: h.exp2Desc,
      href: '/studio',
      cta: h.exp2Cta,
      icon: Sparkles,
      accent: 'from-amber-500 to-orange-500',
    },
    {
      title: h.exp3Title,
      desc: h.exp3Desc,
      href: '/modules/ai-assistant',
      cta: h.exp3Cta,
      icon: Bot,
      accent: 'from-sky-500 to-indigo-500',
    },
  ];

  const userPaths = [
    {
      role: h.path1Role,
      goal: h.path1Goal,
      href: '/crops',
      icon: Sprout,
    },
    {
      role: h.path2Role,
      goal: h.path2Goal,
      href: '/modules/energy',
      icon: Sun,
    },
    {
      role: h.path3Role,
      goal: h.path3Goal,
      href: '/studio',
      icon: TrendingUp,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#060d0b] text-slate-100 selection:bg-emerald-500 selection:text-white">
      {/* Top Navigation */}
      <header className="h-20 border-b border-emerald-950/80 px-6 lg:px-10 flex items-center justify-between bg-[#060d0b]/90 backdrop-blur-md sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-emerald-600/20">
            T
          </div>
          <div>
            <span className="font-extrabold text-sm sm:text-base tracking-tight text-white block">
              {t.appName}
            </span>
            <span className="text-[10px] text-emerald-400 font-semibold tracking-wider uppercase block">
              {h.brandSubtitle}
            </span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-5 text-xs font-semibold text-slate-300">
          <Link href="/map" className="hover:text-emerald-400 transition-colors">
            {t.shell.livingEarth}
          </Link>
          <Link href="/studio" className="text-emerald-400 font-bold hover:text-emerald-300 transition-colors">
            {t.shell.projectStudio}
          </Link>
          <Link href="/crops" className="hover:text-emerald-400 transition-colors">
            {t.nav.crops}
          </Link>
          <Link href="/modules/ai-assistant" className="hover:text-emerald-400 transition-colors">
            {t.nav.aiAssistant}
          </Link>
          <Link href="/dashboard" className="hover:text-emerald-400 transition-colors">
            {t.nav.dashboard}
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-emerald-950/60 border border-emerald-800/60 rounded-lg px-2.5 py-1.5">
            <Globe className="w-3.5 h-3.5 text-emerald-400" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-transparent text-xs text-slate-200 focus:outline-none cursor-pointer"
            >
              {languages.map((l) => (
                <option key={l.code} value={l.code} className="bg-slate-900 text-white">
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

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-6 lg:px-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/30 via-[#060d0b] to-[#060d0b] pointer-events-none" />
        <div className="max-w-6xl mx-auto relative z-10 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-700/50 text-emerald-300 text-xs font-bold">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>{h.heroBadge}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white max-w-4xl mx-auto leading-tight">
            {h.heroTitle}
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {h.heroSubtitle}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <button
              type="button"
              onClick={handleStartJudgeDemo}
              className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-black text-sm shadow-xl shadow-amber-500/25 flex items-center gap-2 transition-all hover:scale-105 cursor-pointer"
            >
              <Award className="w-4 h-4" />
              <span>{jd.ctaButton}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>
            <Link
              href="/studio"
              className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-sm shadow-xl shadow-emerald-500/25 flex items-center gap-2 transition-all hover:scale-105"
            >
              <Sparkles className="w-4 h-4" />
              <span>{h.ctaStudio}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
            <Link
              href="/map"
              className="px-6 py-3.5 rounded-2xl bg-emerald-950/70 hover:bg-emerald-900/80 border border-emerald-700/60 text-white font-bold text-sm flex items-center gap-2 transition-all"
            >
              <Compass className="w-4 h-4 text-emerald-400" />
              <span>{h.ctaLivingEarth}</span>
            </Link>
            <Link
              href="/modules/ai-assistant"
              className="px-6 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold text-sm flex items-center gap-2 transition-all"
            >
              <Bot className="w-4 h-4 text-sky-400" />
              <span>{h.ctaAiGuide}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Three Signature Experiences */}
      <section className="py-14 px-6 lg:px-10 max-w-6xl mx-auto w-full space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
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
                className="group relative bg-[#0c1814] border border-emerald-900/60 hover:border-emerald-500/70 rounded-3xl p-6 flex flex-col justify-between transition-all hover:-translate-y-1 shadow-xl"
              >
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${exp.accent} flex items-center justify-center text-white shadow-lg`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-extrabold text-white">{exp.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{exp.desc}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-emerald-950 flex items-center justify-between text-xs font-bold text-emerald-400 group-hover:text-emerald-300">
                  <span>{exp.cta}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Role-Based Quick Start Paths */}
      <section className="py-12 px-6 lg:px-10 max-w-6xl mx-auto w-full space-y-6">
        <h2 className="text-xl font-black text-white text-center">
          {h.pathsTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {userPaths.map((p, i) => {
            const Icon = p.icon;
            return (
              <Link
                key={i}
                href={p.href}
                className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-emerald-600/60 flex items-start gap-4 transition-all"
              >
                <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white">{p.role}</h3>
                  <p className="text-xs text-slate-400 mt-1">{p.goal}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Scientific Modules Quick Strip */}
      <section className="py-10 px-6 lg:px-10 border-t border-emerald-950/80 bg-[#040907]">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2 font-bold text-white">
            <Leaf className="w-4 h-4 text-emerald-500" />
            <span>{t.appName}</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/dashboard" className="hover:text-emerald-400">{t.nav.dashboard}</Link>
            <Link href="/crops" className="hover:text-emerald-400">{t.nav.crops}</Link>
            <Link href="/modules/energy" className="hover:text-emerald-400">{t.modules.energy}</Link>
            <Link href="/modules/irrigation" className="hover:text-emerald-400">{t.modules.irrigation}</Link>
            <Link href="/modules/satellite" className="hover:text-emerald-400">{t.modules.satellite}</Link>
            <Link href="/projects" className="hover:text-emerald-400">{t.nav.projects}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
