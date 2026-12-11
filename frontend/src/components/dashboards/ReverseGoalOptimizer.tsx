'use client';

import React, { useMemo, useState } from 'react';
import { useAppStore } from '@/stores/appStore';
import { projectsApi } from '@/services/api';
import { getTranslation } from '@/localization/translations';
import { CROPS_CATALOG, CropCatalogItem, getLocalizedCropName } from '@/data/crops_catalog';
import {
  Sparkles,
  TrendingUp,
  Droplets,
  Leaf,
  Save,
  Zap,
  CheckCircle2,
} from 'lucide-react';
import toast from 'react-hot-toast';

interface OptimizedBlueprint {
  strategyKey: 'roi' | 'water' | 'climate';
  strategyTitle: string;
  crop: CropCatalogItem;
  irrigation: 'drip' | 'sprinkler';
  energy: 'solar' | 'hybrid';
  matchScore: number;
  capexUsd: number;
  netProfitYr: number;
  paybackYrs: number;
  waterM3Yr: number;
  solarKw: number;
  co2TonsYr: number;
}

export const ReverseGoalOptimizer: React.FC<{ envData?: any }> = ({ envData }) => {
  const { language, selectedLocation } = useAppStore();
  const t = getTranslation(language);
  const opt = t.optimizer;
  const pb = t.projectBuilder;

  const [areaUnit, setAreaUnit] = useState<'ha' | 'feddan'>('ha');
  const [areaValue, setAreaValue] = useState<number>(10);
  const [maxBudget, setMaxBudget] = useState<number>(65000);
  const [waterAvail, setWaterAvail] = useState<'low' | 'medium' | 'high'>('medium');
  const [salinityEc, setSalinityEc] = useState<number>(2.5);
  const [targetPayback, setTargetPayback] = useState<number>(4.0);
  const [savingKey, setSavingKey] = useState<string | null>(null);

  const areaHa = areaUnit === 'feddan' ? areaValue * 0.42 : areaValue;
  const siteTemp = envData?.metrics?.annual_mean_temperature_c ?? 23.5;

  const plans = useMemo<OptimizedBlueprint[]>(() => {
    const candidates: Array<{
      crop: CropCatalogItem;
      matchScore: number;
      capexUsd: number;
      netProfitYr: number;
      paybackYrs: number;
      waterM3Yr: number;
      solarKw: number;
      co2TonsYr: number;
      energy: 'solar' | 'hybrid';
      roiScore: number;
      waterScore: number;
      climateScore: number;
    }> = [];

    for (const crop of CROPS_CATALOG) {
      // Thermal + Salinity fit score
      let match = 96;
      if (siteTemp < crop.temp_optimal_min) {
        match -= Math.min(50, (crop.temp_optimal_min - siteTemp) * 4.5);
      } else if (siteTemp > crop.temp_optimal_max) {
        match -= Math.min(50, (siteTemp - crop.temp_optimal_max) * 4.5);
      }
      if (salinityEc > crop.salinity_tolerance_ds_m) {
        match -= Math.min(40, (salinityEc - crop.salinity_tolerance_ds_m) * 12);
      }
      if (waterAvail === 'low' && crop.water_mid_mm > 800) {
        match -= 20;
      }
      match = Math.max(20, Math.min(99, Math.round(match)));

      const useHybrid = maxBudget >= areaHa * 4800;
      const energy: 'solar' | 'hybrid' = useHybrid ? 'hybrid' : 'solar';
      const irrigCapexHa = 2100; // precision drip
      const energyCapexHa = useHybrid ? 2600 : 1850;
      const capexUsd = Math.round(areaHa * (irrigCapexHa + energyCapexHa) + 1800);

      const waterMult = 0.58;
      const waterM3Yr = Math.round(areaHa * crop.water_mid_mm * 10 * waterMult);
      const solarKw = Math.max(5, Math.round(areaHa * (useHybrid ? 8.5 : 6.2)));
      const co2TonsYr = Number((areaHa * (useHybrid ? 4.5 : 3.2)).toFixed(1));

      const annualRev = Math.round(areaHa * crop.est_revenue_per_ha * 1.18 * (match / 90) + areaHa * (useHybrid ? 840 : 620));
      const annualOpex = Math.round(capexUsd * 0.06 + areaHa * 320);
      const netProfitYr = Math.max(900, annualRev - annualOpex);
      const paybackYrs = Number((capexUsd / netProfitYr).toFixed(1));

      const budgetPenalty = capexUsd > maxBudget ? 0.55 : 1.0;
      const paybackBonus = paybackYrs <= targetPayback ? 1.15 : 0.85;

      const roiScore = (netProfitYr / Math.max(1, capexUsd)) * match * budgetPenalty * paybackBonus;
      const waterScore = (1500 / Math.max(250, crop.water_mid_mm)) * match * budgetPenalty;
      const climateScore = (co2TonsYr * 4 + (1000 / Math.max(250, crop.water_mid_mm)) * 12) * (match / 85);

      candidates.push({
        crop,
        matchScore: match,
        capexUsd,
        netProfitYr,
        paybackYrs,
        waterM3Yr,
        solarKw,
        co2TonsYr,
        energy,
        roiScore,
        waterScore,
        climateScore,
      });
    }

    const bestRoi = [...candidates].sort((a, b) => b.roiScore - a.roiScore)[0];
    const bestWater = [...candidates]
      .filter((c) => c.crop.name !== bestRoi.crop.name)
      .sort((a, b) => b.waterScore - a.waterScore)[0] || bestRoi;
    const bestClimate = [...candidates]
      .filter((c) => c.crop.name !== bestRoi.crop.name && c.crop.name !== bestWater.crop.name)
      .sort((a, b) => b.climateScore - a.climateScore)[0] || bestRoi;

    return [
      {
        strategyKey: 'roi',
        strategyTitle: opt.planMaxRoi,
        crop: bestRoi.crop,
        irrigation: 'drip',
        energy: bestRoi.energy,
        matchScore: bestRoi.matchScore,
        capexUsd: bestRoi.capexUsd,
        netProfitYr: bestRoi.netProfitYr,
        paybackYrs: bestRoi.paybackYrs,
        waterM3Yr: bestRoi.waterM3Yr,
        solarKw: bestRoi.solarKw,
        co2TonsYr: bestRoi.co2TonsYr,
      },
      {
        strategyKey: 'water',
        strategyTitle: opt.planMinWater,
        crop: bestWater.crop,
        irrigation: 'drip',
        energy: bestWater.energy,
        matchScore: bestWater.matchScore,
        capexUsd: bestWater.capexUsd,
        netProfitYr: bestWater.netProfitYr,
        paybackYrs: bestWater.paybackYrs,
        waterM3Yr: bestWater.waterM3Yr,
        solarKw: bestWater.solarKw,
        co2TonsYr: bestWater.co2TonsYr,
      },
      {
        strategyKey: 'climate',
        strategyTitle: opt.planMaxClimate,
        crop: bestClimate.crop,
        irrigation: 'drip',
        energy: bestClimate.energy,
        matchScore: bestClimate.matchScore,
        capexUsd: bestClimate.capexUsd,
        netProfitYr: bestClimate.netProfitYr,
        paybackYrs: bestClimate.paybackYrs,
        waterM3Yr: bestClimate.waterM3Yr,
        solarKw: bestClimate.solarKw,
        co2TonsYr: bestClimate.co2TonsYr,
      },
    ];
  }, [areaHa, maxBudget, waterAvail, salinityEc, targetPayback, siteTemp, opt]);

  const handleSavePlan = async (plan: OptimizedBlueprint) => {
    setSavingKey(plan.strategyKey);
    const cropLabel = getLocalizedCropName(plan.crop, language);
    const title = `${plan.strategyTitle}: ${cropLabel}`;
    const newProj = {
      id: `proj-opt-${plan.strategyKey}-${Date.now()}`,
      name: title,
      category: 'agriculture',
      description: `${title} (${plan.crop.scientific_name}) — ${areaHa.toFixed(1)} ha, ${plan.solarKw} kWp, ${plan.waterM3Yr.toLocaleString()} m³/yr.`,
      location_name: selectedLocation?.display_name || t.auditStrings.customBoundary,
      status: 'planning',
      budget_usd: plan.capexUsd,
      timeline_months: Math.max(6, Math.round(plan.paybackYrs * 4)),
      progress_pct: 25,
      goals: [opt.whyChosen, pb.recDrip, pb.recSolar],
      tasks: [
        { id: 't-opt-1', title: pb.step1Title, completed: true, milestone: 'Phase 1' },
        { id: 't-opt-2', title: pb.step2Title, completed: false, milestone: 'Phase 2' },
      ],
      environmental_impact: `${plan.co2TonsYr} tCO₂e/yr`,
      economic_roi: `${plan.paybackYrs} ${opt.yearsUnit}`,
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
    toast.success(opt.savedToast);
    setSavingKey(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-500/30 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{opt.badge}</span>
          </span>
          <h3 className="text-lg font-black text-[#0B131E] dark:text-white">{opt.title}</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{opt.subtitle}</p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/20 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 shrink-0">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>{opt.scanningText}</span>
        </span>
      </div>

      {/* Constraints Input Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/20 text-xs">
        <div>
          <label className="font-bold text-slate-600 dark:text-slate-300 block mb-1">
            {opt.areaLabel} ({areaUnit === 'ha' ? pb.areaUnitHa : pb.areaUnitFeddan})
          </label>
          <div className="flex gap-1.5">
            <input
              type="number"
              min={1}
              max={500}
              value={areaValue}
              onChange={(e) => setAreaValue(Math.max(1, Number(e.target.value)))}
              className="w-full px-2.5 py-2 rounded-xl bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 text-[#0B131E] dark:text-white font-mono font-bold"
            />
            <div className="inline-flex rounded-xl bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 p-0.5 shrink-0">
              <button
                type="button"
                onClick={() => setAreaUnit('ha')}
                className={`px-2 py-1 rounded-lg text-[10px] font-bold cursor-pointer ${
                  areaUnit === 'ha' ? 'bg-emerald-600 text-white' : 'text-slate-500'
                }`}
              >
                ha
              </button>
              <button
                type="button"
                onClick={() => setAreaUnit('feddan')}
                className={`px-2 py-1 rounded-lg text-[10px] font-bold cursor-pointer ${
                  areaUnit === 'feddan' ? 'bg-emerald-600 text-white' : 'text-slate-500'
                }`}
              >
                fed
              </button>
            </div>
          </div>
        </div>

        <div>
          <label className="font-bold text-slate-600 dark:text-slate-300 block mb-1">
            {opt.budgetLabel}
          </label>
          <input
            type="number"
            min={5000}
            step={5000}
            value={maxBudget}
            onChange={(e) => setMaxBudget(Math.max(5000, Number(e.target.value)))}
            className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 text-[#0B131E] dark:text-white font-mono font-bold"
          />
        </div>

        <div>
          <label className="font-bold text-slate-600 dark:text-slate-300 block mb-1">
            {opt.waterAvailLabel}
          </label>
          <select
            value={waterAvail}
            onChange={(e) => setWaterAvail(e.target.value as 'low' | 'medium' | 'high')}
            className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 text-[#0B131E] dark:text-white font-bold"
          >
            <option value="low">{opt.waterLow}</option>
            <option value="medium">{opt.waterMed}</option>
            <option value="high">{opt.waterHigh}</option>
          </select>
        </div>

        <div>
          <label className="font-bold text-slate-600 dark:text-slate-300 block mb-1">
            {opt.salinityLabel}: <span className="font-mono text-amber-500">{salinityEc}</span>
          </label>
          <input
            type="range"
            min={0.5}
            max={12}
            step={0.5}
            value={salinityEc}
            onChange={(e) => setSalinityEc(Number(e.target.value))}
            className="w-full accent-emerald-600 mt-2"
          />
        </div>

        <div>
          <label className="font-bold text-slate-600 dark:text-slate-300 block mb-1">
            {opt.maxPaybackLabel}: <span className="font-mono text-emerald-500">{targetPayback}</span>
          </label>
          <input
            type="range"
            min={1.5}
            max={8}
            step={0.5}
            value={targetPayback}
            onChange={(e) => setTargetPayback(Number(e.target.value))}
            className="w-full accent-amber-500 mt-2"
          />
        </div>
      </div>

      {/* Top 3 Winning Blueprint Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {plans.map((plan) => {
          const Icon =
            plan.strategyKey === 'roi' ? TrendingUp : plan.strategyKey === 'water' ? Droplets : Leaf;
          const accent =
            plan.strategyKey === 'roi'
              ? 'border-amber-500/40 bg-amber-500/5'
              : plan.strategyKey === 'water'
              ? 'border-sky-500/40 bg-sky-500/5'
              : 'border-emerald-500/40 bg-emerald-500/5';
          const badgeColor =
            plan.strategyKey === 'roi'
              ? 'bg-amber-500/15 text-amber-600 dark:text-amber-300'
              : plan.strategyKey === 'water'
              ? 'bg-sky-500/15 text-sky-600 dark:text-sky-300'
              : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300';

          return (
            <div
              key={plan.strategyKey}
              className={`rounded-2xl border p-5 flex flex-col justify-between space-y-4 ${accent}`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-extrabold ${badgeColor}`}>
                    <Icon className="w-3.5 h-3.5" />
                    <span>{plan.strategyTitle}</span>
                  </span>
                  <span className="text-xs font-mono font-black text-emerald-600 dark:text-emerald-400">
                    {plan.matchScore}% {opt.matchScore}
                  </span>
                </div>

                <div>
                  <h4 className="text-base font-black text-[#0B131E] dark:text-white">
                    {getLocalizedCropName(plan.crop, language)}
                  </h4>
                  <p className="text-[11px] italic text-slate-500 dark:text-slate-400">
                    {plan.crop.scientific_name}
                  </p>
                </div>

                {/* Match Score Progress Bar */}
                <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-emerald-500"
                    style={{ width: `${plan.matchScore}%` }}
                  />
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                  <div className="p-2.5 rounded-xl bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/15">
                    <span className="text-[10px] text-slate-500 block">{opt.estCapex}</span>
                    <span className="font-black font-mono text-[#0B131E] dark:text-white">
                      ${plan.capexUsd.toLocaleString()}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/15">
                    <span className="text-[10px] text-slate-500 block">{opt.estProfitYr}</span>
                    <span className="font-black font-mono text-emerald-600 dark:text-emerald-400">
                      ${plan.netProfitYr.toLocaleString()}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/15">
                    <span className="text-[10px] text-slate-500 block">{opt.paybackYrs}</span>
                    <span className="font-black font-mono text-amber-600 dark:text-amber-400">
                      {plan.paybackYrs} {opt.yearsUnit}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/15">
                    <span className="text-[10px] text-slate-500 block">{opt.waterDemand}</span>
                    <span className="font-black font-mono text-sky-600 dark:text-sky-400">
                      {plan.waterM3Yr.toLocaleString()} m³
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-300 pt-1">
                  <span className="flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 text-amber-500" />
                    {opt.solarSize}: <strong>{plan.solarKw} kWp</strong>
                  </span>
                  <span className="flex items-center gap-1">
                    <Leaf className="w-3.5 h-3.5 text-emerald-500" />
                    {opt.co2Saved}: <strong>{plan.co2TonsYr} t/yr</strong>
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleSavePlan(plan)}
                disabled={savingKey === plan.strategyKey}
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{opt.savePlanBtn}</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
