'use client';

import React from 'react';
import Link from 'next/link';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { useAppStore } from '@/stores/appStore';
import { getTranslation } from '@/localization/translations';
import {
  Globe2,
  Sun,
  Sprout,
  HeartPulse,
  Droplets,
  Waves,
  Satellite,
  AlertTriangle,
  Mountain,
  Layers,
  Flame,
  Recycle,
  TrendingUp,
  Leaf,
  Bot,
  ArrowRight,
} from 'lucide-react';

export default function ModulesHubPage() {
  const { language } = useAppStore();
  const t = getTranslation(language);

  const modulesList = [
    {
      id: 'environment',
      name: t.modules.environment,
      desc: 'Multi-year climatological synthesis (temperature, precipitation, solar, wind, elevation) and Köppen climate classification.',
      icon: Globe2,
      color: 'emerald',
      href: '/modules/environment',
      status: 'Active',
      standard: 'NASA MERRA-2',
    },
    {
      id: 'energy',
      name: t.modules.energy,
      desc: 'Solar photovoltaic yield (E=A·r·H·PR), wind turbine power law hub extrapolation, and hybrid battery storage sizing.',
      icon: Sun,
      color: 'amber',
      href: '/modules/energy',
      status: 'Active',
      standard: 'IEA PVPS / IEC 61400',
    },
    {
      id: 'agriculture',
      name: t.modules.agriculture,
      desc: 'Rule-based crop suitability evaluation across thermal limits, rainfall thresholds, and soil pH for 32 global crops.',
      icon: Sprout,
      color: 'emerald',
      href: '/modules/agriculture',
      status: 'Active',
      standard: 'FAO Agroclimatic DB',
    },
    {
      id: 'plantHealth',
      name: t.modules.plantHealth,
      desc: 'Computer vision foliar symptom detection (chlorosis, necrosis, spot distribution) with agricultural management guidance.',
      icon: HeartPulse,
      color: 'green',
      href: '/modules/plant-health',
      status: 'Active',
      standard: 'Terra Vision v1.2',
    },
    {
      id: 'irrigation',
      name: t.modules.irrigation,
      desc: 'Reference evapotranspiration (ET0) via FAO-56 Penman-Monteith, dual crop coefficients (ETc), and drip irrigation schedules.',
      icon: Droplets,
      color: 'blue',
      href: '/modules/irrigation',
      status: 'Active',
      standard: 'FAO-56 Standard',
    },
    {
      id: 'water',
      name: t.modules.water,
      desc: 'Precipitation versus evaporative demand, UNEP aridity classification, and standardized water stress index (0-4 scale).',
      icon: Waves,
      color: 'blue',
      href: '/modules/water',
      status: 'Active',
      standard: 'UNEP Aridity',
    },
    {
      id: 'satellite',
      name: t.modules.satellite,
      desc: 'Copernicus Sentinel-2 & Landsat-9 multispectral observation, NDVI canopy greenness calculation, and time-series monitoring.',
      icon: Satellite,
      color: 'purple',
      href: '/modules/satellite',
      status: 'Active',
      standard: 'Sentinel-2 MSI',
    },
    {
      id: 'climate',
      name: t.modules.climate,
      desc: 'Acute and chronic climate hazards assessment aligned with IPCC AR6: heat stress, drought exposure, and heavy rain vulnerability.',
      icon: AlertTriangle,
      color: 'amber',
      href: '/modules/climate',
      status: 'Active',
      standard: 'IPCC AR6 WG2',
    },
    {
      id: 'land',
      name: t.modules.land,
      desc: 'Cadastral polygon geometry drawing, geodesic surface area calculation, slope gradient estimation, and land-use suitability.',
      icon: Mountain,
      color: 'teal',
      href: '/modules/land',
      status: 'Active',
      standard: 'SRTM DEM',
    },
    {
      id: 'digitalTwin',
      name: t.modules.digitalTwin,
      desc: 'Interactive What-If simulation engine allowing multi-parameter adjustments (solar capacity, crops, irrigation efficiency).',
      icon: Layers,
      color: 'purple',
      href: '/modules/digital-twin',
      status: 'Active',
      standard: 'Multi-Physics Coupling',
    },
    {
      id: 'carbon',
      name: t.modules.carbon,
      desc: 'Scope 1 & 2 GHG accounting using IPCC AR6 and FAO coefficients with clean energy displacement and avoidance offsets.',
      icon: Flame,
      color: 'red',
      href: '/modules/carbon',
      status: 'Active',
      standard: 'GHG Protocol / IPCC',
    },
    {
      id: 'waste',
      name: t.modules.waste,
      desc: 'Agricultural residue assessment using FAO residue-to-product ratios (RPR), biochar pyrolysis, and aerobic composting potential.',
      icon: Recycle,
      color: 'emerald',
      href: '/modules/waste',
      status: 'Active',
      standard: 'FAO BEFS Model',
    },
    {
      id: 'market',
      name: t.modules.market,
      desc: 'Transparent agricultural commodity market portal with user-recorded localized prices (strictly zero synthetic fabricated prices).',
      icon: TrendingUp,
      color: 'blue',
      href: '/modules/market',
      status: 'Active',
      standard: 'Verified Data Only',
    },
    {
      id: 'sustainability',
      name: t.modules.sustainability,
      desc: 'Master multi-criteria synthesis planner combining energy, crops, irrigation, and carbon into an executive phased master plan.',
      icon: Leaf,
      color: 'emerald',
      href: '/modules/sustainability',
      status: 'Master Engine',
      standard: 'Terra Multi-Criteria',
    },
    {
      id: 'aiAssistant',
      name: t.nav.aiAssistant,
      desc: 'Conversational scientific assistant grounded in live location climatology with multi-provider and offline expert fallback.',
      icon: Bot,
      color: 'emerald',
      href: '/modules/ai-assistant',
      status: 'Active',
      standard: 'Multi-LLM Grounding',
    },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-dark-bg">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <TopBar />

        <main className="p-6 space-y-6 flex-1 max-w-7xl mx-auto w-full">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Terra Intelligence Analytics Hub
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Select any specialized analytical module to inspect scientific models, input parameters, and generated recommendations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {modulesList.map((m) => {
              const Icon = m.icon;
              return (
                <Link
                  key={m.id}
                  href={m.href}
                  className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-emerald-500/50 dark:hover:border-emerald-500/50 transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-dark-surface text-slate-700 dark:text-slate-300 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-950/60 group-hover:text-emerald-600 transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border border-emerald-300/40">
                        {m.standard}
                      </span>
                    </div>

                    <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-1.5 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {m.name}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {m.desc}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    <span>{t.modulesExtra.launchAnalysis}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform rtl:rotate-180" />
                  </div>
                </Link>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
}
