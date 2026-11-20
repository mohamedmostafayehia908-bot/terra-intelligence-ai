'use client';

import React, { useEffect, useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { StatCard } from '@/components/StatCard';
import { DataQualityBadge } from '@/components/DataQualityBadge';
import { useAppStore } from '@/stores/appStore';
import { satelliteApi } from '@/services/api';
import { Satellite, Eye, Layers, Calendar, CheckCircle2 } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import toast from 'react-hot-toast';

export default function SatelliteModulePage() {
  const { selectedLocation } = useAppStore();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    async function loadSatData() {
      if (!selectedLocation) return;
      setLoading(true);
      try {
        const res = await satelliteApi.analyze(selectedLocation.latitude, selectedLocation.longitude);
        setData(res.data);
      } catch {
        toast.error('Failed to query satellite earth observation');
      } finally {
        setLoading(false);
      }
    }
    loadSatData();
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
                <Satellite className="w-5 h-5 text-purple-500" />
                Satellite Remote Sensing & Vegetation Indices
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Earth observation monitoring from Copernicus Sentinel-2 Multi-Spectral Instrument (MSI) and Landsat-9 OLI sensors.
              </p>
            </div>

            <DataQualityBadge status="Sentinel-2 L2A Reflectance" source="ESA Copernicus Data Space" />
          </div>

          {/* Key Observation Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              label="Latest NDVI Mean"
              value={data?.latest_observation?.ndvi_mean || '0.52'}
              unit="Index (-1 to +1)"
              icon={Eye}
              color="emerald"
              subtext={data?.latest_observation?.vegetation_status || 'Healthy Vegetative Canopy'}
            />
            <StatCard
              label="Enhanced Veg Index (EVI)"
              value={data?.latest_observation?.evi_mean || '0.38'}
              unit="EVI"
              icon={Layers}
              color="purple"
              subtext="Reduced Atmospheric Aerosol Sensitivity"
            />
            <StatCard
              label="Spatial Resolution"
              value="10.0"
              unit="Meters / Pixel"
              icon={Satellite}
              color="blue"
              subtext="Visible & Near-Infrared Bands (B2, B3, B4, B8)"
            />
            <StatCard
              label="Cloud Cover Fraction"
              value={data?.latest_observation?.cloud_cover_pct || '3.5'}
              unit="%"
              icon={CheckCircle2}
              color="emerald"
              subtext="Clear Sky Surface Observation"
            />
          </div>

          {/* Multi-temporal NDVI Trajectory */}
          <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-2">
              Multi-Temporal NDVI Greenness Trajectory
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Historical Sentinel-2 satellite passes demonstrating canopy biomass progression over time.
            </p>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data?.multitemporal_trend || []}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                  <XAxis dataKey="acquisition_date" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 1]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="ndvi_mean" name="NDVI Value" stroke="#10b981" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
