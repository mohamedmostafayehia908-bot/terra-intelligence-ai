'use client';

import React, { useEffect, useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { StatCard } from '@/components/StatCard';
import { DataQualityBadge } from '@/components/DataQualityBadge';
import { useAppStore } from '@/stores/appStore';
import { waterApi } from '@/services/api';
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
  const { selectedLocation } = useAppStore();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);

  const fetchWaterData = async () => {
    if (!selectedLocation) return;
    setLoading(true);
    try {
      const res = await waterApi.analyze(selectedLocation.latitude, selectedLocation.longitude);
      setData(res.data);
    } catch {
      toast.error('Failed to load water analysis');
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
                Water Resource & Hydrological Aridity Intelligence
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Evaluate atmospheric evaporative demand against localized rainfall to determine UNEP Aridity Index and water stress categories.
              </p>
            </div>

            <DataQualityBadge status="Observed / Model-Derived Hydrology" source="NASA POWER & UNEP" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              label="Annual Precipitation"
              value={data?.annual_precipitation_mm?.toFixed(0) || '380'}
              unit="mm/yr"
              icon={Droplet}
              color="blue"
              subtext="Surface Infiltration Source"
            />
            <StatCard
              label="Potential Evaporation (PET)"
              value={data?.annual_potential_evapotranspiration_mm?.toFixed(0) || '1450'}
              unit="mm/yr"
              icon={Waves}
              color="amber"
              subtext="Hargreaves-Samani Evaporative Demand"
            />
            <StatCard
              label="UNEP Aridity Index (P/PET)"
              value={data?.aridity_index || '0.26'}
              unit="Index"
              icon={AlertTriangle}
              color="amber"
              subtext={data?.unep_climate_zone || 'Semi-Arid Zone'}
            />
            <StatCard
              label="Water Stress Level"
              value={data?.water_stress_level?.split(' ')[0] || 'Medium'}
              unit="Stress"
              icon={ShieldCheck}
              color="emerald"
              subtext={`Index Score: ${data?.water_stress_index || '2.5'} / 4.0`}
            />
          </div>

          {/* Monthly Water Balance Chart */}
          <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-2">
              Monthly Hydrological Balance (Precipitation vs Potential Evapotranspiration)
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Negative values indicate atmospheric water deficits requiring stored irrigation buffer.
            </p>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data?.monthly_balance || []}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="precipitation_mm" name="Rainfall (mm)" fill="#3b82f6" />
                  <Bar dataKey="potential_evapotranspiration_mm" name="Evaporative Demand (mm)" fill="#f59e0b" opacity={0.6} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
