'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { DataQualityBadge } from '@/components/DataQualityBadge';
import { useAppStore } from '@/stores/appStore';
import { environmentApi } from '@/services/api';
import { getTranslation } from '@/localization/translations';
import { useGpsLocation } from '@/utils/useGpsLocation';

const TerraMap = dynamic(() => import('@/components/TerraMap').then((m) => m.TerraMap), {
  ssr: false,
  loading: () => (
    <div className="h-[440px] w-full rounded-2xl bg-slate-100 dark:bg-[#111C2D] border border-emerald-500/20 flex items-center justify-center text-xs text-slate-400">
      Loading Living Earth Map...
    </div>
  ),
});
import {
  MapPin,
  Sparkles,
  ArrowRight,
  Sun,
  Sprout,
  Droplets,
  Layers,
  Wind,
  Thermometer,
  Globe2,
  Satellite,
  Loader2,
  Crosshair,
} from 'lucide-react';

type EarthLayer = 'climate' | 'solar' | 'wind' | 'soil' | 'vegetation' | 'water';

export default function MapPage() {
  const { selectedLocation, language } = useAppStore();
  const t = getTranslation(language);
  const mp = t.mapPage;
  const { locating, detectLocation } = useGpsLocation();

  const [activeLayer, setActiveLayer] = useState<EarthLayer>('solar');
  const [envData, setEnvData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function inspectSite() {
      if (!selectedLocation) return;
      setLoading(true);
      try {
        const res = await environmentApi.analyze(
          selectedLocation.latitude,
          selectedLocation.longitude
        );
        setEnvData(res.data);
      } catch {
        // Keep graceful defaults if backend offline
      } finally {
        setLoading(false);
      }
    }
    inspectSite();
  }, [selectedLocation]);

  const layers: Array<{
    id: EarthLayer;
    label: string;
    icon: any;
    metricLabel: string;
    value: string;
    badge: string;
    color: string;
  }> = [
    {
      id: 'solar',
      label: mp.solarLayer,
      icon: Sun,
      metricLabel: mp.solarMetric,
      value: `${envData?.metrics?.annual_solar_radiation_kwh_m2?.toFixed(0) || '1980'} kWh/m²`,
      badge: 'NASA POWER GHI',
      color: 'text-amber-500',
    },
    {
      id: 'climate',
      label: mp.climateLayer,
      icon: Thermometer,
      metricLabel: mp.climateMetric,
      value: `${envData?.metrics?.annual_mean_temperature_c?.toFixed(1) || '21.8'} °C`,
      badge: envData?.climate_classification?.code || 'BWh / Csa',
      color: 'text-rose-500',
    },
    {
      id: 'wind',
      label: mp.windLayer,
      icon: Wind,
      metricLabel: mp.windMetric,
      value: `${envData?.metrics?.annual_mean_wind_speed_ms?.toFixed(1) || '4.4'} m/s`,
      badge: 'IEC Class III-IV',
      color: 'text-sky-500',
    },
    {
      id: 'soil',
      label: mp.soilLayer,
      icon: Layers,
      metricLabel: mp.soilMetric,
      value: `${envData?.soil_profile?.texture_class || 'Sandy Loam'} (pH ${envData?.soil_profile?.soil_ph || '7.1'})`,
      badge: 'SoilGrids',
      color: 'text-emerald-600',
    },
    {
      id: 'vegetation',
      label: mp.vegetationLayer,
      icon: Satellite,
      metricLabel: mp.vegetationMetric,
      value: '0.42',
      badge: 'Sentinel-2',
      color: 'text-green-600',
    },
    {
      id: 'water',
      label: mp.waterLayer,
      icon: Droplets,
      metricLabel: mp.waterMetric,
      value: `${envData?.metrics?.annual_precipitation_mm?.toFixed(0) || '185'} mm/yr`,
      badge: 'FAO-56',
      color: 'text-blue-500',
    },
  ];

  const currentLayerInfo = layers.find((l) => l.id === activeLayer) || layers[0];

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-dark-bg">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <TopBar />

        <main className="p-6 space-y-5 flex-1">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                <Globe2 className="w-4 h-4" />
                <span>{t.shell.livingEarth}</span>
              </div>
              <h1 className="text-xl font-black text-slate-900 dark:text-white mt-0.5">
                {mp.title}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {mp.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={detectLocation}
                disabled={locating}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black transition-colors cursor-pointer disabled:opacity-60"
              >
                {locating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Crosshair className="w-4 h-4" />}
                <span>{locating ? t.gps.locating : t.gps.btnLabel}</span>
              </button>
              <Link
                href="/studio"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                <span>{mp.launchStudio}</span>
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </Link>
            </div>
          </div>

          {/* Interactive Layer Switcher */}
          <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-2.5 shadow-sm overflow-x-auto">
            <div className="flex items-center gap-2 min-w-[650px]">
              {layers.map((layer) => {
                const Icon = layer.icon;
                const active = activeLayer === layer.id;
                return (
                  <button
                    key={layer.id}
                    onClick={() => setActiveLayer(layer.id)}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-dark-surface'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${active ? 'text-white' : layer.color}`} />
                    <span>{layer.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Map + Live Layer Inspector Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
            <div className="lg:col-span-3">
              <TerraMap />
            </div>

            {/* Side Inspector Panel */}
            <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-5 shadow-sm flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600">
                    {mp.layersTitle}
                  </span>
                  {loading ? (
                    <Loader2 className="w-4 h-4 animate-spin text-emerald-600" />
                  ) : (
                    <DataQualityBadge status={t.common.observedLabel} source="NASA" />
                  )}
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-dark-surface border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300">
                    <currentLayerInfo.icon className={`w-4 h-4 ${currentLayerInfo.color}`} />
                    <span>{currentLayerInfo.metricLabel}</span>
                  </div>
                  <div className="text-xl font-black text-slate-900 dark:text-white" dir="ltr">
                    {currentLayerInfo.value}
                  </div>
                  <div className="inline-block px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300">
                    {currentLayerInfo.badge}
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="text-[11px] font-bold text-slate-400 uppercase">
                    {t.common.coordinates}
                  </div>
                  <div className="font-bold text-slate-900 dark:text-white truncate">
                    {selectedLocation?.display_name || t.shell.noLocation}
                  </div>
                  <div className="font-mono text-[11px] text-slate-500" dir="ltr">
                    Lat: {(selectedLocation?.latitude ?? 30.0444).toFixed(4)}° | Lon: {(selectedLocation?.longitude ?? 31.2357).toFixed(4)}°
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <Link
                  href="/studio"
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{mp.launchStudio}</span>
                </Link>
                <Link
                  href="/modules/energy"
                  className="w-full py-2 rounded-xl bg-slate-100 dark:bg-dark-surface hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-xs flex items-center justify-center gap-1.5 transition-all"
                >
                  <Sun className="w-3.5 h-3.5 text-amber-500" />
                  <span>{t.modules.energy}</span>
                </Link>
                <Link
                  href="/modules/agriculture"
                  className="w-full py-2 rounded-xl bg-slate-100 dark:bg-dark-surface hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-xs flex items-center justify-center gap-1.5 transition-all"
                >
                  <Sprout className="w-3.5 h-3.5 text-emerald-500" />
                  <span>{t.modules.agriculture}</span>
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
