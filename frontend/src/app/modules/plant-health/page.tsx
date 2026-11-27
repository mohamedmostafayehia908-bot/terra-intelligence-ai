'use client';

import React, { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { DataQualityBadge } from '@/components/DataQualityBadge';
import { plantHealthApi } from '@/services/api';
import { useAppStore } from '@/stores/appStore';
import { getTranslation } from '@/localization/translations';
import { PlantHealthResult } from '@/types';
import {
  UploadCloud,
  CheckCircle2,
  AlertTriangle,
  HeartPulse,
  Leaf,
  Loader2,
  ShieldAlert,
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function PlantHealthPage() {
  const { language } = useAppStore();
  const t = getTranslation(language);
  const em = t.extraModules;
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PlantHealthResult | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0];
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
      setResult(null);
    }
  };

  const handleUploadAndAnalyze = async () => {
    if (!file) {
      toast.error('Please select an image file first');
      return;
    }
    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await plantHealthApi.analyzeImage(formData);
      setResult(res.data);
      toast.success('Foliar diagnostic complete');
    } catch (err: any) {
      toast.error(err.response?.data?.detail || 'Analysis failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-dark-bg">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <TopBar />

        <main className="p-6 space-y-6 flex-1 max-w-5xl mx-auto w-full">
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <HeartPulse className="w-5 h-5 text-emerald-600" />
              {em.plantHealthTitle}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {em.plantHealthSubtitle}
            </p>
          </div>

          {/* Upload Zone */}
          <div className="bg-white dark:bg-dark-card border-2 border-dashed border-slate-300 dark:border-dark-border rounded-2xl p-8 flex flex-col items-center justify-center text-center shadow-sm hover:border-emerald-500 transition-colors">
            <UploadCloud className="w-12 h-12 text-slate-400 mb-3" />
            <h3 className="font-bold text-sm text-slate-800 dark:text-slate-200">
              {em.dropzoneTitle}
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              {em.dropzoneSubtitle}
            </p>

            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              className="mt-4 block text-xs file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100 dark:file:bg-emerald-950/60 dark:file:text-emerald-300 cursor-pointer"
            />

            {preview && (
              <div className="mt-6 flex flex-col items-center">
                <img
                  src={preview}
                  alt="Leaf specimen"
                  className="w-48 h-48 object-cover rounded-xl border border-slate-300 dark:border-dark-border shadow-md"
                />
                <button
                  onClick={handleUploadAndAnalyze}
                  disabled={loading}
                  className="mt-4 flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md disabled:opacity-50 transition-all"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{em.analyzingLeaf}</span>
                    </>
                  ) : (
                    <>
                      <Leaf className="w-4 h-4" />
                      <span>{em.analyzeLeafBtn}</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Diagnostic Results Display */}
          {result && (
            <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-dark-border pb-4">
                <div>
                  <span className="text-xs uppercase font-bold text-emerald-600 dark:text-emerald-400">
                    Diagnostic Finding
                  </span>
                  <h2 className="text-lg font-black text-slate-900 dark:text-white mt-0.5">
                    {result.condition_detected}
                  </h2>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold text-slate-500">{t.modulesExtra.confidenceLabel}</span>
                  <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    {Math.round(result.confidence_score * 100)}%
                  </span>
                </div>
              </div>

              {/* Spectral metrics */}
              {result.spectral_metrics && (
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="p-3 rounded-xl bg-green-50 dark:bg-green-950/40 border border-green-200 dark:border-green-800">
                    <span className="text-[11px] text-green-700 dark:text-green-300 font-bold block">
                      Healthy Green Cover
                    </span>
                    <span className="text-base font-extrabold text-green-900 dark:text-green-100">
                      {result.spectral_metrics.healthy_green_pct}%
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800">
                    <span className="text-[11px] text-amber-700 dark:text-amber-300 font-bold block">
                      Chlorosis Yellowing
                    </span>
                    <span className="text-base font-extrabold text-amber-900 dark:text-amber-100">
                      {result.spectral_metrics.chlorosis_yellow_pct}%
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800">
                    <span className="text-[11px] text-red-700 dark:text-red-300 font-bold block">
                      Necrotic Lesions
                    </span>
                    <span className="text-base font-extrabold text-red-900 dark:text-red-100">
                      {result.spectral_metrics.necrosis_brown_pct}%
                    </span>
                  </div>
                </div>
              )}

              {/* Symptoms & Recommendations */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                    Observed Foliar Symptoms
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                    {result.symptoms.map((s, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                    Agronomic Management Recommendations
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                    {result.management_recommendations.map((r, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Leaf className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Mandatory Scientific Disclaimer */}
              <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <p className="leading-relaxed">{result.scientific_disclaimer}</p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
