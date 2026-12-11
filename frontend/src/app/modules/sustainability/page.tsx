'use client';

import React, { useEffect, useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { StatCard } from '@/components/StatCard';
import { DataQualityBadge } from '@/components/DataQualityBadge';
import { useAppStore } from '@/stores/appStore';
import { sustainabilityApi, reportsApi } from '@/services/api';
import { getTranslation } from '@/localization/translations';
import { localizeBackendText } from '@/localization/backend_i18n';
import { SustainabilityPlan } from '@/types';
import {
  Leaf,
  Sun,
  Sprout,
  Droplets,
  ShieldCheck,
  Flame,
  FileDown,
  CheckCircle2,
  Calendar,
  Loader2,
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function SustainabilityPlannerPage() {
  const { selectedLocation, language } = useAppStore();
  const t = getTranslation(language);
  const em = t.extraModules;
  const [loading, setLoading] = useState(true);
  const [generatingPdf, setGeneratingPdf] = useState(false);
  const [plan, setPlan] = useState<SustainabilityPlan | null>(null);

  const fetchPlan = async () => {
    if (!selectedLocation) return;
    setLoading(true);
    try {
      const res = await sustainabilityApi.generate({
        latitude: selectedLocation.latitude,
        longitude: selectedLocation.longitude,
        available_area_ha: 15.0,
        energy_demand_kwh_yr: 80000.0,
      });
      setPlan(res.data);
    } catch {
      toast.error(t.auditStrings.planFailed);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlan();
  }, [selectedLocation]);

  const handleExportPDF = async () => {
    if (!plan) return;
    setGeneratingPdf(true);
    try {
      const res = await reportsApi.generate({
        project_name: selectedLocation?.display_name?.split(',')[0] || 'Site Project',
        location_data: {
          location: selectedLocation,
          metrics: {
            annual_mean_temperature_c: 21.0,
            annual_precipitation_mm: 360,
            annual_solar_radiation_kwh_m2: 1950,
            annual_mean_wind_speed_ms: 4.2,
          },
          climate_classification: {
            code: 'Csa',
            description: 'Subtropical Mediterranean',
          },
          environmental_score: plan.sustainability_index,
        },
        plan_data: plan,
        language,
      });

      const filename = res.data.filename;
      toast.success(t.auditStrings.pdfSuccess);
      // Open download in new tab
      window.open(reportsApi.downloadUrl(filename), '_blank');
    } catch {
      toast.error(t.auditStrings.pdfFailed);
    } finally {
      setGeneratingPdf(false);
    }
  };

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
                <Leaf className="w-5 h-5 text-emerald-600" />
                {em.sustainabilityTitle}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {em.sustainabilitySubtitle}
              </p>
            </div>

            <button
              onClick={handleExportPDF}
              disabled={generatingPdf || !plan}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md transition-all disabled:opacity-50"
            >
              {generatingPdf ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{em.buildingPdf}</span>
                </>
              ) : (
                <>
                  <FileDown className="w-4 h-4" />
                  <span>{em.exportMasterPdf}</span>
                </>
              )}
            </button>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center p-20 text-slate-400">
              <Loader2 className="w-8 h-8 animate-spin text-emerald-600 mb-2" />
              <p className="text-xs font-semibold">{t.modulesExtra.synthesizingModels}</p>
            </div>
          ) : (
            <>
              {/* Executive Summary Card */}
              <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    {t.modules.sustainability}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-slate-500">{t.modulesExtra.planViabilityIndex}</span>
                    <span className="px-3 py-1 rounded-full text-xs font-black bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      {plan?.sustainability_index || '86.4'} / 100
                    </span>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {plan?.executive_summary}
                </p>
              </div>

              {/* 4 Pillars Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-5 shadow-sm space-y-2">
                  <div className="flex items-center gap-2 text-amber-500 font-bold text-xs uppercase">
                    <Sun className="w-4 h-4" />
                    <span>{t.modulesExtra.cleanEnergyLabel}</span>
                  </div>
                  <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
                    {plan?.pillars?.renewable_energy?.recommended_system}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {t.energy.annualYield}: {plan?.pillars?.renewable_energy?.annual_generation_mwh} MWh/yr
                  </p>
                </div>

                <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-5 shadow-sm space-y-2">
                  <div className="flex items-center gap-2 text-emerald-500 font-bold text-xs uppercase">
                    <Sprout className="w-4 h-4" />
                    <span>{t.modulesExtra.agricultureLabel}</span>
                  </div>
                  <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
                    {plan?.pillars?.agriculture?.primary_crop}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {t.crops.suitability}: {plan?.pillars?.agriculture?.crop_suitability_score}/100
                  </p>
                </div>

                <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-5 shadow-sm space-y-2">
                  <div className="flex items-center gap-2 text-blue-500 font-bold text-xs uppercase">
                    <Droplets className="w-4 h-4" />
                    <span>{t.modulesExtra.waterConservationLabel}</span>
                  </div>
                  <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
                    {plan?.pillars?.water_and_irrigation?.method}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {plan?.pillars?.water_and_irrigation?.water_conserved_vs_flood_pct}
                  </p>
                </div>

                <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-5 shadow-sm space-y-2">
                  <div className="flex items-center gap-2 text-red-500 font-bold text-xs uppercase">
                    <Flame className="w-4 h-4" />
                    <span>{t.modulesExtra.carbonAbatementLabel}</span>
                  </div>
                  <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
                    {plan?.pillars?.carbon_footprint?.offset_potential_tco2e} t CO2e/yr
                  </h4>
                  <p className="text-xs text-slate-500">
                    {t.plannerWs.co2AvoidedLabel}
                  </p>
                </div>
              </div>

              {/* Implementation Roadmap */}
              <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <Calendar className="w-4 h-4 text-emerald-600" />
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                    {t.plannerPage.step5Title}
                  </h3>
                </div>

                <div className="space-y-4">
                  {plan?.implementation_stages?.map((stage, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-slate-50 dark:bg-dark-surface border border-slate-200 dark:border-dark-border"
                    >
                      <span className="font-extrabold text-xs text-emerald-600 dark:text-emerald-400 block mb-1">
                        {localizeBackendText(stage.phase, language)}
                      </span>
                      <ul className="space-y-1 mb-2">
                        {stage.actions.map((act, aIdx) => (
                          <li key={aIdx} className="text-xs text-slate-600 dark:text-slate-300 flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                            <span>{localizeBackendText(act, language)}</span>
                          </li>
                        ))}
                      </ul>
                      <span className="text-[11px] font-semibold text-slate-500 italic block">
                        {localizeBackendText(stage.milestone, language)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
