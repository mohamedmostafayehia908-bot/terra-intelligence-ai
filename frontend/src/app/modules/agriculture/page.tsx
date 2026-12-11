'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { DataQualityBadge } from '@/components/DataQualityBadge';
import { useAppStore } from '@/stores/appStore';
import { agricultureApi } from '@/services/api';
import { getTranslation } from '@/localization/translations';
import { localizeBackendText } from '@/localization/backend_i18n';
import { CROPS_CATALOG, getLocalizedCropName } from '@/data/crops_catalog';
import { Sprout, CheckCircle2, AlertCircle, Droplets, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AgricultureModulePage() {
  const { selectedLocation, language } = useAppStore();
  const t = getTranslation(language);
  const agri = t.agricultureModule;
  const [loading, setLoading] = useState(true);
  const [soilPh, setSoilPh] = useState<number>(6.8);
  const [hasIrrigation, setHasIrrigation] = useState<boolean>(true);
  const [results, setResults] = useState<any>(null);

  const evaluateCrops = async () => {
    if (!selectedLocation) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const res = await agricultureApi.analyze({
        latitude: selectedLocation.latitude,
        longitude: selectedLocation.longitude,
        soil_ph: soilPh,
        irrigation_available: hasIrrigation,
      });
      setResults(res.data);
    } catch {
      toast.error(t.common.error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    evaluateCrops();
  }, [selectedLocation, soilPh, hasIrrigation]);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-dark-bg">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <TopBar />

        <main className="p-6 space-y-6 flex-1 max-w-7xl mx-auto w-full">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Sprout className="w-5 h-5 text-emerald-600" />
                {agri?.title || 'Agricultural Intelligence & Crop Suitability'}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {agri?.subtitle || 'Scientific boundary evaluation of 40 global crops against localized thermal, hydrologic, and soil pH constraints.'}
              </p>
            </div>

            <Link
              href="/crops"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-sm transition-colors"
            >
              <span>{agri?.openCropExplorer || 'Open Global Crop Explorer'}</span>
              <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
            </Link>
          </div>

          {/* User Agronomic Inputs Bar */}
          <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-4 shadow-sm flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2 text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300">{agri?.soilPh || 'Soil pH'}:</span>
              <input
                type="number"
                step="0.1"
                min="4.5"
                max="9.0"
                value={soilPh}
                onChange={(e) => setSoilPh(Number(e.target.value))}
                className="w-16 px-2 py-1 bg-slate-100 dark:bg-dark-surface border border-slate-300 dark:border-slate-700 rounded-md font-mono text-xs font-bold"
              />
            </div>

            <div className="flex items-center gap-2 text-xs">
              <label className="flex items-center gap-2 cursor-pointer font-semibold text-slate-700 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={hasIrrigation}
                  onChange={(e) => setHasIrrigation(e.target.checked)}
                  className="rounded text-emerald-600 focus:ring-emerald-500 w-4 h-4"
                />
                <span>{agri?.irrigationAvail || 'Irrigation Infrastructure Available'}</span>
              </label>
            </div>

            <div className="ml-auto rtl:ml-0 rtl:mr-auto">
              <DataQualityBadge status={t.common.observedLabel} source="FAO Ecocrop / NASA Climatology" />
            </div>
          </div>

          {/* Recommended Crops Table */}
          <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl overflow-hidden shadow-sm">
            <div className="p-4 border-b border-slate-200 dark:border-dark-border flex items-center justify-between">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                {agri?.rankingsTitle || 'Crop Suitability Rankings for Location'}
              </h3>
              <span className="text-xs text-slate-500">
                FAO Ecocrop ({results?.all_evaluated_crops?.length || 0})
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-start text-xs">
                <thead className="bg-slate-50 dark:bg-dark-surface text-slate-500 dark:text-slate-400 font-semibold border-b border-slate-200 dark:border-dark-border">
                  <tr>
                    <th className="py-3 px-4">{t.crops.category} / {t.nav.crops}</th>
                    <th className="py-3 px-4">{t.crops.category}</th>
                    <th className="py-3 px-4">{agri?.score || 'Score'}</th>
                    <th className="py-3 px-4">{t.crops.suitability}</th>
                    <th className="py-3 px-4">{t.crops.growthDays}</th>
                    <th className="py-3 px-4">{t.crops.whyExplanation}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {results?.all_evaluated_crops?.map((crop: any, idx: number) => {
                    const isHigh = crop.suitability_score >= 80;
                    const isMed = crop.suitability_score >= 60 && crop.suitability_score < 80;
                    return (
                      <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-dark-surface/50 transition-colors">
                        <td className="py-3 px-4">
                          <span className="font-bold text-slate-900 dark:text-white block">
                            {(() => {
                              const found = CROPS_CATALOG.find((c) => c.name === crop.name || c.scientific_name === crop.scientific_name);
                              return found ? getLocalizedCropName(found, language) : crop.name;
                            })()}
                          </span>
                          <span className="text-[11px] text-slate-400 italic">
                            {crop.scientific_name}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-dark-surface text-slate-600 dark:text-slate-300 text-[10px] font-semibold">
                            {crop.category}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <span className="font-bold font-mono text-sm">
                              {crop.suitability_score}
                            </span>
                            <div className="w-16 h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  isHigh ? 'bg-emerald-500' : isMed ? 'bg-amber-500' : 'bg-red-500'
                                }`}
                                style={{ width: `${crop.suitability_score}%` }}
                              />
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 font-semibold">
                          <span
                            className={
                              isHigh
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : isMed
                                ? 'text-amber-600 dark:text-amber-400'
                                : 'text-red-500'
                            }
                          >
                            {localizeBackendText(crop.suitability_level, language)}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-slate-600 dark:text-slate-300">
                          {crop.growing_days}
                        </td>
                        <td className="py-3 px-4 max-w-xs">
                          {crop.limiting_factors.length > 0 ? (
                            <span className="text-red-600 dark:text-red-400 flex items-center gap-1 text-[11px]">
                              <AlertCircle className="w-3 h-3 flex-shrink-0" />
                              <span className="truncate">{localizeBackendText(crop.limiting_factors[0], language)}</span>
                            </span>
                          ) : (
                            <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1 text-[11px]">
                              <CheckCircle2 className="w-3 h-3 flex-shrink-0" />
                              <span className="truncate">{t.modulesExtra.optimalThermalMatch}</span>
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
