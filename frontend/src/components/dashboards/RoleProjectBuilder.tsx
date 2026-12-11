'use client';

import React, { useMemo, useState } from 'react';
import { useAppStore } from '@/stores/appStore';
import { projectsApi } from '@/services/api';
import { getTranslation } from '@/localization/translations';
import { getLocalizedMonth } from '@/localization/helpers';
import { CROPS_CATALOG, getLocalizedCropName, CropCatalogItem } from '@/data/crops_catalog';
import { ReverseGoalOptimizer } from './ReverseGoalOptimizer';
import {
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Sprout,
  Droplets,
  Sun,
  Wind,
  Zap,
  Save,
  Cpu,
  BatteryCharging,
  Search,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import toast from 'react-hot-toast';

type IrrigKey = 'drip' | 'sprinkler' | 'flood';
type EnergyKey = 'solar' | 'hybrid' | 'grid';

const QUICK_CROP_NAMES = ['Wheat', 'Olive', 'Date', 'Orange', 'Tomato', 'Alfalfa'];

const BuilderCharts = React.memo(function BuilderCharts({
  monthlyData,
  cashflowData,
  chart1Title,
  chart1Sub,
  seriesA,
  seriesB,
  chart2Title,
  chart2Sub,
  seriesCash,
}: {
  monthlyData: Array<{ month: string; solarKwh: number; waterM3: number }>;
  cashflowData: Array<{ year: string; netK: number }>;
  chart1Title: string;
  chart1Sub: string;
  seriesA: string;
  seriesB: string;
  chart2Title: string;
  chart2Sub: string;
  seriesCash: string;
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/20 rounded-2xl p-5">
        <h4 className="text-xs font-extrabold text-[#0B131E] dark:text-white">{chart1Title}</h4>
        <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-3">{chart1Sub}</p>
        <div className="h-56 w-full" dir="ltr">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} />
              <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="solarKwh"
                name={seriesA}
                stroke="#f59e0b"
                fill="#f59e0b"
                fillOpacity={0.22}
                strokeWidth={2}
                isAnimationActive={false}
              />
              <Area
                type="monotone"
                dataKey="waterM3"
                name={seriesB}
                stroke="#10b981"
                fill="#10b981"
                fillOpacity={0.2}
                strokeWidth={2}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/20 rounded-2xl p-5">
        <h4 className="text-xs font-extrabold text-[#0B131E] dark:text-white">{chart2Title}</h4>
        <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-3">{chart2Sub}</p>
        <div className="h-56 w-full" dir="ltr">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={cashflowData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
              <XAxis dataKey="year" tick={{ fontSize: 10, fill: '#94a3b8' }} />
              <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} />
              <Tooltip />
              <Bar
                dataKey="netK"
                name={seriesCash}
                fill="#10b981"
                radius={[6, 6, 0, 0]}
                isAnimationActive={false}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
});

export const RoleProjectBuilder: React.FC<{
  role: 'farmer' | 'investor' | 'planner' | 'judge';
  envData?: any;
}> = ({ role, envData }) => {
  const { language, selectedLocation } = useAppStore();
  const t = getTranslation(language);
  const pb = t.projectBuilder;

  const [projectName, setProjectName] = useState('');
  const [builderMode, setBuilderMode] = useState<'manual' | 'optimizer'>('manual');
  const [areaUnit, setAreaUnit] = useState<'ha' | 'feddan'>('ha');
  const [areaValue, setAreaValue] = useState(role === 'investor' ? 30 : role === 'farmer' ? 5 : 15);
  const [selectedCropName, setSelectedCropName] = useState<string>(role === 'farmer' ? 'Olive' : 'Date Palm');
  const [cropSearch, setCropSearch] = useState('');
  const [irrigation, setIrrigation] = useState<IrrigKey>('drip');
  const [energy, setEnergy] = useState<EnergyKey>(role === 'planner' ? 'hybrid' : 'solar');
  const [wellDepth, setWellDepth] = useState(35);
  const [budgetUsd, setBudgetUsd] = useState(role === 'investor' ? 140000 : 45000);
  const [includeIot, setIncludeIot] = useState(true);
  const [includeBattery, setIncludeBattery] = useState(role === 'planner');
  const [saving, setSaving] = useState(false);

  const areaHa = areaUnit === 'feddan' ? areaValue * 0.42 : areaValue;

  const selectedCropObj: CropCatalogItem = useMemo(
    () => CROPS_CATALOG.find((c) => c.name === selectedCropName) || CROPS_CATALOG[0],
    [selectedCropName]
  );

  const filteredCatalogCrops = useMemo(() => {
    const q = cropSearch.trim().toLowerCase();
    if (!q) return CROPS_CATALOG;
    return CROPS_CATALOG.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.scientific_name.toLowerCase().includes(q) ||
        Object.values(c.names).some((n) => n.toLowerCase().includes(q))
    );
  }, [cropSearch]);

  const analysis = useMemo(() => {
    const irrigEff: Record<IrrigKey, { waterMult: number; capexHa: number; yieldBoost: number }> = {
      drip: { waterMult: 0.58, capexHa: 2100, yieldBoost: 1.18 },
      sprinkler: { waterMult: 0.76, capexHa: 1450, yieldBoost: 1.08 },
      flood: { waterMult: 1.0, capexHa: 400, yieldBoost: 1.0 },
    };

    const energyFactors: Record<EnergyKey, { capexHa: number; opexSaveHa: number; co2Ha: number }> = {
      solar: { capexHa: 1850, opexSaveHa: 620, co2Ha: 3.2 },
      hybrid: { capexHa: 2600, opexSaveHa: 840, co2Ha: 4.5 },
      grid: { capexHa: 300, opexSaveHa: 0, co2Ha: 0.2 },
    };

    const cf = {
      revHa: selectedCropObj.est_revenue_per_ha || 2800,
      waterMm: selectedCropObj.water_mid_mm || 600,
    };
    const ie = irrigEff[irrigation];
    const ef = energyFactors[energy];

    // Site climate compatibility score (Energy DNA style)
    const siteTemp = envData?.metrics?.annual_mean_temperature_c ?? 23.0;
    let compatScore = 92;
    if (siteTemp < selectedCropObj.temp_optimal_min) {
      compatScore -= Math.min(45, (selectedCropObj.temp_optimal_min - siteTemp) * 4.5);
    } else if (siteTemp > selectedCropObj.temp_optimal_max) {
      compatScore -= Math.min(45, (siteTemp - selectedCropObj.temp_optimal_max) * 4.5);
    }
    if (irrigation === 'flood' && cf.waterMm > 750) compatScore -= 12;
    compatScore = Math.max(25, Math.min(98, Math.round(compatScore)));
    const compatTier =
      compatScore >= 85 ? 'best' : compatScore >= 68 ? 'viable' : compatScore >= 50 ? 'marginal' : 'poor';
    const iotBoost = includeIot ? 1.1 : 1.0;
    const iotCapex = includeIot ? 1800 + areaHa * 120 : 0;
    const batCapex = includeBattery ? 4500 + areaHa * 350 : 0;
    const depthFactor = 1 + Math.max(0, wellDepth - 25) * 0.004;

    const totalCapex = Math.round(
      (areaHa * (ie.capexHa + ef.capexHa) + iotCapex + batCapex) * depthFactor
    );
    const annualRevenue = Math.round(areaHa * cf.revHa * ie.yieldBoost * iotBoost + areaHa * ef.opexSaveHa);
    const annualOpex = Math.round(totalCapex * 0.06 + areaHa * (energy === 'grid' ? 780 : 320));
    const netAnnualProfit = Math.max(800, annualRevenue - annualOpex);
    const paybackYears = Number((totalCapex / netAnnualProfit).toFixed(1));
    const waterSavedPct = Math.round((1 - ie.waterMult) * 100 + (includeIot ? 8 : 0));
    const co2TonsYr = Number((areaHa * ef.co2Ha).toFixed(1));
    const isHighVerdict = paybackYears <= 4.5 && energy !== 'grid' && irrigation !== 'flood';

    const annualSolarKwh = Math.round(
      areaHa * (energy === 'hybrid' ? 9200 : energy === 'solar' ? 6800 : 1200) *
        ((envData?.metrics?.annual_solar_radiation_kwh_m2 ?? 2050) / 2050)
    );
    const annualWaterM3 = Math.round(areaHa * cf.waterMm * 10 * ie.waterMult);

    const solarCurve = [0.65, 0.74, 0.88, 0.98, 1.08, 1.18, 1.22, 1.16, 1.02, 0.88, 0.72, 0.62];
    const waterCurve = [0.45, 0.55, 0.75, 0.95, 1.15, 1.32, 1.38, 1.28, 1.05, 0.82, 0.58, 0.44];

    const monthlyData = solarCurve.map((sf, idx) => ({
      month: getLocalizedMonth(idx, language),
      solarKwh: Math.round((annualSolarKwh / 12) * sf),
      waterM3: Math.round((annualWaterM3 / 12) * waterCurve[idx]),
    }));

    const cashflowData = Array.from({ length: 10 }, (_, idx) => {
      const yr = idx + 1;
      const cumulative = Math.round((-totalCapex + netAnnualProfit * yr) / 1000);
      return {
        year: `${pb.yearPrefix} ${yr}`,
        netK: cumulative,
      };
    });

    return {
      totalCapex,
      netAnnualProfit,
      paybackYears,
      waterSavedPct,
      co2TonsYr,
      isHighVerdict,
      compatScore,
      compatTier,
      monthlyData,
      cashflowData,
    };
  }, [areaHa, selectedCropObj, irrigation, energy, wellDepth, includeIot, includeBattery, envData, language, pb.yearPrefix]);

  const handleSaveProject = async () => {
    setSaving(true);
    const title = projectName.trim() || pb.defaultProjectName;
    const localizedCrop = getLocalizedCropName(selectedCropObj, language);
    const newProj = {
      id: `proj-custom-${Date.now()}`,
      name: title,
      category: energy === 'solar' || energy === 'hybrid' ? 'solar' : 'agriculture',
      description: `${title} — ${areaHa.toFixed(1)} ha, ${localizedCrop} (${selectedCropObj.scientific_name}), ${irrigation}, ${energy}.`,
      location_name: selectedLocation?.display_name || t.auditStrings.customBoundary,
      status: 'planning',
      budget_usd: analysis.totalCapex,
      timeline_months: Math.max(6, Math.round(analysis.paybackYears * 4)),
      progress_pct: 20,
      goals: [pb.recDrip, pb.recSolar, pb.recIot],
      tasks: [
        { id: 't-1', title: pb.step1Title, completed: true, milestone: 'Phase 1' },
        { id: 't-2', title: pb.step2Title, completed: false, milestone: 'Phase 2' },
      ],
      environmental_impact: `${analysis.co2TonsYr} tCO₂e/yr • ${analysis.waterSavedPct}% water saved`,
      economic_roi: `${analysis.paybackYears} ${pb.yearsUnit}`,
      risks: [],
      created_at: new Date().toISOString(),
    };

    try {
      await projectsApi.create({ name: newProj.name, description: newProj.description });
    } catch {}

    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem('terra_saved_projects');
        const existing = stored ? JSON.parse(stored) : [];
        localStorage.setItem(
          'terra_saved_projects',
          JSON.stringify([newProj, ...(Array.isArray(existing) ? existing : [])])
        );
      } catch {}
    }

    toast.success(pb.savedToast);
    setSaving(false);
  };

  const quickCropOptions = useMemo(
    () =>
      QUICK_CROP_NAMES.map((nm, idx) => {
        const found =
          CROPS_CATALOG.find((c) => c.name.toLowerCase() === nm.toLowerCase()) ||
          CROPS_CATALOG.find((c) => c.name.toLowerCase().includes(nm.toLowerCase())) ||
          CROPS_CATALOG[idx % CROPS_CATALOG.length];
        return { key: `${found.id}-${idx}`, name: found.name, label: getLocalizedCropName(found, language) };
      }),
    [language]
  );

  return (
    <section className="bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/25 rounded-3xl p-6 space-y-6">
      {/* Header + Segmented Mode Toggle */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200 dark:border-emerald-500/20 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/30 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{pb.badge}</span>
          </span>
          <h2 className="text-lg sm:text-xl font-black text-[#0B131E] dark:text-white">{pb.title}</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{pb.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="inline-flex rounded-xl bg-slate-100 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/20 p-1">
            <button
              type="button"
              onClick={() => setBuilderMode('manual')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                builderMode === 'manual' ? 'bg-emerald-600 text-white' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {pb.badge}
            </button>
            <button
              type="button"
              onClick={() => setBuilderMode('optimizer')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                builderMode === 'optimizer' ? 'bg-amber-500 text-slate-950' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {t.optimizer.tabLabel}
            </button>
          </div>

          {builderMode === 'manual' && (
            <button
              type="button"
              onClick={handleSaveProject}
              disabled={saving}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs cursor-pointer disabled:opacity-60 shrink-0"
            >
              <Save className="w-4 h-4" />
              <span>{pb.saveProjBtn}</span>
            </button>
          )}
        </div>
      </div>

      {builderMode === 'optimizer' ? (
        <ReverseGoalOptimizer envData={envData} />
      ) : (
        <>

      {/* Step 1 & Step 2 Configurator Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Step 1: Land, Crop & Water */}
        <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/20 space-y-4">
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-full bg-emerald-600 text-white font-black text-xs flex items-center justify-center shrink-0">
              1
            </span>
            <div>
              <h3 className="text-xs font-extrabold text-[#0B131E] dark:text-white">{pb.step1Title}</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">{pb.step1Sub}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <label className="font-bold text-slate-600 dark:text-slate-300 block mb-1">
                {pb.projectNameLabel}
              </label>
              <input
                type="text"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                placeholder={pb.defaultProjectName}
                className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 text-[#0B131E] dark:text-white"
              />
            </div>

            <div>
              <label className="font-bold text-slate-600 dark:text-slate-300 block mb-1">
                {pb.areaLabel} ({areaUnit === 'ha' ? pb.areaUnitHa : pb.areaUnitFeddan})
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  min={1}
                  max={500}
                  value={areaValue}
                  onChange={(e) => setAreaValue(Math.max(1, Number(e.target.value)))}
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 text-[#0B131E] dark:text-white"
                />
                <div className="inline-flex rounded-xl bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 p-0.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setAreaUnit('ha')}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer transition-colors ${
                      areaUnit === 'ha' ? 'bg-emerald-600 text-white' : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {pb.areaUnitHa}
                  </button>
                  <button
                    type="button"
                    onClick={() => setAreaUnit('feddan')}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer transition-colors ${
                      areaUnit === 'feddan' ? 'bg-emerald-600 text-white' : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {pb.areaUnitFeddan}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Crop Chips + Full 316-Crop Searchable Selector */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <label className="text-xs font-bold text-slate-600 dark:text-slate-300">
                {pb.cropSelectLabel} ({CROPS_CATALOG.length})
              </label>
              <span
                className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md ${
                  analysis.compatTier === 'best'
                    ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                    : analysis.compatTier === 'viable'
                    ? 'bg-sky-500/15 text-sky-600 dark:text-sky-300'
                    : analysis.compatTier === 'marginal'
                    ? 'bg-amber-500/15 text-amber-600 dark:text-amber-300'
                    : 'bg-rose-500/15 text-rose-600 dark:text-rose-300'
                }`}
              >
                {analysis.compatScore}% •{' '}
                {analysis.compatTier === 'best'
                  ? t.crops.suitable
                  : analysis.compatTier === 'viable'
                  ? t.crops.suitable
                  : analysis.compatTier === 'marginal'
                  ? t.crops.potentiallySuitable
                  : t.crops.notSuitable}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {quickCropOptions.map((c) => (
                <button
                  key={c.key}
                  type="button"
                  onClick={() => setSelectedCropName(c.name)}
                  className={`py-2 px-2.5 rounded-xl text-xs font-bold border flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                    selectedCropName === c.name
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-white dark:bg-[#111C2D] border-slate-200 dark:border-emerald-500/20 text-slate-700 dark:text-slate-300 hover:border-emerald-400'
                  }`}
                >
                  <Sprout className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{c.label}</span>
                </button>
              ))}
            </div>

            {/* Searchable 316-Crop Selector */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5 rtl:left-auto rtl:right-3" />
                <input
                  type="text"
                  value={cropSearch}
                  onChange={(e) => setCropSearch(e.target.value)}
                  placeholder={t.crops.searchPlaceholder}
                  className="w-full pl-8 pr-3 rtl:pl-3 rtl:pr-8 py-2 rounded-xl bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 text-[11px] text-[#0B131E] dark:text-white"
                />
              </div>
              <select
                value={selectedCropName}
                onChange={(e) => setSelectedCropName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 text-[11px] font-bold text-[#0B131E] dark:text-white"
              >
                {filteredCatalogCrops.map((c) => (
                  <option key={c.id + '_' + c.scientific_name} value={c.name}>
                    {getLocalizedCropName(c, language)} — {c.scientific_name}
                  </option>
                ))}
              </select>
            </div>

            {/* Compact Agronomic Profile Bar (Energy DNA Score Bar) */}
            <div className="p-2.5 rounded-xl bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 space-y-1.5 text-[11px]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-extrabold text-[#0B131E] dark:text-white">
                  {getLocalizedCropName(selectedCropObj, language)} ({selectedCropObj.scientific_name})
                </span>
                <span className="text-slate-500 dark:text-slate-400 font-mono">
                  {selectedCropObj.temp_optimal_min}–{selectedCropObj.temp_optimal_max}°C • {selectedCropObj.water_optimal_min_mm}–{selectedCropObj.water_optimal_max_mm} mm
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    analysis.compatTier === 'best'
                      ? 'bg-emerald-500'
                      : analysis.compatTier === 'viable'
                      ? 'bg-sky-500'
                      : analysis.compatTier === 'marginal'
                      ? 'bg-amber-500'
                      : 'bg-rose-500'
                  }`}
                  style={{ width: `${analysis.compatScore}%` }}
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-500 dark:text-slate-400">
                <span>{selectedCropObj.duration[language] || selectedCropObj.duration.en}</span>
                <span>{selectedCropObj.season[language] || selectedCropObj.season.en}</span>
              </div>
            </div>
          </div>

          {/* Irrigation Chips */}
          <div>
            <label className="text-xs font-bold text-slate-600 dark:text-slate-300 block mb-2">
              {pb.irrigationLabel}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'drip' as const, label: pb.irrigDrip },
                { id: 'sprinkler' as const, label: pb.irrigSprinkler },
                { id: 'flood' as const, label: pb.irrigFlood },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setIrrigation(m.id)}
                  className={`py-2 px-2 rounded-xl text-[11px] font-bold border flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                    irrigation === m.id
                      ? 'bg-sky-600 text-white border-sky-600'
                      : 'bg-white dark:bg-[#111C2D] border-slate-200 dark:border-emerald-500/20 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <Droplets className="w-3 h-3 shrink-0" />
                  <span className="truncate">{m.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Step 2: Energy, Smart Tech & Budget */}
        <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/20 space-y-4">
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-full bg-amber-500 text-slate-950 font-black text-xs flex items-center justify-center shrink-0">
              2
            </span>
            <div>
              <h3 className="text-xs font-extrabold text-[#0B131E] dark:text-white">{pb.step2Title}</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">{pb.step2Sub}</p>
            </div>
          </div>

          {/* Power Source Chips */}
          <div>
            <label className="text-xs font-bold text-slate-600 dark:text-slate-300 block mb-2">
              {pb.energyLabel}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'solar' as const, label: pb.energySolar, icon: Sun },
                { id: 'hybrid' as const, label: pb.energyHybrid, icon: Wind },
                { id: 'grid' as const, label: pb.energyGrid, icon: Zap },
              ].map((e) => {
                const Icon = e.icon;
                return (
                  <button
                    key={e.id}
                    type="button"
                    onClick={() => setEnergy(e.id)}
                    className={`py-2 px-2 rounded-xl text-[11px] font-bold border flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                      energy === e.id
                        ? 'bg-amber-500 text-slate-950 border-amber-500'
                        : 'bg-white dark:bg-[#111C2D] border-slate-200 dark:border-emerald-500/20 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{e.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Well Depth & Budget Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <div className="flex justify-between font-bold mb-1">
                <span className="text-slate-600 dark:text-slate-300">{pb.wellDepthLabel}</span>
                <span className="text-emerald-500" dir="ltr">{wellDepth} m</span>
              </div>
              <input
                type="range"
                min={5}
                max={150}
                value={wellDepth}
                onChange={(e) => setWellDepth(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between font-bold mb-1">
                <span className="text-slate-600 dark:text-slate-300">{pb.budgetLabel}</span>
                <span className="text-amber-500" dir="ltr">${budgetUsd.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min={10000}
                max={500000}
                step={5000}
                value={budgetUsd}
                onChange={(e) => setBudgetUsd(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>
          </div>

          {/* Smart Tech Toggles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
            <button
              type="button"
              onClick={() => setIncludeIot((v) => !v)}
              className={`p-3 rounded-xl border flex items-center gap-2 font-bold cursor-pointer transition-colors ${
                includeIot
                  ? 'bg-emerald-500/15 border-emerald-500 text-emerald-700 dark:text-emerald-300'
                  : 'bg-white dark:bg-[#111C2D] border-slate-200 dark:border-emerald-500/20 text-slate-500'
              }`}
            >
              <Cpu className="w-4 h-4 shrink-0" />
              <span className="truncate">{pb.includeIotLabel}</span>
            </button>

            <button
              type="button"
              onClick={() => setIncludeBattery((v) => !v)}
              className={`p-3 rounded-xl border flex items-center gap-2 font-bold cursor-pointer transition-colors ${
                includeBattery
                  ? 'bg-amber-500/15 border-amber-500 text-amber-700 dark:text-amber-300'
                  : 'bg-white dark:bg-[#111C2D] border-slate-200 dark:border-emerald-500/20 text-slate-500'
              }`}
            >
              <BatteryCharging className="w-4 h-4 shrink-0" />
              <span className="truncate">{pb.includeBatteryLabel}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Step 3: Live Feasibility Verdict, 4 Metrics & Dual Charts */}
      <div className="space-y-5 pt-2">
        <div
          className={`p-4 rounded-2xl border flex items-start gap-3 ${
            analysis.isHighVerdict
              ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-800 dark:text-emerald-200'
              : 'bg-amber-500/10 border-amber-500/40 text-amber-800 dark:text-amber-200'
          }`}
        >
          {analysis.isHighVerdict ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
          ) : (
            <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          )}
          <div>
            <div className="text-sm font-black">
              {analysis.isHighVerdict ? pb.verdictHigh : pb.verdictMod}
            </div>
            <p className="text-xs opacity-90 mt-0.5">
              {analysis.isHighVerdict ? pb.verdictHighDesc : pb.verdictModDesc}
            </p>
          </div>
        </div>

        {/* 4 Key Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/20">
            <span className="text-[11px] text-slate-400 block">{pb.mCapex}</span>
            <span className="text-xl font-black text-[#0B131E] dark:text-white mt-1 block" dir="ltr">
              ${analysis.totalCapex.toLocaleString()}
            </span>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/20">
            <span className="text-[11px] text-slate-400 block">{pb.mAnnualNet}</span>
            <span className="text-xl font-black text-emerald-500 mt-1 block" dir="ltr">
              ${analysis.netAnnualProfit.toLocaleString()}
            </span>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-amber-500/20">
            <span className="text-[11px] text-slate-400 block">{pb.mPayback}</span>
            <span className="text-xl font-black text-amber-500 mt-1 block" dir="ltr">
              {analysis.paybackYears} {pb.yearsUnit}
            </span>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/20">
            <span className="text-[11px] text-slate-400 block">{pb.mImpact}</span>
            <span className="text-xl font-black text-sky-500 mt-1 block" dir="ltr">
              {analysis.waterSavedPct}% • {analysis.co2TonsYr}t
            </span>
          </div>
        </div>

        {/* Dual Interactive Charts */}
        <BuilderCharts
          monthlyData={analysis.monthlyData}
          cashflowData={analysis.cashflowData}
          chart1Title={pb.chart1Title}
          chart1Sub={pb.chart1Sub}
          seriesA={pb.chart1SeriesA}
          seriesB={pb.chart1SeriesB}
          chart2Title={pb.chart2Title}
          chart2Sub={pb.chart2Sub}
          seriesCash={pb.chart2Series}
        />

        {/* Tailored Recommendations */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/20 space-y-2">
          <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-500">
            {pb.recsTitle}
          </div>
          <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>{pb.recDrip}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <span>{pb.recSolar}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
              <span>{pb.recIot}</span>
            </li>
          </ul>
        </div>
      </div>
        </>
      )}
    </section>
  );
};
