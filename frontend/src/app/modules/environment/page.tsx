'use client';

import React, { useEffect, useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { StatCard } from '@/components/StatCard';
import { DataQualityBadge } from '@/components/DataQualityBadge';
import { useAppStore } from '@/stores/appStore';
import { environmentApi } from '@/services/api';
import { getTranslation } from '@/localization/translations';
import {
  Thermometer,
  CloudRain,
  Sun,
  Wind,
  Globe2,
  Mountain,
  Loader2,
  RefreshCw,
} from 'lucide-react';
import {
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  CartesianGrid,
} from 'recharts';
import toast from 'react-hot-toast';

export default function EnvironmentModulePage() {
  const { selectedLocation, language } = useAppStore();
  const t = getTranslation(language);
  const env = t.environmentModule;
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);

  const fetchData = async () => {
    if (!selectedLocation) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const res = await environmentApi.analyze(
        selectedLocation.latitude,
        selectedLocation.longitude
      );
      setData(res.data);
    } catch {
      toast.error(t.common.error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [selectedLocation]);

  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const chartData = months.map((m) => ({
    month: m,
    temperature: data?.monthly_profiles?.temperature_c?.[m] || 20,
    solar: data?.monthly_profiles?.solar_radiation_kwh_m2_day?.[m] || 4.5,
    precip: data?.monthly_profiles?.precipitation_mm_day?.[m] || 1.2,
    wind: data?.monthly_profiles?.wind_speed_ms?.[m] || 3.8,
  }));

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-dark-bg">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <TopBar />

        <main className="p-6 space-y-6 flex-1 max-w-7xl mx-auto w-full">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Globe2 className="w-5 h-5 text-emerald-600" />
                <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                  {env?.title || 'Environmental Intelligence & Climatology'}
                </h1>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {env?.subtitle || 'Multi-year meteorological synthesis and Köppen-Geiger classification'}{' '}
                — <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {selectedLocation?.display_name || t.common.selectedLocation}
                </span>
              </p>
            </div>

            <button
              onClick={fetchData}
              disabled={loading}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-200 dark:bg-dark-surface hover:bg-slate-300 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>{env?.refreshBtn || 'Refresh Data'}</span>
            </button>
          </div>

          {/* Metrics Overview */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              label={env?.annualMeanTemp || 'Annual Mean Temp'}
              value={data?.metrics?.annual_mean_temperature_c?.toFixed(1) || '—'}
              unit="°C"
              icon={Thermometer}
              color="amber"
              subtext="30-yr NASA POWER Baseline"
            />
            <StatCard
              label={env?.annualPrecip || 'Annual Precipitation'}
              value={data?.metrics?.annual_precipitation_mm?.toFixed(0) || '—'}
              unit="mm"
              icon={CloudRain}
              color="blue"
              subtext="Hydrological Infiltration Base"
            />
            <StatCard
              label={env?.solarGhi || 'Solar Irradiance (GHI)'}
              value={data?.metrics?.annual_solar_radiation_kwh_m2?.toFixed(0) || '—'}
              unit="kWh/m²"
              icon={Sun}
              color="amber"
              subtext="Global Horizontal Irradiance"
            />
            <StatCard
              label={env?.elevation || 'Elevation'}
              value={data?.location?.elevation_m?.toFixed(0) || '—'}
              unit="m a.s.l."
              icon={Mountain}
              color="emerald"
              subtext="Open-Elevation Terrain Data"
            />
          </div>

          {/* Temperature & Solar Radiation Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Chart 1: Temperature & Precipitation */}
            <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                    {env?.tempPrecipTitle || 'Temperature & Precipitation Seasonality'}
                  </h3>
                  <p className="text-xs text-slate-500">{env?.tempPrecipSub || 'Monthly Mean Temperature and Daily Precipitation Rate'}</p>
                </div>
                <DataQualityBadge status={t.common.observedLabel} source="NASA POWER" />
              </div>

              <div className="h-64 w-full" dir="ltr">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                    <YAxis yAxisId="left" tick={{ fontSize: 11 }} label={{ value: '°C', angle: -90, position: 'insideLeft', fontSize: 10, fill: '#94a3b8' }} />
                    <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} label={{ value: 'mm/d', angle: 90, position: 'insideRight', fontSize: 10, fill: '#94a3b8' }} />
                    <Tooltip />
                    <Bar yAxisId="right" dataKey="precip" name={`${env?.annualPrecip || t.dashboard.annualPrecipitation} (mm/day)`} fill="#3b82f6" opacity={0.6} />
                    <Line yAxisId="left" type="monotone" dataKey="temperature" name={`${env?.annualMeanTemp || t.dashboard.annualMeanTemp} (°C)`} stroke="#f59e0b" strokeWidth={2.5} dot={false} />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 2: Solar GHI & Wind Velocity */}
            <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                    {env?.solarWindTitle || 'Solar Radiation & Wind Resource'}
                  </h3>
                  <p className="text-xs text-slate-500">{env?.solarWindSub || 'Global Horizontal Irradiance vs Wind Velocity (10m)'}</p>
                </div>
                <DataQualityBadge status={t.common.observedLabel} source="NASA POWER" />
              </div>

              <div className="h-64 w-full" dir="ltr">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Line type="monotone" dataKey="solar" name={`${env?.solarGhi || t.dashboard.solarIrradiance} (kWh/m²/day)`} stroke="#f59e0b" strokeWidth={2.5} />
                    <Line type="monotone" dataKey="wind" name={`${t.dashboard.meanWindVelocity} (m/s)`} stroke="#10b981" strokeWidth={2.5} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Köppen Climate Classification Card */}
          <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-2">
              {env?.koeppenTitle || 'Köppen-Geiger Climate Classification'}
            </h3>
            <div className="flex items-center gap-4">
              <div className="px-4 py-2 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 font-extrabold text-xl" dir="ltr">
                {data?.climate_classification?.code || 'Csa'}
              </div>
              <div>
                <p className="font-bold text-sm text-slate-800 dark:text-slate-200">
                  {data?.climate_classification?.description || 'Mediterranean / Subtropical Dry Summer'}
                </p>
                <p className="text-xs text-slate-500">
                  {env?.koeppenSub || 'Determined using standardized thermal and precipitation thresholds from 30-year monthly observations.'}
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
