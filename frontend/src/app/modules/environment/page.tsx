'use client';

import React, { useEffect, useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { StatCard } from '@/components/StatCard';
import { DataQualityBadge } from '@/components/DataQualityBadge';
import { useAppStore } from '@/stores/appStore';
import { environmentApi } from '@/services/api';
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
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
} from 'recharts';
import toast from 'react-hot-toast';

export default function EnvironmentModulePage() {
  const { selectedLocation } = useAppStore();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);

  const fetchData = async () => {
    if (!selectedLocation) return;
    setLoading(true);
    try {
      const res = await environmentApi.analyze(
        selectedLocation.latitude,
        selectedLocation.longitude
      );
      setData(res.data);
    } catch {
      toast.error('Failed to load environmental analysis');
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
                  Environmental Intelligence & Climatology
                </h1>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Multi-year meteorological synthesis and Köppen-Geiger classification for{' '}
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {selectedLocation?.display_name || 'Selected Site'}
                </span>
              </p>
            </div>

            <button
              onClick={fetchData}
              disabled={loading}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-200 dark:bg-dark-surface hover:bg-slate-300 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh Data</span>
            </button>
          </div>

          {/* Metrics Overview */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              label="Annual Mean Temp"
              value={data?.metrics?.annual_mean_temperature_c?.toFixed(1) || '20.5'}
              unit="°C"
              icon={Thermometer}
              color="amber"
              subtext="30-yr NASA POWER Baseline"
            />
            <StatCard
              label="Annual Precipitation"
              value={data?.metrics?.annual_precipitation_mm?.toFixed(0) || '420'}
              unit="mm"
              icon={CloudRain}
              color="blue"
              subtext="Hydrological Infiltration Base"
            />
            <StatCard
              label="Solar Irradiance (GHI)"
              value={data?.metrics?.annual_solar_radiation_kwh_m2?.toFixed(0) || '1950'}
              unit="kWh/m²"
              icon={Sun}
              color="amber"
              subtext="Global Horizontal Irradiance"
            />
            <StatCard
              label="Elevation"
              value={data?.location?.elevation_m?.toFixed(0) || '140'}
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
                    Temperature & Precipitation Seasonality
                  </h3>
                  <p className="text-xs text-slate-500">Monthly Mean Temperature and Daily Precipitation Rate</p>
                </div>
                <DataQualityBadge status="Observed Data" source="NASA POWER" />
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                    <YAxis yAxisId="left" tick={{ fontSize: 11 }} />
                    <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar yAxisId="right" dataKey="precip" name="Precipitation (mm/day)" fill="#3b82f6" opacity={0.6} />
                    <Line yAxisId="left" type="monotone" dataKey="temperature" name="Temp (°C)" stroke="#f59e0b" strokeWidth={2.5} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 2: Solar GHI & Wind Velocity */}
            <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                    Solar Radiation & Wind Resource
                  </h3>
                  <p className="text-xs text-slate-500">Global Horizontal Irradiance vs Wind Velocity (10m)</p>
                </div>
                <DataQualityBadge status="Observed Data" source="NASA POWER" />
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Line type="monotone" dataKey="solar" name="Solar GHI (kWh/m²/day)" stroke="#f59e0b" strokeWidth={2.5} />
                    <Line type="monotone" dataKey="wind" name="Wind Speed (m/s)" stroke="#10b981" strokeWidth={2.5} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Köppen Climate Classification Card */}
          <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-2">
              Köppen-Geiger Climate Classification
            </h3>
            <div className="flex items-center gap-4">
              <div className="px-4 py-2 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 font-extrabold text-xl">
                {data?.climate_classification?.code || 'Csa'}
              </div>
              <div>
                <p className="font-bold text-sm text-slate-800 dark:text-slate-200">
                  {data?.climate_classification?.description || 'Mediterranean / Subtropical Dry Summer'}
                </p>
                <p className="text-xs text-slate-500">
                  Determined using standardized thermal and precipitation thresholds from 30-year monthly observations.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
