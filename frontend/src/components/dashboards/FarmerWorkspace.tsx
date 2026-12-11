'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAppStore } from '@/stores/appStore';
import { agricultureApi } from '@/services/api';
import { getTranslation } from '@/localization/translations';
import { VirtualSoilSensorTwin } from './VirtualSoilSensorTwin';
import {
  Droplets,
  Power,
  HeartPulse,
  Sprout,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Waves,
} from 'lucide-react';

export const FarmerWorkspace: React.FC<{ envData?: any }> = ({ envData }) => {
  const { language, selectedLocation, sensorTelemetry, setSensorTelemetry } = useAppStore();
  const t = getTranslation(language);
  const fw = t.farmerWs;

  const [quickScan, setQuickScan] = useState<'healthy' | 'blight' | null>(null);
  const [crops, setCrops] = useState<Array<{ name: string; score: number }>>([
    { name: 'Date Palm', score: 94 },
    { name: 'Olive', score: 89 },
    { name: 'Wheat (Drip)', score: 84 },
  ]);

  useEffect(() => {
    if (!selectedLocation) return;
    agricultureApi
      .analyze({ latitude: selectedLocation.latitude, longitude: selectedLocation.longitude })
      .then((res) => {
        const list = res.data?.recommended_crops;
        if (Array.isArray(list) && list.length > 0) {
          setCrops(
            list.slice(0, 3).map((c: any) => ({
              name: c.crop_name || c.name || 'Crop',
              score: Math.round(c.suitability_score ?? 85),
            }))
          );
        }
      })
      .catch(() => {});
  }, [selectedLocation]);

  const tempC = envData?.metrics?.annual_mean_temperature_c ?? sensorTelemetry.ambientTempC;
  const et0 = Math.max(2.5, 2.2 + Math.max(0, tempC - 18) * 0.24);
  const litersTodayHa = Math.round(et0 * 10000 * 0.72); // drip efficiency factor

  const toggleDryWet = () => {
    const isDry = sensorTelemetry.soilMoisturePct < sensorTelemetry.cropThresholdPct;
    setSensorTelemetry({
      soilMoisturePct: isDry ? 38 : 20,
      preset: isDry ? 'normal' : 'heatwave',
    });
  };

  return (
    <div className="space-y-6 terra-page-enter">
      <div>
        <h2 className="text-lg font-black text-[#0B131E] dark:text-white">{fw.title}</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">{fw.subtitle}</p>
      </div>

      {/* Row 1: Live Soil Moisture & Salinity + FAO-56 Watering Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              <Waves className="w-4 h-4" />
              <span>{fw.soilCardTitle}</span>
            </div>
            <button
              type="button"
              onClick={toggleDryWet}
              className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-[#16243A] hover:bg-emerald-500/20 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer transition-colors"
            >
              {fw.toggleValveBtn}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/20">
              <span className="text-[11px] text-slate-400 block">{t.iotModule.soilMoistureLabel}</span>
              <span className="text-3xl font-black text-emerald-500 mt-1 block" dir="ltr">
                {sensorTelemetry.soilMoisturePct}%
              </span>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-amber-500/20">
              <span className="text-[11px] text-slate-400 block">{t.iotModule.salinityLabel}</span>
              <span className="text-3xl font-black text-amber-500 mt-1 block" dir="ltr">
                {sensorTelemetry.salinityEcDsM.toFixed(1)} dS/m
              </span>
            </div>
          </div>

          <div
            className={`p-3.5 rounded-xl border flex items-center justify-between ${
              sensorTelemetry.autoIrrigationOn
                ? 'bg-emerald-500/15 border-emerald-500 text-emerald-700 dark:text-emerald-300'
                : 'bg-slate-50 dark:bg-[#0B131E] border-slate-200 dark:border-emerald-500/15 text-slate-600 dark:text-slate-300'
            }`}
          >
            <div className="flex items-center gap-2 text-xs font-bold">
              <Power className="w-4 h-4" />
              <span>{fw.autoValveLabel}:</span>
              <span className="font-black">
                {sensorTelemetry.autoIrrigationOn ? t.iotModule.valveOn : t.iotModule.valveOff}
              </span>
            </div>
            <Link href="/modules/iot-telemetry" className="text-xs font-bold text-emerald-500 hover:underline">
              →
            </Link>
          </div>
        </div>

        {/* Today's Watering Schedule (FAO-56) */}
        <div className="bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 rounded-2xl p-6 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-sky-500">
              <Droplets className="w-4 h-4" />
              <span>{fw.wateringTitle}</span>
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-4xl font-black text-[#0B131E] dark:text-white" dir="ltr">
                {litersTodayHa.toLocaleString()}
              </span>
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">{fw.litersToday}</span>
            </div>
            <p className="text-xs text-emerald-500 font-semibold mt-2">{fw.nextCycle}</p>
          </div>

          <Link
            href="/modules/irrigation"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-500 hover:underline"
          >
            <span>{t.simpleSidebar.items.wateringSchedule.label}</span>
            <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
          </Link>
        </div>
      </div>

      {/* Row 2: 1-Click Leaf Disease Scanner + Top 3 Recommended Crops */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-500">
              <HeartPulse className="w-4 h-4" />
              <span>{fw.leafScanTitle}</span>
            </div>
            <Link href="/modules/plant-health" className="text-xs font-bold text-emerald-500 hover:underline">
              {fw.openFullScanner}
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setQuickScan('healthy')}
              className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 hover:border-emerald-400 text-xs font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-2 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{fw.scanHealthyBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => setQuickScan('blight')}
              className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 hover:border-rose-400 text-xs font-bold text-rose-600 dark:text-rose-300 flex items-center gap-2 cursor-pointer"
            >
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{fw.scanBlightBtn}</span>
            </button>
          </div>

          {quickScan && (
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/20 text-xs space-y-1">
              <div className="font-black text-[#0B131E] dark:text-white">
                {quickScan === 'healthy' ? t.plantHealthUpgrade.sampleHealthy : t.plantHealthUpgrade.sampleBlight} (
                {quickScan === 'healthy' ? '92%' : '87%'})
              </div>
              <div className="text-slate-500 dark:text-slate-400">
                {t.plantHealthUpgrade.severityLabel}:{' '}
                <span className="font-bold text-amber-500">
                  {quickScan === 'healthy' ? t.plantHealthUpgrade.severityLow : t.plantHealthUpgrade.severityModerate}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Top 3 Recommended Crops */}
        <div className="bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-500">
              <Sprout className="w-4 h-4" />
              <span>{fw.topCropsTitle}</span>
            </div>
            <Link href="/crops" className="text-xs font-bold text-emerald-500 hover:underline">
              {t.simpleSidebar.items.bestCrops.label}
            </Link>
          </div>

          <div className="space-y-2.5">
            {crops.map((c) => (
              <div
                key={c.name}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/15"
              >
                <span className="text-xs font-bold text-[#0B131E] dark:text-white">{c.name}</span>
                <span className="text-xs font-black text-emerald-500" dir="ltr">
                  {c.score}% {fw.suitabilityLabel}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Zero-Hardware Virtual Soil & Stress Twin */}
      <VirtualSoilSensorTwin envData={envData} />
    </div>
  );
};
