'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { StatCard } from '@/components/StatCard';
import { DataQualityBadge } from '@/components/DataQualityBadge';
import { useAppStore } from '@/stores/appStore';
import { environmentApi } from '@/services/api';
import { getTranslation } from '@/localization/translations';
import { getLocalizedLocationName, getLocalizedMonth } from '@/localization/helpers';
import { useGpsLocation } from '@/utils/useGpsLocation';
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
  Bot,
  Crosshair,
  Loader2,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const GaugeChart = dynamic(
  () => import('@/components/GaugeChart').then((m) => m.GaugeChart),
  { ssr: false }
);

const ClimateAreaChart = React.memo(function ClimateAreaChart({
  chartData,
  solarName,
  tempName,
}: {
  chartData: Array<{ month: string; temperature: number; solar: number }>;
  solarName: string;
  tempName: string;
}) {
  return (
    <div className="h-60 w-full" dir="ltr">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="solarGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.0} />
            </linearGradient>
            <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} />
          <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
          <Tooltip />
          <Area
            type="monotone"
            dataKey="solar"
            name={solarName}
            stroke="#f59e0b"
            fillOpacity={1}
            fill="url(#solarGrad)"
            isAnimationActive={false}
          />
          <Area
            type="monotone"
            dataKey="temperature"
            name={tempName}
            stroke="#10b981"
            fillOpacity={1}
            fill="url(#tempGrad)"
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
});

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
  const { locating, detectLocation } = useGpsLocation();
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
  }));

  const activeRoleKey = userRole || 'farmer';
  const top3Steps = t.simpleDash.roleSteps[activeRoleKey] || t.simpleDash.roleSteps.farmer;
  const si = t.simpleSidebar.items;

  const exploreTools = [
    { href: '/modules/ai-assistant', label: si.aiAdvisor.label, desc: si.aiAdvisor.desc, icon: Bot, color: 'text-amber-500' },
    { href: '/map', label: si.pickLand.label, desc: si.pickLand.desc, icon: Globe2, color: 'text-emerald-500' },
    { href: '/modules/irrigation', label: si.wateringSchedule.label, desc: si.wateringSchedule.desc, icon: Droplets, color: 'text-sky-500' },
    { href: '/modules/plant-health', label: si.leafScanner.label, desc: si.leafScanner.desc, icon: HeartPulse, color: 'text-emerald-400' },
    { href: '/crops', label: si.bestCrops.label, desc: si.bestCrops.desc, icon: Sprout, color: 'text-emerald-500' },
    { href: '/studio', label: si.projectGen.label, desc: si.projectGen.desc, icon: Sparkles, color: 'text-amber-500' },
    { href: '/modules/energy', label: si.solarEnergy.label, desc: si.solarEnergy.desc, icon: Sun, color: 'text-amber-400' },
    { href: '/modules/digital-twin', label: si.digitalTwin.label, desc: si.digitalTwin.desc, icon: Layers, color: 'text-emerald-400' },
    { href: '/reports', label: si.pdfReport.label, desc: si.pdfReport.desc, icon: FileText, color: 'text-sky-400' },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-[#F8FAFC] dark:bg-[#0B131E]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <TopBar />

        <main className="p-6 space-y-6 flex-1 max-w-7xl mx-auto w-full">
          {/* Executive Command Banner */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-[#0B131E] via-[#111C2D] to-[#064e3b] text-white rounded-3xl p-6 border border-emerald-500/25">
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

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={detectLocation}
                disabled={locating}
                className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#16243A] hover:bg-[#1e314e] border border-emerald-500/30 text-emerald-300 font-bold text-xs transition-colors cursor-pointer disabled:opacity-60"
              >
                {locating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Crosshair className="w-4 h-4 text-amber-400" />}
                <span>{locating ? t.gps.locating : t.gps.btnLabel}</span>
              </button>

              {!judgeDemoActive && (
                <button
                  type="button"
                  onClick={startJudgeDemo}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition-colors cursor-pointer"
                >
                  <Award className="w-4 h-4" />
                  <span>{t.judgeDemo.ctaButton}</span>
                </button>
              )}
            </div>
          </div>

          {/* 3 Big, Friendly Role-Based Action Cards */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                {t.simpleDash.topActionsTitle} • {t.roleOnboarding.roles[activeRoleKey].title}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {top3Steps.map((step, idx) => (
                <Link
                  key={step.href + idx}
                  href={step.href}
                  className={`p-5 rounded-2xl bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 flex flex-col justify-between gap-3 ${
                    idx === 0 ? 'terra-glow-gold' : 'terra-glow-emerald'
                  }`}
                >
                  <div className="space-y-1.5">
                    <h3 className="text-base font-black text-[#0B131E] dark:text-white">{step.title}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-300 leading-relaxed">{step.desc}</p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    <span>{t.common.viewDetails}</span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                  </div>
                </Link>
              ))}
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

          {/* Live TerraNode Sensor Summary Strip */}
          <Link
            href="/modules/iot-telemetry"
            className="block bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 rounded-2xl p-5 terra-glow-emerald"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center shrink-0">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-extrabold text-[#0B131E] dark:text-white">
                    {si.soilSensors.label}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {si.soilSensors.desc}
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
            <div className="lg:col-span-2 bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 rounded-2xl p-6">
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

              <ClimateAreaChart
                chartData={chartData}
                solarName={t.dashboardExtra.solarGhiSeries}
                tempName={t.dashboardExtra.temperatureSeries}
              />
            </div>

            <div className="bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 rounded-2xl p-6 flex flex-col justify-between">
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

          {/* Clean "Explore More Tools" Directory */}
          <div className="space-y-4">
            <h2 className="text-base font-extrabold text-[#0B131E] dark:text-white">
              {t.simpleDash.exploreMoreTitle}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {exploreTools.map((tool) => {
                const Icon = tool.icon;
                return (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    className="bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 rounded-2xl p-4 flex items-start gap-3.5 terra-glow-emerald group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/15 flex items-center justify-center shrink-0">
                      <Icon className={`w-5 h-5 ${tool.color} group-hover:scale-110 transition-transform`} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-xs font-bold text-[#0B131E] dark:text-white truncate">
                        {tool.label}
                      </h3>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">
                        {tool.desc}
                      </p>
                    </div>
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
