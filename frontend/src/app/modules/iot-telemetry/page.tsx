'use client';

import React, { useEffect, useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { useAppStore } from '@/stores/appStore';
import { getTranslation } from '@/localization/translations';
import { VirtualSoilSensorTwin } from '@/components/dashboards/VirtualSoilSensorTwin';
import {
  Activity,
  Droplets,
  Thermometer,
  AlertTriangle,
  Flame,
  Pause,
  Play,
  Waves,
  Sparkles,
  CheckCircle2,
  Power,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';

interface TelemetryPoint {
  time: string;
  moisture: number;
  salinity: number;
  temp: number;
}

const TelemetryStreamChart = React.memo(function TelemetryStreamChart({
  history,
  seriesMoisture,
  seriesTemp,
  seriesSalinity,
}: {
  history: TelemetryPoint[];
  seriesMoisture: string;
  seriesTemp: string;
  seriesSalinity: string;
}) {
  return (
    <div className="h-64 w-full" dir="ltr">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={history}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
          <XAxis dataKey="time" tick={{ fontSize: 10, fill: '#94a3b8' }} />
          <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} />
          <Tooltip />
          <Area
            type="monotone"
            dataKey="moisture"
            name={seriesMoisture}
            stroke="#10b981"
            fill="#10b981"
            fillOpacity={0.2}
            strokeWidth={2}
            isAnimationActive={false}
          />
          <Area
            type="monotone"
            dataKey="temp"
            name={seriesTemp}
            stroke="#f59e0b"
            fill="#f59e0b"
            fillOpacity={0.12}
            strokeWidth={2}
            isAnimationActive={false}
          />
          <Area
            type="monotone"
            dataKey="salinity"
            name={seriesSalinity}
            stroke="#ef4444"
            fill="#ef4444"
            fillOpacity={0.1}
            strokeWidth={2}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
});

export default function IotTelemetryPage() {
  const { language, sensorTelemetry, setSensorTelemetry, selectedLocation } = useAppStore();
  const t = getTranslation(language);
  const iot = t.iotModule;

  const [streaming, setStreaming] = useState(true);
  const [history, setHistory] = useState<TelemetryPoint[]>(() => {
    const now = Date.now();
    return Array.from({ length: 12 }, (_, idx) => {
      const ts = new Date(now - (11 - idx) * 2500);
      return {
        time: ts.toLocaleTimeString([], { hour12: false, minute: '2-digit', second: '2-digit' }),
        moisture: Number((sensorTelemetry.soilMoisturePct + (Math.sin(idx) * 0.6)).toFixed(1)),
        salinity: Number((sensorTelemetry.salinityEcDsM + (Math.cos(idx) * 0.08)).toFixed(2)),
        temp: Number((sensorTelemetry.ambientTempC + (Math.sin(idx * 0.7) * 0.4)).toFixed(1)),
      };
    });
  });

  useEffect(() => {
    if (!streaming) return;
    const timer = setInterval(() => {
      const ts = new Date();
      const jitterM = (Math.random() - 0.5) * 0.8;
      const jitterS = (Math.random() - 0.5) * 0.12;
      const jitterT = (Math.random() - 0.5) * 0.6;
      setHistory((prev) => [
        ...prev.slice(-19),
        {
          time: ts.toLocaleTimeString([], { hour12: false, minute: '2-digit', second: '2-digit' }),
          moisture: Number(Math.max(4, Math.min(75, sensorTelemetry.soilMoisturePct + jitterM)).toFixed(1)),
          salinity: Number(Math.max(0.2, Math.min(12, sensorTelemetry.salinityEcDsM + jitterS)).toFixed(2)),
          temp: Number(Math.max(5, Math.min(55, sensorTelemetry.ambientTempC + jitterT)).toFixed(1)),
        },
      ]);
    }, 4000);
    return () => clearInterval(timer);
  }, [streaming, sensorTelemetry.soilMoisturePct, sensorTelemetry.salinityEcDsM, sensorTelemetry.ambientTempC]);

  const applyPreset = (preset: 'normal' | 'heatwave' | 'salinity') => {
    if (preset === 'normal') {
      setSensorTelemetry({
        preset: 'normal',
        soilMoisturePct: 36,
        salinityEcDsM: 1.4,
        ambientTempC: 29,
        soilTempC: 24,
      });
    } else if (preset === 'heatwave') {
      setSensorTelemetry({
        preset: 'heatwave',
        soilMoisturePct: 21,
        salinityEcDsM: 2.3,
        ambientTempC: 44,
        soilTempC: 33,
      });
    } else {
      setSensorTelemetry({
        preset: 'salinity',
        soilMoisturePct: 31,
        salinityEcDsM: 5.8,
        ambientTempC: 35,
        soilTempC: 27,
      });
    }
  };

  // Predictive FAO-56 calculations
  const wiltingPointPct = 12;
  const fieldCapacityPct = 42;
  // Temperature-driven daily ET0 approximation (mm/day) -> hourly root-zone % depletion
  const et0MmDay = Math.max(2.0, 2.2 + Math.max(0, sensorTelemetry.ambientTempC - 18) * 0.24);
  const hourlyDepletionPct = Math.max(0.12, (et0MmDay / 24) * 0.22);
  const moistureAbovePwp = Math.max(0, sensorTelemetry.soilMoisturePct - wiltingPointPct);
  const hoursToWilting = moistureAbovePwp > 0 ? Math.round(moistureAbovePwp / hourlyDepletionPct) : 0;

  // Recommended automated irrigation volume (Liters/ha) to restore to field capacity + leaching fraction
  const moistureDeficitPct = Math.max(0, fieldCapacityPct - sensorTelemetry.soilMoisturePct);
  const leachingMultiplier =
    sensorTelemetry.salinityEcDsM > 4.0 ? 1.3 : sensorTelemetry.salinityEcDsM >= 2.0 ? 1.15 : 1.0;
  // 300mm active root zone -> 1% volumetric moisture = 30,000 L/ha (scaled by 0.35 effective pore factor)
  const recommendedLitersHa = Math.round(moistureDeficitPct * 10500 * leachingMultiplier);

  const leachingAdvice =
    sensorTelemetry.salinityEcDsM > 4.0
      ? { level: 'urgent', text: iot.leachingUrgent }
      : sensorTelemetry.salinityEcDsM >= 2.0
      ? { level: 'moderate', text: iot.leachingModerate }
      : { level: 'normal', text: iot.leachingNormal };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-dark-bg">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <TopBar />

        <main className="p-6 space-y-6 flex-1 max-w-6xl mx-auto w-full">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 mb-2">
                <Activity className="w-3.5 h-3.5" />
                <span>{iot.badge}</span>
              </span>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                {iot.title}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {iot.subtitle} ({selectedLocation?.display_name || 'Global Site'})
              </p>
            </div>

            {/* Auto-Irrigation Valve Trigger Indicator */}
            <div
              className={`px-4 py-3 rounded-2xl border flex items-center gap-3 transition-all ${
                sensorTelemetry.autoIrrigationOn
                  ? 'bg-emerald-600/15 border-emerald-500 text-emerald-700 dark:text-emerald-300 shadow-md shadow-emerald-500/10'
                  : 'bg-white dark:bg-dark-card border-slate-200 dark:border-dark-border text-slate-600 dark:text-slate-300'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  sensorTelemetry.autoIrrigationOn
                    ? 'bg-emerald-600 text-white animate-pulse'
                    : 'bg-slate-200 dark:bg-dark-surface text-slate-500'
                }`}
              >
                <Power className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider opacity-75">
                  {iot.autoIrrigationTitle}
                </div>
                <div className="text-xs font-black">
                  {sensorTelemetry.autoIrrigationOn ? iot.valveOn : iot.valveOff}
                </div>
                <div className="text-[10px] opacity-80">
                  {sensorTelemetry.autoIrrigationOn ? iot.valveOnDesc : iot.valveOffDesc}
                </div>
              </div>
            </div>
          </div>

          {/* Virtual TerraNode Sensor Controls + Presets */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-5 space-y-5 shadow-sm">
              <div>
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-2">
                  {iot.presetsTitle}
                </h2>
                <div className="grid grid-cols-1 gap-2">
                  <button
                    type="button"
                    onClick={() => applyPreset('normal')}
                    className={`px-3 py-2 rounded-xl text-xs font-bold text-start border transition-all cursor-pointer flex items-center justify-between ${
                      sensorTelemetry.preset === 'normal'
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-slate-50 dark:bg-dark-surface border-slate-200 dark:border-dark-border text-slate-700 dark:text-slate-200 hover:border-emerald-400'
                    }`}
                  >
                    <span>{iot.presetNormal}</span>
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPreset('heatwave')}
                    className={`px-3 py-2 rounded-xl text-xs font-bold text-start border transition-all cursor-pointer flex items-center justify-between ${
                      sensorTelemetry.preset === 'heatwave'
                        ? 'bg-amber-600 text-white border-amber-600'
                        : 'bg-slate-50 dark:bg-dark-surface border-slate-200 dark:border-dark-border text-slate-700 dark:text-slate-200 hover:border-amber-400'
                    }`}
                  >
                    <span>{iot.presetHeatwave}</span>
                    <Flame className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPreset('salinity')}
                    className={`px-3 py-2 rounded-xl text-xs font-bold text-start border transition-all cursor-pointer flex items-center justify-between ${
                      sensorTelemetry.preset === 'salinity'
                        ? 'bg-rose-600 text-white border-rose-600'
                        : 'bg-slate-50 dark:bg-dark-surface border-slate-200 dark:border-dark-border text-slate-700 dark:text-slate-200 hover:border-rose-400'
                    }`}
                  >
                    <span>{iot.presetSalinity}</span>
                    <AlertTriangle className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Interactive Sliders */}
              <div className="space-y-4 pt-3 border-t border-slate-100 dark:border-dark-border text-xs">
                <div>
                  <div className="flex justify-between font-bold mb-1">
                    <span className="text-slate-600 dark:text-slate-300">{iot.soilMoistureLabel}</span>
                    <span className="text-emerald-600" dir="ltr">{sensorTelemetry.soilMoisturePct}%</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={65}
                    value={sensorTelemetry.soilMoisturePct}
                    onChange={(e) =>
                      setSensorTelemetry({ soilMoisturePct: Number(e.target.value), preset: 'custom' })
                    }
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between font-bold mb-1">
                    <span className="text-slate-600 dark:text-slate-300">{iot.salinityLabel}</span>
                    <span className="text-amber-500" dir="ltr">{sensorTelemetry.salinityEcDsM.toFixed(1)} dS/m</span>
                  </div>
                  <input
                    type="range"
                    min={0.2}
                    max={10.0}
                    step={0.1}
                    value={sensorTelemetry.salinityEcDsM}
                    onChange={(e) =>
                      setSensorTelemetry({ salinityEcDsM: Number(e.target.value), preset: 'custom' })
                    }
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between font-bold mb-1">
                    <span className="text-slate-600 dark:text-slate-300">{iot.ambientTempLabel}</span>
                    <span className="text-rose-500" dir="ltr">{sensorTelemetry.ambientTempC} °C</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={52}
                    value={sensorTelemetry.ambientTempC}
                    onChange={(e) =>
                      setSensorTelemetry({
                        ambientTempC: Number(e.target.value),
                        soilTempC: Math.round(Number(e.target.value) * 0.78),
                        preset: 'custom',
                      })
                    }
                    className="w-full accent-rose-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between font-bold mb-1">
                    <span className="text-slate-600 dark:text-slate-300">{iot.thresholdLabel}</span>
                    <span className="text-sky-500" dir="ltr">{sensorTelemetry.cropThresholdPct}%</span>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={45}
                    value={sensorTelemetry.cropThresholdPct}
                    onChange={(e) =>
                      setSensorTelemetry({ cropThresholdPct: Number(e.target.value) })
                    }
                    className="w-full accent-sky-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Live Streaming Telemetry Chart + Predictive AI Alerts */}
            <div className="lg:col-span-2 space-y-6">
              {/* Live Chart */}
              <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-5 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-sm font-bold text-slate-900 dark:text-white">{iot.streamTitle}</h2>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">{iot.streamSub}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStreaming((s) => !s)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-dark-surface text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                  >
                    {streaming ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span>{streaming ? iot.pauseStream : iot.resumeStream}</span>
                  </button>
                </div>

                <TelemetryStreamChart
                  history={history}
                  seriesMoisture={iot.seriesMoisture}
                  seriesTemp={iot.seriesTemp}
                  seriesSalinity={iot.seriesSalinity}
                />
              </div>

              {/* Predictive AI Alerts */}
              <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-5 shadow-sm space-y-4">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-emerald-500" />
                  <span>{iot.alertsTitle}</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-700 dark:text-amber-300">
                      <Thermometer className="w-3.5 h-3.5" />
                      <span>{iot.wiltingTimeLabel}</span>
                    </div>
                    <div className="text-2xl font-black text-slate-900 dark:text-white mt-1" dir="ltr">
                      {hoursToWilting > 0 ? `${hoursToWilting} ${iot.hoursUnit}` : iot.criticalNow}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-900">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-sky-700 dark:text-sky-300">
                      <Droplets className="w-3.5 h-3.5" />
                      <span>{iot.irrigationVolLabel}</span>
                    </div>
                    <div className="text-2xl font-black text-slate-900 dark:text-white mt-1" dir="ltr">
                      {recommendedLitersHa.toLocaleString()} {iot.litersHaUnit}
                    </div>
                  </div>

                  <div
                    className={`p-4 rounded-xl border ${
                      leachingAdvice.level === 'urgent'
                        ? 'bg-rose-50 dark:bg-rose-950/30 border-rose-300 dark:border-rose-900'
                        : leachingAdvice.level === 'moderate'
                        ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900'
                        : 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-700 dark:text-slate-200">
                      <Waves className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{iot.leachingActionLabel}</span>
                    </div>
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 mt-1.5 leading-relaxed">
                      {leachingAdvice.text}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Zero-Hardware Virtual Soil & Crop Stress Twin */}
          <VirtualSoilSensorTwin />
        </main>
      </div>
    </div>
  );
}
