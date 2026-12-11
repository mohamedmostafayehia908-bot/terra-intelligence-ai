'use client';

import React, { useEffect, useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { StatCard } from '@/components/StatCard';
import { wasteApi } from '@/services/api';
import { useAppStore } from '@/stores/appStore';
import { getTranslation } from '@/localization/translations';
import { localizeBackendText } from '@/localization/backend_i18n';
import { Recycle, Flame, Sprout, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';

export default function WasteToResourcePage() {
  const { language } = useAppStore();
  const t = getTranslation(language);
  const em = t.extraModules;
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
      toast.error(t.auditStrings.wasteFailed);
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
              {em.wasteTitle}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {em.wasteSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard
              label={em.totalResidue}
              value={data?.total_biomass_residue_tonnes || '104'}
              unit="t"
              icon={Recycle}
              color="amber"
              subtext="FAO RPR"
            />
            <StatCard
              label={em.recoverableResidue}
              value={data?.sustainable_recoverable_residue_tonnes || '72.8'}
              unit="t"
              icon={Sprout}
              color="emerald"
              subtext="70% Recoverable"
            />
            <StatCard
              label={em.finishedCompost}
              value={data?.valorization_pathways?.composting?.yield_tonnes || '32.8'}
              unit="t"
              icon={Recycle}
              color="emerald"
              subtext={em.aerobicComposting}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-5 shadow-sm space-y-2">
              <h4 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                <Sprout className="w-4 h-4 text-emerald-600" />
                {em.aerobicComposting}
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                {localizeBackendText(data?.valorization_pathways?.composting?.benefit, language)}
              </p>
            </div>

            <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-5 shadow-sm space-y-2">
              <h4 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                <Recycle className="w-4 h-4 text-purple-600" />
                {em.biocharPyrolysis}
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                {localizeBackendText(data?.valorization_pathways?.biochar_pyrolysis?.benefit, language)}
              </p>
            </div>

            <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-5 shadow-sm space-y-2">
              <h4 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-amber-600" />
                {em.thermalPellets}
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                {localizeBackendText(data?.valorization_pathways?.bioenergy_pellets?.benefit, language)}
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
