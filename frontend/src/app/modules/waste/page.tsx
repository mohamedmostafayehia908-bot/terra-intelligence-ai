'use client';

import React, { useEffect, useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { StatCard } from '@/components/StatCard';
import { wasteApi } from '@/services/api';
import { Recycle, Flame, Sprout, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';

export default function WasteToResourcePage() {
  const [crop, setCrop] = useState('wheat');
  const [grainYield, setGrainYield] = useState(80);
  const [data, setData] = useState<any>(null);

  const calculateWaste = async () => {
    try {
      const res = await wasteApi.analyze({
        crop_type: crop,
        crop_grain_yield_tonnes: grainYield,
        area_ha: 20.0,
      });
      setData(res.data);
    } catch {
      toast.error('Residue valorization analysis failed');
    }
  };

  useEffect(() => {
    calculateWaste();
  }, [crop, grainYield]);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-dark-bg">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <TopBar />

        <main className="p-6 space-y-6 flex-1 max-w-7xl mx-auto w-full">
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Recycle className="w-5 h-5 text-emerald-600" />
              Waste-to-Resource & Biomass Valorization
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Apply FAO Residue-to-Product Ratios (RPR) to calculate sustainable biomass recovery for composting, biochar, and clean thermal bioenergy.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard
              label="Total Crop Residue"
              value={data?.total_biomass_residue_tonnes || '104'}
              unit="Tonnes"
              icon={Recycle}
              color="amber"
              subtext="Calculated via FAO Agronomic Biomass Ratio"
            />
            <StatCard
              label="Sustainable Recoverable"
              value={data?.sustainable_recoverable_residue_tonnes || '72.8'}
              unit="Tonnes"
              icon={Sprout}
              color="emerald"
              subtext="Leaves 30% on-field for soil organic erosion control"
            />
            <StatCard
              label="Finished Organic Compost"
              value={data?.valorization_pathways?.composting?.yield_tonnes || '32.8'}
              unit="Tonnes Humus"
              icon={Recycle}
              color="emerald"
              subtext="Enriches soil microbial nitrogen & water holding"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-5 shadow-sm space-y-2">
              <h4 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                <Sprout className="w-4 h-4 text-emerald-600" />
                Aerobic Composting
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                {data?.valorization_pathways?.composting?.benefit}
              </p>
            </div>

            <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-5 shadow-sm space-y-2">
              <h4 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                <Recycle className="w-4 h-4 text-purple-600" />
                Biochar Pyrolysis
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                {data?.valorization_pathways?.biochar_pyrolysis?.benefit}
              </p>
            </div>

            <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-5 shadow-sm space-y-2">
              <h4 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-amber-600" />
                Thermal Pellet Bioenergy
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                {data?.valorization_pathways?.bioenergy_pellets?.benefit}
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
