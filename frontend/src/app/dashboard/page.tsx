'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { StatCard } from '@/components/StatCard';
import { GaugeChart } from '@/components/GaugeChart';
import { DataQualityBadge } from '@/components/DataQualityBadge';
import { useAppStore } from '@/stores/appStore';
import { environmentApi } from '@/services/api';
import { getTranslation } from '@/localization/translations';
import { getLocalizedLocationName, getLocalizedMonth } from '@/localization/helpers';
import {
  Thermometer,
  CloudRain,
  Sun,
  Wind,
  Globe2,
  Leaf,
  Layers,
  ArrowRight,
  Sparkles,
  Bot,
  Loader2,
  Sprout,
  Droplets,
  Award,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';

export default function DashboardPage() {
  const { selectedLocation, language, startJudgeDemo, judgeDemoActive } = useAppStore();
  const t = getTranslation(language);

  const [loading, setLoading] = useState(true);
  const [envData, setEnvData] = useState<any>(null);

  useEffect(() => {
    async function loadData() {
      if (!selectedLocation) return;
      setLoading(true);
      try {
        const res = await environmentApi.analyze(
          selectedLocation.latitude,
          selectedLocation.longitude
        );
        setEnvData(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [selectedLocation]);

  // Format Recharts data
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const chartData = months.map((m, idx) => ({
    month: getLocalizedMonth(idx, language),
    temperature: envData?.monthly_profiles?.temperature_c?.[m] || 20,
    solar: envData?.monthly_profiles?.solar_radiation_kwh_m2_day?.[m] || 4.5,
    precip: envData?.monthly_profiles?.precipitation_mm_day?.[m] || 1.5,
  }));

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-dark-bg">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <TopBar />

        <main className="p-6 space-y-6 flex-1">
          {/* Welcome Banner */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-emerald-900 to-slate-900 text-white rounded-2xl p-6 shadow-md">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                <Sparkles className="w-4 h-4" />
                <span>{t.dashboard?.commandHub || 'Environmental Intelligence Command Hub'}</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black mt-1">
                {getLocalizedLocationName(selectedLocation?.display_name, language, t.dashboard?.globalOverview || 'Global Overview')}
              </h1>
              <p className="text-xs text-slate-300 mt-1 max-w-xl">
                {t.dashboard?.climateClassification || 'Location Climate Classification'}:{' '}
                <span className="font-bold text-white">
                  {envData?.climate_classification?.code || 'Csa'} ({envData?.climate_classification?.description || t.dashboardExtra.mediterraneanFallback})
                </span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {!judgeDemoActive && (
                <button
                  type="button"
                  onClick={startJudgeDemo}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs shadow-sm transition-all cursor-pointer"
                >
                  <Award className="w-4 h-4" />
                  <span>{t.judgeDemo.ctaButton}</span>
                </button>
              )}
              <Link
                href="/planner"
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-xs shadow-sm transition-all"
              >
                <Leaf className="w-4 h-4" />
                <span>{t.dashboard?.launchPlanner || 'Launch Smart Decision Planner'}</span>
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </Link>
            </div>
          </div>

          {/* Key Meteorological Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              label={t.dashboard?.annualMeanTemp || 'Annual Mean Temp'}
              value={envData?.metrics?.annual_mean_temperature_c?.toFixed(1) || '21.5'}
              unit="°C"
              icon={Thermometer}
              color="amber"
              subtext={t.dashboardExtra.merraSubtext}
            />
            <StatCard
              label={t.dashboard?.annualPrecipitation || 'Annual Precipitation'}
              value={envData?.metrics?.annual_precipitation_mm?.toFixed(0) || '350'}
              unit={t.dashboardExtra.unitMmYr}
              icon={CloudRain}
              color="blue"
              subtext={t.dashboardExtra.ariditySubtext}
            />
            <StatCard
              label={t.dashboard?.solarIrradiance || 'Solar Irradiance (GHI)'}
              value={envData?.metrics?.annual_solar_radiation_kwh_m2?.toFixed(0) || '1950'}
              unit="kWh/m²"
              icon={Sun}
              color="amber"
              subtext={t.dashboardExtra.pvViabilitySubtext}
            />
            <StatCard
              label={t.dashboard?.meanWindVelocity || 'Mean Wind Velocity'}
              value={envData?.metrics?.annual_mean_wind_speed_ms?.toFixed(1) || '4.2'}
              unit={t.dashboardExtra.unitMs10m}
              icon={Wind}
              color="emerald"
              subtext={t.dashboardExtra.windBoundarySubtext}
            />
          </div>

          {/* Charts & Composite Scoring */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Chart: Solar GHI & Temperature Monthly Profile */}
            <div className="lg:col-span-2 bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                    {t.dashboard?.monthlyProfile || 'Monthly Climatological Profile'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {t.dashboard?.monthlyProfileSub || 'Solar Radiation (GHI) and Mean Air Temperature seasonality'}
                  </p>
                </div>
                <DataQualityBadge status={t.common.observedLabel || 'Observed Data'} source="NASA POWER" />
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="solarGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.0} />
                      </linearGradient>
                      <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="solar"
                      name={t.dashboardExtra.solarGhiSeries}
                      stroke="#f59e0b"
                      fillOpacity={1}
                      fill="url(#solarGrad)"
                    />
                    <Area
                      type="monotone"
                      dataKey="temperature"
                      name={t.dashboardExtra.temperatureSeries}
                      stroke="#10b981"
                      fillOpacity={1}
                      fill="url(#tempGrad)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Composite Environmental Score */}
            <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                  {t.dashboard?.envQualityScore || 'Environmental Quality Score'}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {t.dashboard?.envQualitySub || 'Multi-criteria thermal & hydrological balance index'}
                </p>
              </div>

              <GaugeChart
                value={envData?.environmental_score || 82.5}
                title={t.dashboard?.ecoResilience || 'Location Eco-Resilience'}
                subtitle={t.dashboard?.ecoResilienceSub || 'Favorable for Solar PV & Precision Irrigation'}
              />

              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-dark-border text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold block text-slate-700 dark:text-slate-300">
                  {t.dashboard?.elevation || 'Elevation'}: {envData?.location?.elevation_m || '120'} {t.dashboardExtra.unitMasl}
                </span>
                {t.dashboard?.soil || 'Soil'}: {envData?.soil_profile?.texture_class || t.dashboardExtra.sandyLoamFallback} (pH {envData?.soil_profile?.soil_ph || '6.8'})
              </div>
            </div>
          </div>

          {/* 15 Modules Quick Access Cards */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                {t.dashboard?.modulesTitle || 'Intelligence Modules & Diagnostic Suites'}
              </h2>
              <Link href="/modules" className="text-xs font-bold text-emerald-600 hover:underline">
                {t.dashboard?.viewAllModules || 'View All 15 Modules'} →
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {[
                { name: t.modules.energy, href: '/modules/energy', icon: Sun, color: 'text-amber-500' },
                { name: t.modules.agriculture, href: '/modules/agriculture', icon: Sprout, color: 'text-emerald-500' },
                { name: t.modules.plantHealth, href: '/modules/plant-health', icon: Leaf, color: 'text-green-500' },
                { name: t.modules.irrigation, href: '/modules/irrigation', icon: Droplets, color: 'text-blue-500' },
                { name: t.modules.satellite, href: '/modules/satellite', icon: Globe2, color: 'text-purple-500' },
                { name: t.modules.digitalTwin, href: '/modules/digital-twin', icon: Layers, color: 'text-teal-500' },
              ].map((m, idx) => {
                const Icon = m.icon;
                return (
                  <Link
                    key={idx}
                    href={m.href}
                    className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-xl p-4 text-center hover:border-emerald-500 dark:hover:border-emerald-500 transition-all group"
                  >
                    <Icon className={`w-6 h-6 mx-auto mb-2 ${m.color} group-hover:scale-110 transition-transform`} />
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block truncate">
                      {m.name}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
