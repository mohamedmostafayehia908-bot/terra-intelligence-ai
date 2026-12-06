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
  Sprout,
  Droplets,
  Award,
  Activity,
  FileText,
  Flame,
  HeartPulse,
  Gauge,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export default function DashboardPage() {
  const {
    selectedLocation,
    language,
    startJudgeDemo,
    judgeDemoActive,
    userRole,
    sensorTelemetry,
  } = useAppStore();
  const t = getTranslation(language);

  const [envData, setEnvData] = useState<any>(null);

  useEffect(() => {
    async function loadData() {
      if (!selectedLocation) return;
      try {
        const res = await environmentApi.analyze(
          selectedLocation.latitude,
          selectedLocation.longitude
        );
        setEnvData(res.data);
      } catch (err) {
        console.error(err);
      }
    }
    loadData();
  }, [selectedLocation]);

  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const chartData = months.map((m, idx) => ({
    month: getLocalizedMonth(idx, language),
    temperature: envData?.monthly_profiles?.temperature_c?.[m] || 20,
    solar: envData?.monthly_profiles?.solar_radiation_kwh_m2_day?.[m] || 4.5,
    precip: envData?.monthly_profiles?.precipitation_mm_day?.[m] || 1.5,
  }));

  // Role-personalized highlighted actions
  const roleQuickCards: Record<
    string,
    Array<{ label: string; href: string; icon: React.ComponentType<{ className?: string }>; tone: 'emerald' | 'gold' }>
  > = {
    investor: [
      { label: t.shell.projectStudio, href: '/studio', icon: Sparkles, tone: 'gold' },
      { label: t.nav.reports, href: '/reports', icon: FileText, tone: 'emerald' },
      { label: t.modules.carbon, href: '/modules/carbon', icon: Flame, tone: 'gold' },
      { label: t.modules.digitalTwin, href: '/modules/digital-twin', icon: Layers, tone: 'emerald' },
    ],
    farmer: [
      { label: t.iotModule.navLabel, href: '/modules/iot-telemetry', icon: Gauge, tone: 'emerald' },
      { label: t.modules.irrigation, href: '/modules/irrigation', icon: Droplets, tone: 'emerald' },
      { label: t.modules.plantHealth, href: '/modules/plant-health', icon: HeartPulse, tone: 'gold' },
      { label: t.nav.crops, href: '/crops', icon: Sprout, tone: 'emerald' },
    ],
    planner: [
      { label: t.modules.energy, href: '/modules/energy', icon: Sun, tone: 'gold' },
      { label: t.modules.carbon, href: '/modules/carbon', icon: Flame, tone: 'emerald' },
      { label: t.modules.digitalTwin, href: '/modules/digital-twin', icon: Layers, tone: 'gold' },
      { label: t.nav.planner, href: '/planner', icon: Leaf, tone: 'emerald' },
    ],
    judge: [
      { label: t.shell.livingEarth, href: '/map', icon: Globe2, tone: 'emerald' },
      { label: t.modules.satellite, href: '/modules/satellite', icon: Globe2, tone: 'gold' },
      { label: t.shell.projectStudio, href: '/studio', icon: Sparkles, tone: 'emerald' },
      { label: t.nav.reports, href: '/reports', icon: FileText, tone: 'gold' },
    ],
  };

  const activeRoleKey = userRole || 'investor';
  const prioritizedCards = roleQuickCards[activeRoleKey] || roleQuickCards.investor;

  return (
    <div className="flex h-screen overflow-hidden bg-[#F8FAFC] dark:bg-[#0B131E]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <TopBar />

        <main className="p-6 space-y-6 flex-1 max-w-7xl mx-auto w-full">
          {/* Executive Command Banner */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-[#0B131E] via-[#111C2D] to-[#064e3b] text-white rounded-3xl p-6 shadow-xl border border-emerald-500/25 terra-stagger-1">
            <div className="flex items-start gap-4">
              <img
                src="/logo-icon.png"
                alt="Terra Intelligence"
                className="w-12 h-12 object-contain shrink-0 hidden sm:block"
              />
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>{t.dashboard?.commandHub || 'Environmental Intelligence Command Hub'}</span>
                  {userRole && (
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-bold">
                      {t.roleOnboarding.roles[userRole].badge}
                    </span>
                  )}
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
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {!judgeDemoActive && (
                <button
                  type="button"
                  onClick={startJudgeDemo}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
                >
                  <Award className="w-4 h-4" />
                  <span>{t.judgeDemo.ctaButton}</span>
                </button>
              )}
              <Link
                href="/planner"
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/20 transition-all"
              >
                <Leaf className="w-4 h-4" />
                <span>{t.dashboard?.launchPlanner || 'Launch Smart Decision Planner'}</span>
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </Link>
            </div>
          </div>

          {/* Role-Personalized Bento Quick Actions */}
          <div className="space-y-2 terra-stagger-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                {t.roleOnboarding.recommendedBadge} • {t.roleOnboarding.roles[activeRoleKey].title}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {prioritizedCards.map((c) => {
                const Icon = c.icon;
                return (
                  <Link
                    key={c.href}
                    href={c.href}
                    className={`p-4 rounded-2xl bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 flex items-center justify-between gap-3 ${
                      c.tone === 'gold' ? 'terra-glow-gold' : 'terra-glow-emerald'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                          c.tone === 'gold'
                            ? 'bg-amber-500/15 text-amber-500'
                            : 'bg-emerald-500/15 text-emerald-500'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold text-[#0B131E] dark:text-white truncate">
                        {c.label}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 rtl:rotate-180 shrink-0" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Key Meteorological Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 terra-stagger-3">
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

          {/* Live TerraNode Sensor Bento Strip */}
          <Link
            href="/modules/iot-telemetry"
            className="block bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 rounded-2xl p-5 terra-glow-emerald terra-stagger-4"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center shrink-0">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-extrabold text-[#0B131E] dark:text-white">
                    {t.iotModule.title}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {t.iotModule.streamSub}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/15">
                  <span className="text-[10px] text-slate-400 block">{t.iotModule.soilMoistureLabel}</span>
                  <span className="font-black text-emerald-500" dir="ltr">{sensorTelemetry.soilMoisturePct}%</span>
                </div>
                <div className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/15">
                  <span className="text-[10px] text-slate-400 block">{t.iotModule.salinityLabel}</span>
                  <span className="font-black text-amber-500" dir="ltr">{sensorTelemetry.salinityEcDsM.toFixed(1)} dS/m</span>
                </div>
                <div className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/15">
                  <span className="text-[10px] text-slate-400 block">{t.iotModule.ambientTempLabel}</span>
                  <span className="font-black text-[#0B131E] dark:text-white" dir="ltr">{sensorTelemetry.ambientTempC} °C</span>
                </div>
                <div className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/15">
                  <span className="text-[10px] text-slate-400 block">{t.iotModule.autoIrrigationTitle}</span>
                  <span className={`font-black ${sensorTelemetry.autoIrrigationOn ? 'text-emerald-500' : 'text-slate-400'}`}>
                    {sensorTelemetry.autoIrrigationOn ? t.iotModule.valveOn : t.iotModule.valveOff}
                  </span>
                </div>
              </div>
            </div>
          </Link>

          {/* Charts & Composite Scoring Bento */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-bold text-sm text-[#0B131E] dark:text-white">
                    {t.dashboard?.monthlyProfile || 'Monthly Climatological Profile'}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {t.dashboard?.monthlyProfileSub || 'Solar Radiation (GHI) and Mean Air Temperature seasonality'}
                  </p>
                </div>
                <DataQualityBadge status={t.common.observedLabel || 'Observed Data'} source="NASA POWER" />
              </div>

              <div className="h-64 w-full" dir="ltr">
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
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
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

            <div className="bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-sm text-[#0B131E] dark:text-white">
                  {t.dashboard?.envQualityScore || 'Environmental Quality Score'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {t.dashboard?.envQualitySub || 'Multi-criteria thermal & hydrological balance index'}
                </p>
              </div>

              <GaugeChart
                value={envData?.environmental_score || 82.5}
                title={t.dashboard?.ecoResilience || 'Location Eco-Resilience'}
                subtitle={t.dashboard?.ecoResilienceSub || 'Favorable for Solar PV & Precision Irrigation'}
              />

              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-emerald-500/15 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold block text-[#0B131E] dark:text-slate-200">
                  {t.dashboard?.elevation || 'Elevation'}: {envData?.location?.elevation_m || '120'} {t.dashboardExtra.unitMasl}
                </span>
                {t.dashboard?.soil || 'Soil'}: {envData?.soil_profile?.texture_class || t.dashboardExtra.sandyLoamFallback} (pH {envData?.soil_profile?.soil_ph || '6.8'})
              </div>
            </div>
          </div>

          {/* Quick Access Modules Bento Grid */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-extrabold text-[#0B131E] dark:text-white">
                {t.dashboard?.modulesTitle || 'Intelligence Modules & Diagnostic Suites'}
              </h2>
              <Link href="/modules" className="text-xs font-bold text-emerald-500 hover:underline">
                {t.dashboard?.viewAllModules || 'View All 15 Modules'} →
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {[
                { name: t.modules.energy, href: '/modules/energy', icon: Sun, color: 'text-amber-500' },
                { name: t.modules.agriculture, href: '/modules/agriculture', icon: Sprout, color: 'text-emerald-500' },
                { name: t.modules.plantHealth, href: '/modules/plant-health', icon: HeartPulse, color: 'text-emerald-400' },
                { name: t.modules.irrigation, href: '/modules/irrigation', icon: Droplets, color: 'text-sky-500' },
                { name: t.modules.satellite, href: '/modules/satellite', icon: Globe2, color: 'text-amber-400' },
                { name: t.modules.digitalTwin, href: '/modules/digital-twin', icon: Layers, color: 'text-emerald-500' },
              ].map((m, idx) => {
                const Icon = m.icon;
                return (
                  <Link
                    key={idx}
                    href={m.href}
                    className="bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 rounded-2xl p-4 text-center terra-glow-emerald group"
                  >
                    <Icon className={`w-6 h-6 mx-auto mb-2 ${m.color} group-hover:scale-110 transition-transform`} />
                    <span className="text-xs font-bold text-[#0B131E] dark:text-slate-200 block truncate">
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
