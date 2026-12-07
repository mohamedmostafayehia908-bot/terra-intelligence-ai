'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAppStore } from '@/stores/appStore';
import { getTranslation } from '@/localization/translations';
import { Sun, Flame, Recycle, Layers, ArrowRight } from 'lucide-react';

export const EnergyPlannerWorkspace: React.FC<{ envData?: any }> = ({ envData }) => {
  const { language } = useAppStore();
  const t = getTranslation(language);
  const pw = t.plannerWs;

  const [residueTonnes, setResidueTonnes] = useState(120);

  const solarGhi = envData?.metrics?.annual_solar_radiation_kwh_m2 ?? 2150;
  const solarKwhYr = Math.round(solarGhi * 65);
  const windKwhYr = Math.round((envData?.metrics?.annual_mean_wind_speed_ms ?? 4.6) * 8200);
  const energySavingsUsd = Math.round((solarKwhYr + windKwhYr) * 0.11);

  const co2AvoidedTons = Math.round((solarKwhYr + windKwhYr) * 0.00048);
  const carbonRevenueUsd = Math.round(co2AvoidedTons * 28);

  const biogasM3 = Math.round(residueTonnes * 310);
  const compostTonnes = Math.round(residueTonnes * 0.42);

  return (
    <div className="space-y-6 terra-page-enter">
      <div>
        <h2 className="text-lg font-black text-[#0B131E] dark:text-white">{pw.title}</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">{pw.subtitle}</p>
      </div>

      {/* Row 1: Solar/Wind Generation + Carbon Credits Revenue */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-500">
              <Sun className="w-4 h-4" />
              <span>{pw.powerTitle}</span>
            </div>
            <Link href="/modules/energy" className="text-xs font-bold text-emerald-500 hover:underline">
              →
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#0B131E] border border-amber-500/20">
              <span className="text-[10px] text-slate-400 block">{pw.solarGenLabel}</span>
              <span className="text-base font-black text-amber-500 mt-1 block" dir="ltr">
                {(solarKwhYr / 1000).toFixed(1)} MWh
              </span>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#0B131E] border border-sky-500/20">
              <span className="text-[10px] text-slate-400 block">{pw.windGenLabel}</span>
              <span className="text-base font-black text-sky-500 mt-1 block" dir="ltr">
                {(windKwhYr / 1000).toFixed(1)} MWh
              </span>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#0B131E] border border-emerald-500/20">
              <span className="text-[10px] text-slate-400 block">{pw.savingsLabel}</span>
              <span className="text-base font-black text-emerald-500 mt-1 block" dir="ltr">
                ${energySavingsUsd.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-500">
              <Flame className="w-4 h-4" />
              <span>{pw.carbonTitle}</span>
            </div>
            <Link href="/modules/carbon" className="text-xs font-bold text-emerald-500 hover:underline">
              →
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0B131E] border border-emerald-500/20">
              <span className="text-[11px] text-slate-400 block">{pw.co2AvoidedLabel}</span>
              <span className="text-2xl font-black text-emerald-500 mt-1 block" dir="ltr">
                {co2AvoidedTons} tCO₂e
              </span>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0B131E] border border-amber-500/20">
              <span className="text-[11px] text-slate-400 block">{pw.creditsRevLabel}</span>
              <span className="text-2xl font-black text-amber-500 mt-1 block" dir="ltr">
                ${carbonRevenueUsd.toLocaleString()}/yr
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Waste-to-Biogas Calculator + Digital Twin Scores */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-500">
            <Recycle className="w-4 h-4" />
            <span>{pw.wasteTitle}</span>
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-slate-600 dark:text-slate-300">{pw.residueTonnesLabel}</span>
              <span className="text-emerald-500" dir="ltr">{residueTonnes} t</span>
            </div>
            <input
              type="range"
              min={20}
              max={500}
              step={10}
              value={residueTonnes}
              onChange={(e) => setResidueTonnes(Number(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0B131E] border border-emerald-500/15">
              <span className="text-[11px] text-slate-400 block">{pw.biogasLabel}</span>
              <span className="text-lg font-black text-amber-500" dir="ltr">{biogasM3.toLocaleString()} m³</span>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0B131E] border border-emerald-500/15">
              <span className="text-[11px] text-slate-400 block">{pw.compostLabel}</span>
              <span className="text-lg font-black text-emerald-500" dir="ltr">{compostTonnes} t</span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-500">
              <Layers className="w-4 h-4" />
              <span>{pw.twinTitle}</span>
            </div>
            <Link href="/modules/digital-twin" className="text-xs font-bold text-emerald-500 hover:underline flex items-center gap-1">
              <span>{t.simpleSidebar.items.digitalTwin.label}</span>
              <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
            </Link>
          </div>

          <div className="space-y-3 text-xs">
            {[
              { label: pw.baselineScore, score: 48, color: 'bg-slate-400' },
              { label: pw.solarDripScore, score: 79, color: 'bg-amber-500' },
              { label: pw.circularScore, score: 94, color: 'bg-emerald-500' },
            ].map((row) => (
              <div key={row.label} className="space-y-1">
                <div className="flex justify-between font-bold">
                  <span className="text-[#0B131E] dark:text-slate-200">{row.label}</span>
                  <span className="text-emerald-500" dir="ltr">{row.score} / 100</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-[#0B131E] overflow-hidden">
                  <div className={`h-full rounded-full ${row.color}`} style={{ width: `${row.score}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
