'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAppStore } from '@/stores/appStore';
import { reportsApi } from '@/services/api';
import { getTranslation } from '@/localization/translations';
import {
  Satellite,
  Sparkles,
  FileText,
  Bot,
  ArrowRight,
  Loader2,
  Flame,
  Droplets,
  TrendingUp,
} from 'lucide-react';
import toast from 'react-hot-toast';

export const JudgeWorkspace: React.FC<{ envData?: any }> = ({ envData }) => {
  const { language, selectedLocation, sensorTelemetry, setSensorTelemetry } = useAppStore();
  const t = getTranslation(language);
  const jw = t.judgeWs;
  const [exporting, setExporting] = useState(false);

  const handleExportPdf = async () => {
    setExporting(true);
    try {
      const res = await reportsApi.generate({
        project_name: 'Toshka Desert Reclamation Showcase',
        location_data: envData || { location: selectedLocation, environmental_score: 88.5 },
        language,
      });
      toast.success(t.auditStrings.pdfSuccess);
      if (res.data?.filename) {
        window.open(reportsApi.downloadUrl(res.data.filename), '_blank');
      }
    } catch {
      toast.error(t.auditStrings.pdfFailed);
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="space-y-6 terra-page-enter">
      <div>
        <h2 className="text-lg font-black text-[#0B131E] dark:text-white">{jw.title}</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">{jw.subtitle}</p>
      </div>

      {/* 3-Stage Interactive Showcase Cockpit */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Stage 1: Satellite & Ground Truth */}
        <div className="bg-white dark:bg-[#111C2D] border border-emerald-500/25 rounded-2xl p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-500 text-[10px] font-black uppercase">
              {jw.stage1Badge}
            </span>
            <h3 className="text-base font-black text-[#0B131E] dark:text-white flex items-center gap-2">
              <Satellite className="w-4 h-4 text-emerald-500" />
              <span>{jw.stage1Title}</span>
            </h3>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#0B131E] border border-emerald-500/15">
                <span className="text-[10px] text-slate-400 block">{jw.ndviLabel}</span>
                <span className="text-lg font-black text-emerald-500" dir="ltr">0.42 → 0.74</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#0B131E] border border-amber-500/15">
                <span className="text-[10px] text-slate-400 block">{jw.sensorMoistureLabel}</span>
                <span className="text-lg font-black text-amber-500" dir="ltr">{sensorTelemetry.soilMoisturePct}%</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() =>
                  setSensorTelemetry({ preset: 'heatwave', soilMoisturePct: 20, ambientTempC: 44, salinityEcDsM: 2.5 })
                }
                className="flex-1 py-2 px-2.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-600 dark:text-amber-300 text-[11px] font-bold cursor-pointer"
              >
                {jw.triggerStressBtn}
              </button>
              <button
                type="button"
                onClick={() =>
                  setSensorTelemetry({ preset: 'normal', soilMoisturePct: 36, ambientTempC: 29, salinityEcDsM: 1.4 })
                }
                className="py-2 px-2.5 rounded-xl bg-slate-100 dark:bg-[#0B131E] text-slate-600 dark:text-slate-300 text-[11px] font-bold cursor-pointer"
              >
                {jw.resetNormalBtn}
              </button>
            </div>
          </div>

          <Link href="/map" className="text-xs font-bold text-emerald-500 hover:underline flex items-center gap-1">
            <span>{jw.openMapLink}</span>
            <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
          </Link>
        </div>

        {/* Stage 2: AI Optimization & Digital Twin */}
        <div className="bg-white dark:bg-[#111C2D] border border-emerald-500/25 rounded-2xl p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-500 text-[10px] font-black uppercase">
              {jw.stage2Badge}
            </span>
            <h3 className="text-base font-black text-[#0B131E] dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>{jw.stage2Title}</span>
            </h3>

            <div className="space-y-2.5 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#0B131E] flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-300">
                  <Droplets className="w-3.5 h-3.5 text-sky-500" />
                  <span>{jw.waterSavedLabel}</span>
                </span>
                <span className="font-black text-sky-500" dir="ltr">45%</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#0B131E] flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-300">
                  <Flame className="w-3.5 h-3.5 text-emerald-500" />
                  <span>{jw.co2ReducedLabel}</span>
                </span>
                <span className="font-black text-emerald-500" dir="ltr">184 t/yr</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#0B131E] flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-300">
                  <TrendingUp className="w-3.5 h-3.5 text-amber-500" />
                  <span>{jw.netRoiLabel}</span>
                </span>
                <span className="font-black text-amber-500" dir="ltr">24.8%</span>
              </div>
            </div>
          </div>

          <Link href="/studio" className="text-xs font-bold text-emerald-500 hover:underline flex items-center gap-1">
            <span>{jw.openStudioLink}</span>
            <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
          </Link>
        </div>

        {/* Stage 3: 1-Click Executive Impact Report & AI Summary */}
        <div className="bg-white dark:bg-[#111C2D] border border-amber-500/30 rounded-2xl p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-500 text-[10px] font-black uppercase">
              {jw.stage3Badge}
            </span>
            <h3 className="text-base font-black text-[#0B131E] dark:text-white flex items-center gap-2">
              <FileText className="w-4 h-4 text-emerald-500" />
              <span>{jw.stage3Title}</span>
            </h3>

            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={handleExportPdf}
                disabled={exporting}
                className="w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                {exporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileText className="w-4 h-4" />}
                <span>{jw.exportPdfBtn}</span>
              </button>

              <Link
                href="/modules/ai-assistant"
                className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2"
              >
                <Bot className="w-4 h-4" />
                <span>{jw.askAiSummaryBtn}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
