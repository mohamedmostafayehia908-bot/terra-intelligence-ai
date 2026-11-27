'use client';

import React, { useEffect, useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { StatCard } from '@/components/StatCard';
import { DataQualityBadge } from '@/components/DataQualityBadge';
import { useAppStore } from '@/stores/appStore';
import { irrigationApi } from '@/services/api';
import { getTranslation } from '@/localization/translations';
import { Droplets, CheckCircle2, TrendingDown, Layers } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import toast from 'react-hot-toast';

export default function IrrigationModulePage() {
  const { selectedLocation, language } = useAppStore();
  const t = getTranslation(language);
  const irr = t.irrigationModule;
  const [method, setMethod] = useState<'drip' | 'sprinkler' | 'furrow'>('drip');
  const [crop, setCrop] = useState<string>('Wheat');
  const [areaHa, setAreaHa] = useState<number>(15.0);
  const [loading, setLoading] = useState(true);
  const [scheduleData, setScheduleData] = useState<any>(null);

  const calculateIrrigation = async () => {
    setLoading(true);
    try {
      const res = await irrigationApi.analyze({
        crop_name: crop,
        kc_mid: crop === 'Wheat' ? 1.15 : crop === 'Maize' ? 1.20 : 1.10,
        irrigation_method: method,
        area_hectares: areaHa,
        annual_et0_daily_mean: 4.3,
      });
      setScheduleData(res.data);
    } catch {
      toast.error(t.common.error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    calculateIrrigation();
  }, [method, crop, areaHa]);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-dark-bg">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <TopBar />

        <main className="p-6 space-y-6 flex-1 max-w-7xl mx-auto w-full">
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Droplets className="w-5 h-5 text-blue-500" />
              {irr?.title || 'Smart Irrigation Intelligence (FAO-56 Penman-Monteith)'}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {irr?.subtitle || 'Standardized reference evapotranspiration (ET₀) and crop coefficient (Kc) scheduling to eliminate over-irrigation.'}
            </p>
          </div>

          {/* Controls Bar */}
          <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-4 shadow-sm flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2 text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300">{irr?.targetCrop || 'Target Crop'}:</span>
              <select
                value={crop}
                onChange={(e) => setCrop(e.target.value)}
                className="px-2.5 py-1.5 bg-slate-100 dark:bg-dark-surface border border-slate-300 dark:border-slate-700 rounded-lg text-xs font-semibold"
              >
                <option value="Wheat">{t.modulesExtra.cropWheat}</option>
                <option value="Maize">{t.modulesExtra.cropMaize}</option>
                <option value="Potato">{t.modulesExtra.cropPotato}</option>
                <option value="Tomato">{t.modulesExtra.cropTomato}</option>
                <option value="Soybean">{t.modulesExtra.cropSoybean}</option>
                <option value="Olive">{t.modulesExtra.cropOlive}</option>
              </select>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300">{irr?.method || 'Method'}:</span>
              <select
                value={method}
                onChange={(e) => setMethod(e.target.value as any)}
                className="px-2.5 py-1.5 bg-slate-100 dark:bg-dark-surface border border-slate-300 dark:border-slate-700 rounded-lg text-xs font-semibold"
              >
                <option value="drip">{irr?.methodDrip || 'Precision Drip (90% Efficiency)'}</option>
                <option value="sprinkler">{irr?.methodSprinkler || 'Sprinkler / Pivot (75% Efficiency)'}</option>
                <option value="furrow">{irr?.methodFurrow || 'Surface Furrow (55% Efficiency)'}</option>
              </select>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300">{irr?.fieldSize || 'Field Size'}:</span>
              <input
                type="number"
                min="1"
                max="1000"
                value={areaHa}
                onChange={(e) => setAreaHa(Number(e.target.value))}
                className="w-16 px-2 py-1 bg-slate-100 dark:bg-dark-surface border border-slate-300 dark:border-slate-700 rounded-md font-mono text-xs font-bold"
              />
              <span className="text-slate-500">{irr?.hectares || 'Hectares'}</span>
            </div>

            <div className="ml-auto rtl:ml-0 rtl:mr-auto">
              <DataQualityBadge status={t.common.simulatedLabel} source="FAO-56 Irrigation Paper" />
            </div>
          </div>

          {/* Key Metric Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard
              label={irr?.efficiency || 'Application Efficiency'}
              value={scheduleData?.system_application_efficiency_pct || '90'}
              unit="%"
              icon={CheckCircle2}
              color="emerald"
              subtext={`${method.toUpperCase()}`}
            />
            <StatCard
              label={irr?.annualWater || 'Annual Gross Water'}
              value={scheduleData?.total_annual_gross_water_m3?.toLocaleString() || '65,000'}
              unit="m³"
              icon={Droplets}
              color="blue"
              subtext={`${areaHa} ha • ${crop}`}
            />
            <StatCard
              label={irr?.waterSaved || 'Water Conserved'}
              value={scheduleData?.water_savings_vs_traditional_flood_pct || '44.4'}
              unit="%"
              icon={TrendingDown}
              color="emerald"
              subtext="FAO-56 Baseline"
            />
          </div>

          {/* Monthly Schedule Chart */}
          <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-4">
              {irr?.chartTitle || 'Monthly Gross Irrigation Volume Demand (m³)'}
            </h3>
            <div className="h-64 w-full" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={scheduleData?.monthly_schedule || []}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="gross_volume_m3" name="Gross Water (m³)" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
