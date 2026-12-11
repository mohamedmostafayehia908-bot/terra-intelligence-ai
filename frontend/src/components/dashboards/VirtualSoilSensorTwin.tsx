'use client';

import React, { useMemo, useState } from 'react';
import { useAppStore } from '@/stores/appStore';
import { getTranslation } from '@/localization/translations';
import { CROPS_CATALOG, getLocalizedCropName } from '@/data/crops_catalog';
import {
  Satellite,
  Droplets,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Thermometer,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  ReferenceLine,
} from 'recharts';

const VirtualChart = React.memo(function VirtualChart({
  data,
  thresholdPct,
  moistureSeries,
  thresholdSeries,
}: {
  data: Array<{ day: string; moisture: number }>;
  thresholdPct: number;
  moistureSeries: string;
  thresholdSeries: string;
}) {
  return (
    <div className="h-56 w-full" dir="ltr">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
          <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#94a3b8' }} />
          <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: '#94a3b8' }} />
          <Tooltip />
          <ReferenceLine
            y={thresholdPct}
            stroke="#f59e0b"
            strokeDasharray="4 4"
            label={{ value: thresholdSeries, fill: '#f59e0b', fontSize: 10, position: 'insideTopRight' }}
          />
          <Area
            type="monotone"
            dataKey="moisture"
            name={moistureSeries}
            stroke="#10b981"
            fill="#10b981"
            fillOpacity={0.22}
            strokeWidth={2.5}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
});

export const VirtualSoilSensorTwin: React.FC<{ envData?: any }> = ({ envData }) => {
  const { language } = useAppStore();
  const t = getTranslation(language);
  const vs = t.virtualSensor;

  const [selectedCropName, setSelectedCropName] = useState<string>('Wheat');
  const [soilType, setSoilType] = useState<'sandy' | 'loam' | 'clay'>('loam');
  const [daysSince, setDaysSince] = useState<number>(3);
  const [lastIrrigMm, setLastIrrigMm] = useState<number>(22);
  const [recentRainMm, setRecentRainMm] = useState<number>(2);
  const [ndwi, setNdwi] = useState<number>(0.18);
  const [tempC, setTempC] = useState<number>(
    Math.round(envData?.metrics?.annual_mean_temperature_c ?? 26)
  );

  const cropObj = useMemo(
    () => CROPS_CATALOG.find((c) => c.name === selectedCropName) || CROPS_CATALOG[0],
    [selectedCropName]
  );

  const model = useMemo(() => {
    // Soil available water capacity (mm/rootzone) & stress threshold (%)
    const soilProps = {
      sandy: { awcMm: 65, stressPct: 35 },
      loam: { awcMm: 105, stressPct: 40 },
      clay: { awcMm: 140, stressPct: 45 },
    }[soilType];

    // FAO-56 ET0 thermal proxy + Crop Kc
    const et0Daily = Math.max(1.8, Number((0.21 * tempC - 0.35).toFixed(2)));
    const dailyEtc = Number((et0Daily * (cropObj.kc_mid || 1.05)).toFixed(2));

    // Satellite NDWI moisture nudge (-0.2 .. +0.6)
    const ndwiFactor = 1 + (ndwi - 0.15) * 0.25;
    const totalAddedMm = Math.min(soilProps.awcMm, (lastIrrigMm + recentRainMm) * ndwiFactor + soilProps.awcMm * 0.45);
    const remainingMm = Math.max(8, totalAddedMm - dailyEtc * daysSince);
    const moisturePct = Math.max(12, Math.min(96, Math.round((remainingMm / soilProps.awcMm) * 100)));

    const stressMm = (soilProps.stressPct / 100) * soilProps.awcMm;
    const bufferMm = Math.max(0, remainingMm - stressMm);
    const hoursToStress = Math.round((bufferMm / Math.max(0.5, dailyEtc)) * 24);

    const nextIrrigMm = Math.max(0, Math.round(soilProps.awcMm * 0.85 - remainingMm));
    const nextIrrigLitersHa = nextIrrigMm * 10000;

    const status: 'optimal' | 'watch' | 'critical' =
      moisturePct <= soilProps.stressPct + 4
        ? 'critical'
        : moisturePct <= soilProps.stressPct + 16
        ? 'watch'
        : 'optimal';

    // 7-day projection
    const dailyLossPct = (dailyEtc / soilProps.awcMm) * 100;
    const chartData = Array.from({ length: 7 }, (_, i) => ({
      day: `${vs.dayPrefix} +${i}`,
      moisture: Math.max(10, Math.round(moisturePct - dailyLossPct * i)),
    }));

    return {
      dailyEtc,
      moisturePct,
      hoursToStress,
      nextIrrigMm,
      nextIrrigLitersHa,
      stressPct: soilProps.stressPct,
      status,
      chartData,
    };
  }, [cropObj, soilType, daysSince, lastIrrigMm, recentRainMm, ndwi, tempC, vs.dayPrefix]);

  return (
    <div className="bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/25 rounded-3xl p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-emerald-500/20 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-sky-500/15 text-sky-600 dark:text-sky-300 border border-sky-500/30 mb-2">
            <Satellite className="w-3.5 h-3.5" />
            <span>{vs.badge}</span>
          </span>
          <h3 className="text-lg font-black text-[#0B131E] dark:text-white">{vs.title}</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{vs.subtitle}</p>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold border shrink-0 ${
            model.status === 'critical'
              ? 'bg-rose-500/15 text-rose-600 dark:text-rose-300 border-rose-500/40'
              : model.status === 'watch'
              ? 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/40'
              : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/40'
          }`}
        >
          {model.status === 'critical' ? (
            <AlertTriangle className="w-4 h-4" />
          ) : (
            <CheckCircle2 className="w-4 h-4" />
          )}
          <span>
            {model.status === 'critical'
              ? vs.statusCritical
              : model.status === 'watch'
              ? vs.statusWatch
              : vs.statusOptimal}
          </span>
        </span>
      </div>

      {/* Fusion Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/20 text-xs">
        <div>
          <label className="font-bold text-slate-600 dark:text-slate-300 block mb-1">
            {vs.cropLabel}
          </label>
          <select
            value={selectedCropName}
            onChange={(e) => setSelectedCropName(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 text-[#0B131E] dark:text-white font-bold"
          >
            {CROPS_CATALOG.map((c, idx) => (
              <option key={`${c.id}-${idx}`} value={c.name}>
                {getLocalizedCropName(c, language)} (Kc {c.kc_mid})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="font-bold text-slate-600 dark:text-slate-300 block mb-1">
            {vs.soilTypeLabel}
          </label>
          <select
            value={soilType}
            onChange={(e) => setSoilType(e.target.value as 'sandy' | 'loam' | 'clay')}
            className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 text-[#0B131E] dark:text-white font-bold"
          >
            <option value="sandy">{vs.soilSandy}</option>
            <option value="loam">{vs.soilLoam}</option>
            <option value="clay">{vs.soilClay}</option>
          </select>
        </div>

        <div>
          <label className="font-bold text-slate-600 dark:text-slate-300 block mb-1">
            {vs.daysSinceLabel}: <span className="font-mono text-emerald-500">{daysSince}</span>
          </label>
          <input
            type="range"
            min={0}
            max={14}
            value={daysSince}
            onChange={(e) => setDaysSince(Number(e.target.value))}
            className="w-full accent-emerald-600 mt-2"
          />
        </div>

        <div>
          <label className="font-bold text-slate-600 dark:text-slate-300 block mb-1">
            {vs.lastIrrigLabel}: <span className="font-mono text-sky-500">{lastIrrigMm} mm</span>
          </label>
          <input
            type="range"
            min={0}
            max={60}
            step={2}
            value={lastIrrigMm}
            onChange={(e) => setLastIrrigMm(Number(e.target.value))}
            className="w-full accent-sky-500 mt-2"
          />
        </div>

        <div>
          <label className="font-bold text-slate-600 dark:text-slate-300 block mb-1">
            {vs.recentRainLabel}: <span className="font-mono text-sky-500">{recentRainMm} mm</span>
          </label>
          <input
            type="range"
            min={0}
            max={50}
            step={1}
            value={recentRainMm}
            onChange={(e) => setRecentRainMm(Number(e.target.value))}
            className="w-full accent-sky-500 mt-2"
          />
        </div>

        <div>
          <label className="font-bold text-slate-600 dark:text-slate-300 block mb-1">
            {vs.ndwiLabel}: <span className="font-mono text-emerald-500">{ndwi.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min={-0.2}
            max={0.6}
            step={0.02}
            value={ndwi}
            onChange={(e) => setNdwi(Number(e.target.value))}
            className="w-full accent-emerald-500 mt-2"
          />
        </div>

        <div>
          <label className="font-bold text-slate-600 dark:text-slate-300 block mb-1">
            {vs.tempLabel}: <span className="font-mono text-amber-500">{tempC}°C</span>
          </label>
          <input
            type="range"
            min={8}
            max={46}
            step={1}
            value={tempC}
            onChange={(e) => setTempC(Number(e.target.value))}
            className="w-full accent-amber-500 mt-2"
          />
        </div>

        <div className="flex items-center text-[11px] text-slate-500 dark:text-slate-400">
          {vs.fusionNote}
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/20">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 mb-1">
            <Droplets className="w-3.5 h-3.5 text-emerald-500" />
            <span>{vs.estMoisture}</span>
          </div>
          <div className="text-2xl font-black font-mono text-emerald-600 dark:text-emerald-400">
            {model.moisturePct}%
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/20">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 mb-1">
            <Thermometer className="w-3.5 h-3.5 text-amber-500" />
            <span>{vs.dailyEtc}</span>
          </div>
          <div className="text-2xl font-black font-mono text-[#0B131E] dark:text-white">
            {model.dailyEtc} <span className="text-xs font-normal">mm/d</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/20">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 mb-1">
            <Clock className="w-3.5 h-3.5 text-amber-500" />
            <span>{vs.hoursToStress}</span>
          </div>
          <div className="text-2xl font-black font-mono text-amber-600 dark:text-amber-400">
            {model.hoursToStress}h
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/20">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 mb-1">
            <Droplets className="w-3.5 h-3.5 text-sky-500" />
            <span>{vs.nextIrrigVol}</span>
          </div>
          <div className="text-xl font-black font-mono text-sky-600 dark:text-sky-400">
            {model.nextIrrigMm} mm
          </div>
          <div className="text-[10px] text-slate-500 font-mono">
            {model.nextIrrigLitersHa.toLocaleString()} L/ha
          </div>
        </div>
      </div>

      {/* 7-Day Moisture Projection Chart */}
      <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/20">
        <h4 className="text-xs font-extrabold text-[#0B131E] dark:text-white">{vs.chartTitle}</h4>
        <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-3">{vs.chartSub}</p>
        <VirtualChart
          data={model.chartData}
          thresholdPct={model.stressPct}
          moistureSeries={vs.moistureSeries}
          thresholdSeries={vs.thresholdSeries}
        />
      </div>
    </div>
  );
};
