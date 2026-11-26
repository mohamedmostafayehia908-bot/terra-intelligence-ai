'use client';

import React, { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { DataQualityBadge } from '@/components/DataQualityBadge';
import { useAppStore } from '@/stores/appStore';
import { digitalTwinApi } from '@/services/api';
import { getTranslation } from '@/localization/translations';
import { Layers, Play, CheckCircle2, TrendingUp, AlertTriangle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function DigitalTwinPage() {
  const { selectedLocation, language } = useAppStore();
  const t = getTranslation(language);
  const dt = t.digitalTwinModule;
  const irr = t.irrigationModule;
  const [loading, setLoading] = useState(false);
  const [simulationResult, setSimulationResult] = useState<any>(null);

  // Scenario 1: Baseline
  const [s1Solar, setS1Solar] = useState(50);
  const [s1Crop, setS1Crop] = useState('Wheat');
  const [s1Method, setS1Method] = useState('furrow');

  // Scenario 2: Optimized
  const [s2Solar, setS2Solar] = useState(250);
  const [s2Crop, setS2Crop] = useState('Wheat');
  const [s2Method, setS2Method] = useState('drip');

  const runSimulation = async () => {
    if (!selectedLocation) return;
    setLoading(true);
    try {
      const scenarios = [
        {
          name: 'Baseline Operational Scenario',
          solar_capacity_kw: s1Solar,
          crop_name: s1Crop,
          agricultural_area_ha: 15.0,
          irrigation_method: s1Method,
          annual_electricity_kwh: 70000.0,
        },
        {
          name: 'High-Efficiency Eco-Optimized Scenario',
          solar_capacity_kw: s2Solar,
          crop_name: s2Crop,
          agricultural_area_ha: 15.0,
          irrigation_method: s2Method,
          annual_electricity_kwh: 70000.0,
        },
      ];

      const res = await digitalTwinApi.simulate(
        selectedLocation.latitude,
        selectedLocation.longitude,
        scenarios
      );
      setSimulationResult(res.data);
      toast.success('Simulation executed successfully');
    } catch {
      toast.error('Simulation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-dark-bg">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <TopBar />

        <main className="p-6 space-y-6 flex-1 max-w-7xl mx-auto w-full">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Layers className="w-5 h-5 text-purple-600" />
                {dt?.title || 'Environmental Digital Twin & What-If Simulator'}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {dt?.subtitle || 'Explore coupled hypothetical interventions across energy sizing, crop choices, and irrigation efficiency.'}
              </p>
            </div>

            <button
              onClick={runSimulation}
              disabled={loading}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{loading ? (dt?.running || 'Running Multi-Physics...') : (dt?.runBtn || 'Execute What-If Simulation')}</span>
            </button>
          </div>

          {/* Scenario Configuration Controls */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Scenario 1: Baseline */}
            <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                {dt?.scenarioA || 'Scenario A: Current Baseline'}
              </span>

              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  {dt?.solarCapacity || 'Solar Capacity (kWp)'}: <span dir="ltr">{s1Solar} kWp</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="500"
                  step="25"
                  value={s1Solar}
                  onChange={(e) => setS1Solar(Number(e.target.value))}
                  className="w-full accent-slate-600"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  {dt?.irrigMethod || 'Irrigation Method'}:
                </label>
                <select
                  value={s1Method}
                  onChange={(e) => setS1Method(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-dark-surface border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-semibold"
                >
                  <option value="furrow">{irr?.methodFurrow || 'Surface Furrow (55% Efficiency)'}</option>
                  <option value="sprinkler">{irr?.methodSprinkler || 'Sprinkler (75% Efficiency)'}</option>
                  <option value="drip">{irr?.methodDrip || 'Precision Drip (90% Efficiency)'}</option>
                </select>
              </div>
            </div>

            {/* Scenario 2: Optimized */}
            <div className="bg-white dark:bg-dark-card border-2 border-emerald-500/40 rounded-2xl p-6 shadow-sm space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block">
                {dt?.scenarioB || 'Scenario B: High-Efficiency Eco-Optimized'}
              </span>

              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  {dt?.solarCapacity || 'Solar Capacity (kWp)'}: <span dir="ltr">{s2Solar} kWp</span>
                </label>
                <input
                  type="range"
                  min="50"
                  max="1000"
                  step="50"
                  value={s2Solar}
                  onChange={(e) => setS2Solar(Number(e.target.value))}
                  className="w-full accent-emerald-600"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  {dt?.irrigMethod || 'Irrigation Method'}:
                </label>
                <select
                  value={s2Method}
                  onChange={(e) => setS2Method(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-dark-surface border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-semibold"
                >
                  <option value="drip">{irr?.methodDrip || 'Precision Drip (90% Efficiency)'}</option>
                  <option value="sprinkler">{irr?.methodSprinkler || 'Sprinkler (75% Efficiency)'}</option>
                  <option value="furrow">{irr?.methodFurrow || 'Surface Furrow (55% Efficiency)'}</option>
                </select>
              </div>
            </div>
          </div>

          {/* Simulation Output Table */}
          {simulationResult && (
            <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl overflow-hidden shadow-sm space-y-4 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                    {dt?.resultsTitle || 'Coupled What-If Simulation Comparison'}
                  </h3>
                  <p className="text-xs text-slate-500">{simulationResult.simulation_label}</p>
                </div>
                <DataQualityBadge status={t.common.simulatedLabel} source="Terra Multi-Physics" />
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-start text-xs">
                  <thead className="bg-slate-50 dark:bg-dark-surface font-semibold text-slate-500 border-b border-slate-200 dark:border-dark-border">
                    <tr>
                      <th className="py-3 px-4">{t.common.status}</th>
                      <th className="py-3 px-4">{dt?.annualEnergy || 'Annual Solar Energy'}</th>
                      <th className="py-3 px-4">{dt?.waterUse || 'Annual Water Use'}</th>
                      <th className="py-3 px-4">{dt?.ghgEmissions || 'GHG Emissions'}</th>
                      <th className="py-3 px-4">{dt?.ecoScore || 'Eco-Efficiency Score'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {simulationResult.scenarios_evaluated?.map((sc: any, idx: number) => (
                      <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-dark-surface/50">
                        <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">
                          {sc.scenario_name}
                        </td>
                        <td className="py-3 px-4 font-mono" dir="ltr">
                          {sc.outputs.annual_solar_generation_mwh} MWh/yr
                        </td>
                        <td className="py-3 px-4 font-mono" dir="ltr">
                          {sc.outputs.annual_irrigation_water_m3.toLocaleString()} m³
                        </td>
                        <td className="py-3 px-4 font-mono" dir="ltr">
                          {sc.outputs.annual_carbon_emissions_tco2e} t CO2e/yr
                        </td>
                        <td className="py-3 px-4">
                          <span className="px-2.5 py-1 rounded-full text-xs font-black bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300" dir="ltr">
                            {sc.outputs.scenario_sustainability_index} / 100
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
