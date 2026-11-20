'use client';

import React from 'react';
import Link from 'next/link';
import { useAppStore } from '@/stores/appStore';
import { getTranslation } from '@/localization/translations';
import {
  Globe2,
  Sun,
  Sprout,
  Droplets,
  Satellite,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Bot,
  Layers,
  Leaf,
  Flame,
} from 'lucide-react';

export default function LandingPage() {
  const { language } = useAppStore();
  const t = getTranslation(language);

  const keyFeatures = [
    {
      title: 'Global Geospatial Intelligence',
      desc: 'Interactive 3D & 2D mapping with multi-layer Sentinel satellite imagery and OpenStreetMap cadastral lookups.',
      icon: Globe2,
      color: 'emerald',
    },
    {
      title: 'Renewable Solar & Wind Physics',
      desc: 'Calculate exact annual MWh production, capacity factors, and PV panel surface sizing using NASA 30-year GHI data.',
      icon: Sun,
      color: 'amber',
    },
    {
      title: 'Agricultural & Crop Suitability',
      desc: '32+ global crops evaluated against thermal thresholds, water requirements, and soil pH constraints with FAO data.',
      icon: Sprout,
      color: 'emerald',
    },
    {
      title: 'Smart FAO-56 Irrigation Engine',
      desc: 'Reference evapotranspiration (ET0) via the standardized Penman-Monteith equation, saving 40-50% water vs flood irrigation.',
      icon: Droplets,
      color: 'blue',
    },
    {
      title: 'Satellite Remote Sensing & NDVI',
      desc: 'Direct Copernicus Sentinel-2 MSI multispectral vegetation index tracking and canopy greenness monitoring.',
      icon: Satellite,
      color: 'purple',
    },
    {
      title: 'Integrated Sustainability Planner',
      desc: 'Synthesizes all 15 analytical engines into an executive, phased sustainability master plan with instant PDF export.',
      icon: Leaf,
      color: 'emerald',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation Bar */}
      <header className="h-20 border-b border-slate-200 dark:border-dark-border px-8 flex items-center justify-between bg-white/80 dark:bg-dark-card/80 backdrop-blur-md sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white font-extrabold text-xl shadow-md">
            T
          </div>
          <div>
            <span className="font-extrabold text-base tracking-tight text-slate-900 dark:text-white block">
              TERRA INTELLIGENCE AI
            </span>
            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold tracking-wider uppercase block">
              Global Environmental Intelligence Platform
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/map"
            className="text-xs font-semibold px-4 py-2 text-slate-700 dark:text-slate-200 hover:text-emerald-600 transition-colors"
          >
            {t.nav.map}
          </Link>
          <Link
            href="/dashboard"
            className="text-xs font-semibold px-4 py-2 text-slate-700 dark:text-slate-200 hover:text-emerald-600 transition-colors"
          >
            {t.nav.dashboard}
          </Link>
          <Link
            href="/map"
            className="flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition-all"
          >
            <span>Launch Platform</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-24 px-8 flex flex-col items-center justify-center text-center overflow-hidden bg-gradient-to-b from-emerald-50/40 via-white to-slate-50 dark:from-dark-surface/40 dark:via-dark-bg dark:to-dark-bg">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 mb-6">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
          <span>Scientific Environmental AI & Sustainability Architecture</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-slate-900 dark:text-white max-w-4xl leading-tight">
          Transform Earth Data into{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">
            Actionable Sustainability Decisions
          </span>
        </h1>

        <p className="mt-6 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
          Terra Intelligence AI couples 30-year satellite observations, physical mathematical engines (FAO-56, IEA PVPS, IPCC AR6), and machine learning to analyze locations worldwide.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/map"
            className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold shadow-lg hover:shadow-emerald-500/25 transition-all"
          >
            <Globe2 className="w-4 h-4" />
            <span>Select Location on Map</span>
          </Link>
          <Link
            href="/dashboard"
            className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white dark:bg-dark-card border border-slate-300 dark:border-dark-border text-slate-800 dark:text-white text-sm font-bold hover:bg-slate-50 dark:hover:bg-dark-surface transition-all"
          >
            <span>Open Research Dashboard</span>
          </Link>
        </div>

        {/* Data Partners / Sources Badges */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-500" /> NASA POWER Climatology</span>
          <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-500" /> Copernicus Sentinel-2 MSI</span>
          <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-500" /> FAO-56 Penman-Monteith</span>
          <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-500" /> IPCC AR6 Emissions</span>
        </div>
      </section>

      {/* Core Features Grid */}
      <section className="py-20 px-8 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            15 Integrated Intelligence Engines
          </h2>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
            Rigorous mathematical and physical engines that do not hallucinate measurements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {keyFeatures.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white mb-2">
                  {feat.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Workflow Step-by-Step */}
      <section className="py-20 px-8 bg-slate-100/60 dark:bg-dark-surface/40 border-y border-slate-200 dark:border-dark-border">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs uppercase tracking-wider font-bold text-emerald-600 dark:text-emerald-400">
              User Experience Flow
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-2">
              From Coordinates to Certified Master Plan
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Location Selection', desc: 'Select any global point on interactive map or enter exact latitude & longitude.' },
              { step: '02', title: 'Data Synthesis', desc: 'Queries NASA POWER, Open-Meteo, OpenStreetMap, and elevation datasets.' },
              { step: '03', title: 'Physical Modeling', desc: 'Runs solar PV, FAO-56 ET0, crop boundary, and climate risk equations.' },
              { step: '04', title: 'Master Plan & PDF', desc: 'Smart Planner outputs phased roadmap and executive downloadable PDF report.' },
            ].map((s, idx) => (
              <div key={idx} className="bg-white dark:bg-dark-card p-6 rounded-xl border border-slate-200 dark:border-dark-border">
                <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400 block mb-2">
                  {s.step}
                </span>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1.5">{s.title}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-12 px-8 border-t border-slate-200 dark:border-dark-border bg-white dark:bg-dark-card text-center text-xs text-slate-500">
        <p className="font-semibold text-slate-700 dark:text-slate-300">
          Terra Intelligence AI © 2026. All Rights Reserved.
        </p>
        <p className="mt-1">
          Built for sustainable agriculture, renewable energy, and environmental resilience worldwide.
        </p>
      </footer>
    </div>
  );
}
