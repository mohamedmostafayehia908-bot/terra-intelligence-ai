'use client';

import React from 'react';
import Link from 'next/link';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { TerraMap } from '@/components/TerraMap';
import { useAppStore } from '@/stores/appStore';
import { getTranslation } from '@/localization/translations';
import {
  MapPin,
  Sparkles,
  ArrowRight,
  Sun,
  Sprout,
  Droplets,
  Layers,
  Leaf,
} from 'lucide-react';

export default function MapPage() {
  const { selectedLocation, language } = useAppStore();
  const t = getTranslation(language);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-dark-bg">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <TopBar />

        <main className="p-6 space-y-6 flex-1">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <MapPin className="w-5 h-5 text-emerald-600" />
                Global Location Intelligence Map
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Click anywhere on Earth or search by address to pin a site and trigger multi-source environmental synthesis.
              </p>
            </div>

            {/* Quick Action Link */}
            <Link
              href="/modules/sustainability"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-sm transition-all"
            >
              <Leaf className="w-4 h-4" />
              <span>Generate Master Sustainability Plan</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Interactive Global Leaflet Map */}
          <TerraMap />

          {/* Selected Location Summary Card & Quick Analysis Launchers */}
          {selectedLocation && (
            <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] uppercase tracking-wider font-bold text-emerald-600 dark:text-emerald-400">
                    Active Coordinates Selected
                  </span>
                  <h2 className="text-lg font-extrabold text-slate-900 dark:text-white mt-0.5">
                    {selectedLocation.display_name}
                  </h2>
                  <p className="text-xs text-slate-500 font-mono mt-1">
                    Latitude: {selectedLocation.latitude.toFixed(4)}° | Longitude: {selectedLocation.longitude.toFixed(4)}°
                  </p>
                </div>

                {/* Analytical Launchers */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <Link
                    href="/modules/environment"
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-dark-surface dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold transition-colors"
                  >
                    <span>Environmental Climatology</span>
                  </Link>
                  <Link
                    href="/modules/energy"
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 text-xs font-semibold border border-amber-200 dark:border-amber-800 transition-colors"
                  >
                    <Sun className="w-3.5 h-3.5 text-amber-600" />
                    <span>Solar & Wind Yield</span>
                  </Link>
                  <Link
                    href="/modules/agriculture"
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 text-xs font-semibold border border-emerald-200 dark:border-emerald-800 transition-colors"
                  >
                    <Sprout className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Crop Suitability</span>
                  </Link>
                  <Link
                    href="/modules/digital-twin"
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 dark:bg-purple-950/40 text-purple-800 dark:text-purple-300 text-xs font-semibold border border-purple-200 dark:border-purple-800 transition-colors"
                  >
                    <Layers className="w-3.5 h-3.5 text-purple-600" />
                    <span>Digital Twin Simulation</span>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
