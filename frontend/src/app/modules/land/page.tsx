'use client';

import React, { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { StatCard } from '@/components/StatCard';
import { DataQualityBadge } from '@/components/DataQualityBadge';
import { landApi } from '@/services/api';
import { useAppStore } from '@/stores/appStore';
import { getTranslation } from '@/localization/translations';
import { Mountain, Layers, ShieldCheck, Ruler, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function LandAnalysisPage() {
  const { language } = useAppStore();
  const t = getTranslation(language);
  const em = t.extraModules;
  const [areaKm2, setAreaKm2] = useState<number>(2.5);
  const [data, setData] = useState<any>({
    parcel_name: 'Selected Agricultural Demonstration Parcel',
    area: { square_kilometers: 2.5, hectares: 250.0, acres: 617.76 },
    topography: {
      mean_elevation_meters: 135.0,
      estimated_slope_pct: 1.8,
      slope_classification: 'Flat to Gently Undulating (< 2%)',
    },
    suitability_ratings: {
      solar_photovoltaic_score: 94.0,
      agricultural_cultivation_score: 88.0,
      wind_farm_layout_score: 72.0,
    },
    legal_regulatory_disclaimer:
      'Notice: Terra Intelligence AI does not certify legal cadastral title, municipal zoning ordinances, or regulatory construction permits.',
  });

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-dark-bg">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <TopBar />

        <main className="p-6 space-y-6 flex-1 max-w-7xl mx-auto w-full">
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Mountain className="w-5 h-5 text-teal-600" />
              {em.landTitle}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {em.landSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              label={em.parcelArea}
              value={data.area.hectares}
              unit="ha"
              icon={Ruler}
              color="emerald"
              subtext={`${data.area.acres} Acres / ${data.area.square_kilometers} km²`}
            />
            <StatCard
              label={em.meanElevation}
              value={data.topography.mean_elevation_meters}
              unit="m a.s.l."
              icon={Mountain}
              color="blue"
              subtext="SRTM Global DEM"
            />
            <StatCard
              label={em.slopeGradient}
              value={data.topography.estimated_slope_pct}
              unit="%"
              icon={Layers}
              color="emerald"
              subtext={data.topography.slope_classification}
            />
            <StatCard
              label={em.solarLandSuitability}
              value={data.suitability_ratings.solar_photovoltaic_score}
              unit="/ 100"
              icon={ShieldCheck}
              color="amber"
              subtext="SRTM + Slope"
            />
          </div>

          <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-2xl p-4 text-xs text-amber-800 dark:text-amber-300">
            <p className="font-semibold">{data.legal_regulatory_disclaimer}</p>
          </div>
        </main>
      </div>
    </div>
  );
}
