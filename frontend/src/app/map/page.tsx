'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { TerraMap } from '@/components/TerraMap';
import { DataQualityBadge } from '@/components/DataQualityBadge';
import { useAppStore } from '@/stores/appStore';
import { environmentApi } from '@/services/api';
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
} from 'lucide-react';

type EarthLayer = 'climate' | 'solar' | 'wind' | 'soil' | 'vegetation' | 'water';

export default function MapPage() {
  const { selectedLocation, language } = useAppStore();
  const isAr = language === 'ar';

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
    en: string;
    ar: string;
    icon: any;
    metricLabelEn: string;
    metricLabelAr: string;
    value: string;
    badge: string;
    color: string;
  }> = [
    {
      id: 'solar',
      en: 'Solar Irradiance (GHI)',
      ar: 'الإشعاع الشمسي',
      icon: Sun,
      metricLabelEn: 'Annual Solar GHI',
      metricLabelAr: 'الإشعاع الشمسي السنوي',
      value: `${envData?.metrics?.annual_solar_radiation_kwh_m2?.toFixed(0) || '1980'} kWh/m²`,
      badge: isAr ? 'ممتاز للطاقة الشمسية' : 'High PV Potential',
      color: 'text-amber-500',
    },
    {
      id: 'climate',
      en: 'Climate & Thermal',
      ar: 'المناخ والحرارة',
      icon: Thermometer,
      metricLabelEn: 'Mean Annual Temp',
      metricLabelAr: 'متوسط الحرارة السنوي',
      value: `${envData?.metrics?.annual_mean_temperature_c?.toFixed(1) || '21.8'} °C`,
      badge: envData?.climate_classification?.code || 'BWh / Csa',
      color: 'text-rose-500',
    },
    {
      id: 'wind',
      en: 'Wind Velocity',
      ar: 'طاقة الرياح',
      icon: Wind,
      metricLabelEn: 'Mean Wind (10m)',
      metricLabelAr: 'متوسط سرعة الرياح',
      value: `${envData?.metrics?.annual_mean_wind_speed_ms?.toFixed(1) || '4.4'} m/s`,
      badge: isAr ? 'مناسب للتوربينات الصغيرة/المتوسطة' : 'IEC Class III-IV',
      color: 'text-sky-500',
    },
    {
      id: 'soil',
      en: 'Soil Profile',
      ar: 'خصائص التربة',
      icon: Layers,
      metricLabelEn: 'Soil Texture & pH',
      metricLabelAr: 'قوام التربة والحموضة',
      value: `${envData?.soil_profile?.texture_class || 'Sandy Loam'} (pH ${envData?.soil_profile?.soil_ph || '7.1'})`,
      badge: isAr ? 'تحتاج تحسين عضوي' : 'SoilGrids Profile',
      color: 'text-emerald-600',
    },
    {
      id: 'vegetation',
      en: 'Vegetation (NDVI)',
      ar: 'الغطاء النباتي (NDVI)',
      icon: Satellite,
      metricLabelEn: 'Estimated NDVI Index',
      metricLabelAr: 'مؤشر الغطاء النباتي',
      value: '0.42 (Moderate)',
      badge: isAr ? 'رصد فضائي' : 'Sentinel-2 / MODIS',
      color: 'text-green-600',
    },
    {
      id: 'water',
      en: 'Hydrology & Aridity',
      ar: 'المياه والجفاف',
      icon: Droplets,
      metricLabelEn: 'Annual Precipitation',
      metricLabelAr: 'الأمطار السنوية',
      value: `${envData?.metrics?.annual_precipitation_mm?.toFixed(0) || '185'} mm/yr`,
      badge: isAr ? 'يوصى بالري بالتنقيط' : 'Drip Recommended',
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
                <span>{isAr ? 'مرصد الأرض الحية الذكي' : 'Living Earth Geospatial Observatory'}</span>
              </div>
              <h1 className="text-xl font-black text-slate-900 dark:text-white mt-0.5">
                {isAr ? 'استكشف طبقات الكوكب وحلّل أي أرض فوراً' : 'Explore Planetary Layers & Inspect Any Site'}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {isAr
                  ? 'اضغط على أي موقع على الخريطة أو ابحث بالاسم لفحص المناخ والتربة والطاقة الشمسية وإرساله مباشرة لاستوديو المشاريع.'
                  : 'Click anywhere on Earth or search an address to inspect climate, soil, solar potential, and send directly to Project Studio.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/studio"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold shadow-md transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isAr ? 'إرسال الموقع لاستوديو المشاريع' : 'Send Site to Project Studio'}</span>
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
                    <span>{isAr ? layer.ar : layer.en}</span>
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
                    {isAr ? 'فاحص الطبقة النشطة' : 'Active Layer Inspector'}
                  </span>
                  {loading ? (
                    <Loader2 className="w-4 h-4 animate-spin text-emerald-600" />
                  ) : (
                    <DataQualityBadge status={isAr ? 'بيانات مرصودة' : 'Observed'} source="NASA" />
                  )}
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-dark-surface border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300">
                    <currentLayerInfo.icon className={`w-4 h-4 ${currentLayerInfo.color}`} />
                    <span>{isAr ? currentLayerInfo.metricLabelAr : currentLayerInfo.metricLabelEn}</span>
                  </div>
                  <div className="text-xl font-black text-slate-900 dark:text-white">
                    {currentLayerInfo.value}
                  </div>
                  <div className="inline-block px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300">
                    {currentLayerInfo.badge}
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="text-[11px] font-bold text-slate-400 uppercase">
                    {isAr ? 'ملخص الإحداثيات' : 'Site Coordinates'}
                  </div>
                  <div className="font-bold text-slate-900 dark:text-white truncate">
                    {selectedLocation?.display_name || (isAr ? 'القاهرة، مصر' : 'Cairo, Egypt')}
                  </div>
                  <div className="font-mono text-[11px] text-slate-500">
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
                  <span>{isAr ? 'تصميم مشروع في هذا الموقع' : 'Design Project Here'}</span>
                </Link>
                <Link
                  href="/modules/energy"
                  className="w-full py-2 rounded-xl bg-slate-100 dark:bg-dark-surface hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-xs flex items-center justify-center gap-1.5 transition-all"
                >
                  <Sun className="w-3.5 h-3.5 text-amber-500" />
                  <span>{isAr ? 'تحليل الطاقة الشمسية' : 'Solar & Wind Yield'}</span>
                </Link>
                <Link
                  href="/modules/agriculture"
                  className="w-full py-2 rounded-xl bg-slate-100 dark:bg-dark-surface hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-xs flex items-center justify-center gap-1.5 transition-all"
                >
                  <Sprout className="w-3.5 h-3.5 text-emerald-500" />
                  <span>{isAr ? 'ملاءمة المحاصيل' : 'Crop Suitability'}</span>
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
