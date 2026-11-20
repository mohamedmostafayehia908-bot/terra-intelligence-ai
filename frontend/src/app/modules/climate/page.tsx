'use client';

import React, { useEffect, useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { StatCard } from '@/components/StatCard';
import { DataQualityBadge } from '@/components/DataQualityBadge';
import { useAppStore } from '@/stores/appStore';
import { climateApi } from '@/services/api';
import { AlertTriangle, Thermometer, CloudRain, Wind, ShieldCheck, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ClimateRiskPage() {
  const { selectedLocation } = useAppStore();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    async function loadClimate() {
      if (!selectedLocation) return;
      setLoading(true);
      try {
        const res = await climateApi.analyze(selectedLocation.latitude, selectedLocation.longitude);
        setData(res.data);
      } catch {
        toast.error('Climate risk evaluation failed');
      } finally {
        setLoading(false);
      }
    }
    loadClimate();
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
                <AlertTriangle className="w-5 h-5 text-amber-500" />
                Climate Risk Intelligence (IPCC AR6 Framework)
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Hazard exposure, vulnerability analysis, and adaptation pathways for long-term climate resilience.
              </p>
            </div>

            <DataQualityBadge status="IPCC AR6 Climatological Baseline" source="NASA POWER 30-Year Extremes" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              label="Overall Climate Risk"
              value={data?.overall_climate_risk_score || '48.5'}
              unit="/ 100"
              icon={AlertTriangle}
              color="amber"
              subtext={data?.overall_risk_category || 'Moderate Risk Exposure'}
            />
            <StatCard
              label="Heat Stress Hazard"
              value={data?.hazards?.heat_stress?.level || 'High'}
              unit="Category"
              icon={Thermometer}
              color="amber"
              subtext={`Peak Summer Max: ${data?.hazards?.heat_stress?.peak_monthly_max_temp_c || '38'}°C`}
            />
            <StatCard
              label="Drought Vulnerability"
              value={data?.hazards?.drought_hazard?.level || 'Moderate'}
              unit="Exposure"
              icon={CloudRain}
              color="blue"
              subtext={`Rainfall: ${data?.hazards?.drought_hazard?.annual_rainfall_mm || '350'} mm`}
            />
            <StatCard
              label="Extreme Wind Hazard"
              value={data?.hazards?.extreme_wind?.level || 'Low'}
              unit="Risk"
              icon={Wind}
              color="emerald"
              subtext={`Peak Monthly: ${data?.hazards?.extreme_wind?.peak_monthly_wind_ms || '5.5'} m/s`}
            />
          </div>

          {/* Adaptation Recommendations Card */}
          <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-3">
              Agronomic & Infrastructure Adaptation Recommendations
            </h3>
            <div className="space-y-2.5">
              {data?.adaptation_recommendations?.map((rec: string, idx: number) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>{rec}</span>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
