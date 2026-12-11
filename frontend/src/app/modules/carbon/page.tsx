'use client';

import React, { useEffect, useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { StatCard } from '@/components/StatCard';
import { DataQualityBadge } from '@/components/DataQualityBadge';
import { useAppStore } from '@/stores/appStore';
import { carbonApi } from '@/services/api';
import { getTranslation } from '@/localization/translations';
import { localizeBackendText } from '@/localization/backend_i18n';
import { Flame, Leaf, Zap, CheckCircle2, TrendingDown } from 'lucide-react';
import toast from 'react-hot-toast';

export default function CarbonModulePage() {
  const { language } = useAppStore();
  const t = getTranslation(language);
  const carb = t.carbonModule;
  const [electricityKwh, setElectricityKwh] = useState(60000);
  const [solarOffsetKwh, setSolarOffsetKwh] = useState(40000);
  const [dieselLiters, setDieselLiters] = useState(2500);
  const [nitrogenKg, setNitrogenKg] = useState(1200);
  const [data, setData] = useState<any>(null);

  const calculateCarbon = async () => {
    try {
      const res = await carbonApi.estimate({
        annual_electricity_kwh: electricityKwh,
        renewable_electricity_kwh: solarOffsetKwh,
        diesel_liters: dieselLiters,
        nitrogen_fertilizer_kg: nitrogenKg,
        agricultural_area_ha: 20.0,
        crop_type: 'Wheat',
      });
      setData(res.data);
    } catch {
      toast.error(t.common.error);
    }
  };

  useEffect(() => {
    calculateCarbon();
  }, [electricityKwh, solarOffsetKwh, dieselLiters, nitrogenKg]);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-dark-bg">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <TopBar />

        <main className="p-6 space-y-6 flex-1 max-w-7xl mx-auto w-full">
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Flame className="w-5 h-5 text-red-500" />
              {carb?.title || 'Carbon Footprint Intelligence (IPCC AR6 & GHG Protocol)'}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {carb?.subtitle || 'Scope 1 and Scope 2 greenhouse gas emissions accounting and clean renewable displacement modeling.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard
              label={carb?.netGhg || 'Net GHG Emissions'}
              value={data?.total_emissions_tco2e || '24.2'}
              unit="t CO2e/yr"
              icon={Flame}
              color="amber"
              subtext="Scope 1 & Scope 2"
            />
            <StatCard
              label={carb?.carbonIntensity || 'Carbon Intensity'}
              value={data?.carbon_intensity_per_hectare || '1.21'}
              unit="t CO2e / ha"
              icon={TrendingDown}
              color="emerald"
              subtext="GHG Protocol"
            />
            <StatCard
              label={carb?.renewableOffset || 'Primary Renewable Offset'}
              value={data?.reduction_opportunities?.[0]?.annual_avoidance_tco2e || '26.0'}
              unit="t CO2e"
              icon={Leaf}
              color="emerald"
              subtext="Solar PV"
            />
          </div>

          {/* Abatement Opportunities List */}
          <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-4">
              {carb?.interventionsTitle || 'Identified Carbon Abatement Interventions'}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {data?.reduction_opportunities?.map((opp: any, idx: number) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-50 dark:bg-dark-surface border border-slate-200 dark:border-slate-800 space-y-2">
                  <span className="font-extrabold text-xs text-emerald-600 dark:text-emerald-400 block">
                    {localizeBackendText(opp.intervention, language)}
                  </span>
                  <span className="text-xl font-black text-slate-900 dark:text-white block font-mono" dir="ltr">
                    -{opp.annual_avoidance_tco2e} t CO2e/yr
                  </span>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {localizeBackendText(opp.method, language)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
