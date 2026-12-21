'use client';

import React, { useEffect, useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { StatCard } from '@/components/StatCard';
import { DataQualityBadge } from '@/components/DataQualityBadge';
import { useAppStore } from '@/stores/appStore';
import { waterApi } from '@/services/api';
import { getTranslation } from '@/localization/translations';
import { localizeBackendText } from '@/localization/backend_i18n';
import { Waves, Droplet, AlertTriangle, ShieldCheck, RefreshCw } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import toast from 'react-hot-toast';

export default function WaterModulePage() {
  const { selectedLocation, language } = useAppStore();
  const t = getTranslation(language);
  const em = t.extraModules;
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);

  const fetchWaterData = async () => {
    if (!selectedLocation) return;
    setLoading(true);
    try {
      const res = await waterApi.analyze(selectedLocation.latitude, selectedLocation.longitude);
      setData(res.data);
    } catch {
      toast.error(t.auditStrings.waterFailed);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWaterData();
  }, [selectedLocation]);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-dark-bg">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <TopBar />

        <main className="p-6 space-y-6 flex-1 max-w-7xl mx-auto w-full">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Waves className="w-5 h-5 text-blue-500" />
                {em.waterTitle}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {em.waterSubtitle}
              </p>
            </div>

            <DataQualityBadge status={t.common.observedLabel} source="NASA POWER & UNEP" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              label={em.annualPrecip}
              value={data?.annual_precipitation_mm != null ? Number(data.annual_precipitation_mm).toFixed(0) : '380'}
              unit="mm/yr"
              icon={Droplet}
              color="blue"
              subtext="NASA POWER"
            />
            <StatCard
              label={em.potentialEvap}
              value={data?.annual_potential_evapotranspiration_mm != null ? Number(data.annual_potential_evapotranspiration_mm).toFixed(0) : '1450'}
              unit="mm/yr"
              icon={Waves}
              color="amber"
              subtext="Hargreaves-Samani PET"
            />
            <StatCard
              label={em.aridityIndex}
              value={data?.aridity_index != null ? Number(data.aridity_index).toFixed(2) : '0.26'}
              unit="P/PET"
              icon={AlertTriangle}
              color="amber"
              subtext={localizeBackendText(data?.unep_climate_zone, language) || t.modulesExtra.semiAridZone}
            />
            <StatCard
              label={em.waterStressLevel}
              value={localizeBackendText(data?.water_stress_level, language) || t.modulesExtra.mediumLevel}
              icon={ShieldCheck}
              color="emerald"
              subtext={`${data?.water_stress_index ?? '2.5'} / 4.0`}
            />
          </div>

          {/* Monthly Water Balance Chart */}
          <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-2">
              {em.waterBalanceTitle}
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              {em.waterBalanceSub}
            </p>

            <div className="h-64 w-full" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data?.monthly_balance || []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0B131E', borderColor: '#334155', color: '#f8fafc', borderRadius: '12px' }}
                    labelStyle={{ color: '#f8fafc', fontWeight: 700 }}
                  />
                  <Bar dataKey="precipitation_mm" name={`${em.annualPrecip} (mm)`} fill="#3b82f6" radius={[4, 4, 0, 0]} isAnimationActive={false} />
                  <Bar dataKey="potential_evapotranspiration_mm" name={`${em.potentialEvap} (mm)`} fill="#f59e0b" radius={[4, 4, 0, 0]} isAnimationActive={false} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
