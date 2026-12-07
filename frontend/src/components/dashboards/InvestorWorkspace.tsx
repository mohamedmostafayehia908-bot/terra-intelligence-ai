'use client';

import React, { useState } from 'react';
import { useAppStore } from '@/stores/appStore';
import { reportsApi } from '@/services/api';
import { getTranslation } from '@/localization/translations';
import {
  TrendingUp,
  DollarSign,
  AlertTriangle,
  FileText,
  Loader2,
  ShieldCheck,
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import toast from 'react-hot-toast';

export const InvestorWorkspace: React.FC<{ envData?: any }> = ({ envData }) => {
  const { language, selectedLocation } = useAppStore();
  const t = getTranslation(language);
  const iw = t.investorWs;

  const [areaHa, setAreaHa] = useState(25);
  const [downloadingPdf, setDownloadingPdf] = useState(false);

  const readinessScore = Math.round(envData?.environmental_score ?? 86);
  const capex = Math.round(areaHa * 4200);
  const opex = Math.round(areaHa * 780);
  const annualRevenue = Math.round(areaHa * 2450);
  const netProfit = Math.max(1000, annualRevenue - opex);
  const paybackYears = (capex / netProfit).toFixed(1);

  const scenarioData = [
    { name: iw.scenarioBasic, profitK: Math.round((netProfit * 0.6) / 1000) },
    { name: iw.scenarioBalanced, profitK: Math.round(netProfit / 1000) },
    { name: iw.scenarioSmart, profitK: Math.round((netProfit * 1.42) / 1000) },
  ];

  const handleDownloadPdf = async () => {
    setDownloadingPdf(true);
    try {
      const res = await reportsApi.generate({
        project_name: selectedLocation?.display_name?.split(',')[0] || 'Terra Investment',
        location_data: envData || { location: selectedLocation, environmental_score: readinessScore },
        language,
      });
      toast.success(t.auditStrings.pdfSuccess);
      if (res.data?.filename) {
        window.open(reportsApi.downloadUrl(res.data.filename), '_blank');
      }
    } catch {
      toast.error(t.auditStrings.pdfFailed);
    } finally {
      setDownloadingPdf(false);
    }
  };

  return (
    <div className="space-y-6 terra-page-enter">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-black text-[#0B131E] dark:text-white">{iw.title}</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">{iw.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={handleDownloadPdf}
          disabled={downloadingPdf}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs cursor-pointer disabled:opacity-60 transition-colors shrink-0"
        >
          {downloadingPdf ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileText className="w-4 h-4" />}
          <span>{iw.downloadPdfBtn}</span>
        </button>
      </div>

      {/* Row 1: Readiness Score + Climate Risk Alert */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 rounded-2xl p-6 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-500">
              <ShieldCheck className="w-4 h-4" />
              <span>{iw.readinessTitle}</span>
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-black text-[#0B131E] dark:text-white" dir="ltr">{readinessScore}</span>
              <span className="text-xs font-bold text-emerald-500">{iw.readinessOutOf}</span>
            </div>
          </div>
          <TrendingUp className="w-10 h-10 text-emerald-500/40" />
        </div>

        <div className="bg-white dark:bg-[#111C2D] border border-amber-500/30 rounded-2xl p-6 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-500">
              <AlertTriangle className="w-4 h-4" />
              <span>{iw.riskTitle}</span>
            </div>
            <p className="text-sm font-bold text-[#0B131E] dark:text-white mt-2">{iw.riskLowMod}</p>
          </div>
        </div>
      </div>

      {/* Row 2: Live CAPEX/OPEX/Payback Calculator + 3-Scenario Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 rounded-2xl p-6 space-y-5">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-500">
            <DollarSign className="w-4 h-4" />
            <span>{iw.calcTitle}</span>
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-slate-600 dark:text-slate-300">{iw.areaHaLabel}</span>
              <span className="text-emerald-500" dir="ltr">{areaHa} ha</span>
            </div>
            <input
              type="range"
              min={5}
              max={250}
              step={5}
              value={areaHa}
              onChange={(e) => setAreaHa(Number(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/15">
              <span className="text-[11px] text-slate-400 block">{iw.capexLabel}</span>
              <span className="text-lg font-black text-[#0B131E] dark:text-white" dir="ltr">${capex.toLocaleString()}</span>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/15">
              <span className="text-[11px] text-slate-400 block">{iw.opexLabel}</span>
              <span className="text-lg font-black text-slate-600 dark:text-slate-300" dir="ltr">${opex.toLocaleString()}</span>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/15">
              <span className="text-[11px] text-slate-400 block">{iw.netProfitLabel}</span>
              <span className="text-lg font-black text-emerald-500" dir="ltr">${netProfit.toLocaleString()}</span>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-amber-500/20">
              <span className="text-[11px] text-slate-400 block">{iw.paybackLabel}</span>
              <span className="text-lg font-black text-amber-500" dir="ltr">{paybackYears} {iw.yearsUnit}</span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 rounded-2xl p-6 space-y-4">
          <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-500">
            {iw.scenariosTitle}
          </div>
          <div className="h-56 w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={scenarioData}>
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <Tooltip />
                <Bar dataKey="profitK" fill="#10b981" radius={[8, 8, 0, 0]} isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
