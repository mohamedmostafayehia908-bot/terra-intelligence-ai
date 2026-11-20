'use client';

import React, { useEffect, useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { cropsApi } from '@/services/api';
import { Crop } from '@/types';
import { Sprout, Search, Filter, Droplets, Thermometer, Layers, X } from 'lucide-react';
import toast from 'react-hot-toast';

export default function GlobalCropExplorerPage() {
  const [crops, setCrops] = useState<Crop[]>([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCrop, setSelectedCrop] = useState<Crop | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const [cropsRes, catsRes] = await Promise.all([
          cropsApi.list(),
          cropsApi.list({}), // loads categories
        ]);
        setCrops(cropsRes.data.crops || []);
        // Derive categories
        const cats = Array.from(new Set((cropsRes.data.crops || []).map((c: any) => c.category))) as string[];
        setCategories(cats);
      } catch {
        toast.error('Failed to load global crop database');
      }
    }
    loadData();
  }, []);

  const filteredCrops = crops.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.scientific_name.toLowerCase().includes(search.toLowerCase());
    const matchesCat = selectedCategory === 'All' || c.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-dark-bg">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <TopBar />

        <main className="p-6 space-y-6 flex-1 max-w-7xl mx-auto w-full">
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Sprout className="w-5 h-5 text-emerald-600" />
              Global Crop Explorer & Agronomic Database
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Search and inspect agronomic environmental parameters, thermal limits, and seasonal water requirements for 32+ global staple and commercial crops.
            </p>
          </div>

          {/* Search & Category Filter Bar */}
          <div className="flex flex-col sm:flex-row items-center gap-4 bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border p-4 rounded-2xl shadow-sm">
            <div className="relative flex-1 w-full">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search crop or scientific botanical name (e.g. Wheat, Triticum, Rice, Coffee)..."
                className="w-full pl-9 pr-4 py-2 bg-slate-100 dark:bg-dark-surface border border-slate-200 dark:border-dark-border rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto">
              <button
                onClick={() => setSelectedCategory('All')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  selectedCategory === 'All'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 dark:bg-dark-surface text-slate-600 dark:text-slate-300'
                }`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                    selectedCategory === cat
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 dark:bg-dark-surface text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Crops Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredCrops.map((crop, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedCrop(crop)}
                className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-emerald-500/50 cursor-pointer transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                      {crop.category}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">
                      {crop.growing_days_min}-{crop.growing_days_max} d
                    </span>
                  </div>

                  <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                    {crop.name}
                  </h3>
                  <p className="text-[11px] text-slate-400 italic mb-3">
                    {crop.scientific_name}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {crop.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-dark-border flex items-center justify-between text-[11px] text-slate-500">
                  <span className="flex items-center gap-1">
                    <Thermometer className="w-3.5 h-3.5 text-amber-500" />
                    {crop.temp_optimal_min}-{crop.temp_optimal_max}°C
                  </span>
                  <span className="flex items-center gap-1">
                    <Droplets className="w-3.5 h-3.5 text-blue-500" />
                    {crop.water_optimal_min_mm}-{crop.water_optimal_max_mm} mm
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Crop Profile Modal Dialog */}
          {selectedCrop && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
              <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl max-w-lg w-full p-6 shadow-2xl relative space-y-4">
                <button
                  onClick={() => setSelectedCrop(null)}
                  className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>

                <div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    {selectedCrop.category}
                  </span>
                  <h2 className="text-xl font-black text-slate-900 dark:text-white mt-1">
                    {selectedCrop.name}
                  </h2>
                  <p className="text-xs text-slate-400 italic">
                    {selectedCrop.scientific_name} ({selectedCrop.family || 'Family'})
                  </p>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {selectedCrop.description}
                </p>

                <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 dark:bg-dark-surface p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                  <div>
                    <span className="text-slate-400 block">Thermal Range:</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">
                      {selectedCrop.temp_min}°C to {selectedCrop.temp_max}°C
                    </span>
                    <span className="text-[10px] text-emerald-600 block">
                      Optimum: {selectedCrop.temp_optimal_min}-{selectedCrop.temp_optimal_max}°C
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Water Limits:</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">
                      {selectedCrop.water_min_mm} to {selectedCrop.water_max_mm} mm
                    </span>
                    <span className="text-[10px] text-blue-600 block">
                      Optimum: {selectedCrop.water_optimal_min_mm}-{selectedCrop.water_optimal_max_mm} mm
                    </span>
                  </div>
                  <div className="mt-2">
                    <span className="text-slate-400 block">Soil pH Tolerance:</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">
                      {selectedCrop.soil_ph_min} - {selectedCrop.soil_ph_max}
                    </span>
                  </div>
                  <div className="mt-2">
                    <span className="text-slate-400 block">Growing Days:</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">
                      {selectedCrop.growing_days_min} - {selectedCrop.growing_days_max} days
                    </span>
                  </div>
                </div>

                <div>
                  <span className="text-xs font-semibold text-slate-400 block mb-1">
                    Suitable Geographic Growing Regions:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedCrop.suitable_regions?.map((r, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[11px] font-medium text-slate-700 dark:text-slate-300"
                      >
                        {r}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
