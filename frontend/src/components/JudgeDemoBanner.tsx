'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/stores/appStore';
import { getTranslation } from '@/localization/translations';
import { Award, ArrowRight, X, Globe2, Sparkles, FileText } from 'lucide-react';

export const JudgeDemoBanner: React.FC = () => {
  const router = useRouter();
  const { language, judgeDemoActive, judgeDemoStep, setJudgeDemoStep, stopJudgeDemo } = useAppStore();
  const t = getTranslation(language);
  const jd = t.judgeDemo;

  if (!judgeDemoActive) return null;

  const steps = [
    {
      step: 1 as const,
      title: jd.step1Title,
      desc: jd.step1Desc,
      primaryHref: '/map',
      primaryLabel: jd.step1Primary,
      secondaryHref: '/modules/satellite',
      secondaryLabel: jd.step1Secondary,
      icon: Globe2,
    },
    {
      step: 2 as const,
      title: jd.step2Title,
      desc: jd.step2Desc,
      primaryHref: '/studio',
      primaryLabel: jd.step2Primary,
      secondaryHref: '/modules/digital-twin',
      secondaryLabel: jd.step2Secondary,
      icon: Sparkles,
    },
    {
      step: 3 as const,
      title: jd.step3Title,
      desc: jd.step3Desc,
      primaryHref: '/reports',
      primaryLabel: jd.step3Primary,
      secondaryHref: '/modules/carbon',
      secondaryLabel: jd.step3Secondary,
      icon: FileText,
    },
  ];

  const handleNext = () => {
    const next = judgeDemoStep < 3 ? ((judgeDemoStep + 1) as 1 | 2 | 3) : 1;
    setJudgeDemoStep(next);
    const target = steps.find((s) => s.step === next);
    if (target) router.push(target.primaryHref);
  };

  return (
    <div className="bg-gradient-to-r from-amber-500/15 via-emerald-500/10 to-teal-500/15 border-b border-amber-500/30 px-4 sm:px-6 py-3">
      <div className="max-w-7xl mx-auto flex flex-col 2xl:flex-row 2xl:items-center justify-between gap-3">
        {/* Left: Badge & Sample Site */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500 text-slate-950 font-black text-[11px] uppercase tracking-wider shrink-0">
            <Award className="w-3.5 h-3.5" />
            <span>{jd.badge}</span>
          </span>
          <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
            {jd.siteName}
          </span>
        </div>

        {/* Center: 3-Step Story */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 flex-1">
          {steps.map((s) => {
            const Icon = s.icon;
            const active = judgeDemoStep === s.step;
            return (
              <div
                key={s.step}
                className={`rounded-xl px-3 py-2 border transition-all ${
                  active
                    ? 'bg-white dark:bg-dark-card border-emerald-500 shadow-sm'
                    : 'bg-white/60 dark:bg-dark-card/50 border-slate-200 dark:border-dark-border opacity-85 hover:opacity-100'
                }`}
              >
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-slate-900 dark:text-white">
                  <Icon className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-emerald-500' : 'text-slate-400'}`} />
                  <span className="truncate">{s.title}</span>
                </div>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate mt-0.5">{s.desc}</p>
                <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                  <Link
                    href={s.primaryHref}
                    onClick={() => setJudgeDemoStep(s.step)}
                    className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white transition-colors whitespace-nowrap"
                  >
                    {s.primaryLabel}
                  </Link>
                  <Link
                    href={s.secondaryHref}
                    onClick={() => setJudgeDemoStep(s.step)}
                    className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-200 dark:bg-dark-surface text-slate-700 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors"
                  >
                    {s.secondaryLabel}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Next & Exit */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors cursor-pointer"
          >
            <span>{jd.nextStep}</span>
            <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
          </button>
          <button
            type="button"
            onClick={stopJudgeDemo}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-200 dark:bg-dark-surface hover:bg-rose-500/20 text-slate-700 dark:text-slate-300 hover:text-rose-500 text-xs font-semibold transition-colors cursor-pointer"
            title={jd.exitDemo}
          >
            <X className="w-3.5 h-3.5" />
            <span>{jd.exitDemo}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
