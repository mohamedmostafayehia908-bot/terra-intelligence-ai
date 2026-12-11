'use client';

import React, { useEffect, useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { StatCard } from '@/components/StatCard';
import { DataQualityBadge } from '@/components/DataQualityBadge';
import { useAppStore } from '@/stores/appStore';
import { climateApi } from '@/services/api';
import { getTranslation } from '@/localization/translations';
import { localizeBackendText } from '@/localization/backend_i18n';
import {
  AlertTriangle,
  Thermometer,
  CloudRain,
  Droplets,
  CheckCircle2,
  Loader2,
  RefreshCw,
  Info,
  TrendingUp,
  AlertCircle,
} from 'lucide-react';
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import toast from 'react-hot-toast';

export default function ClimateRiskPage() {
  const { selectedLocation, language } = useAppStore();
  const t = getTranslation(language);
  const cl = t.climateModule;

  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [data, setData] = useState<any>(null);

  const loadClimate = async () => {
    if (!selectedLocation) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await climateApi.analyze(selectedLocation.latitude, selectedLocation.longitude);
      setData(res.data);
    } catch (err: any) {
      const detail = err?.response?.data?.detail || cl?.fetchError || 'Climate risk evaluation failed';
      setErrorMsg(detail);
      setData(null);
      toast.error(detail);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadClimate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedLocation]);

  const cmip6 = data?.cmip6_projection;

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-dark-bg">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <TopBar />

        <main className="p-6 space-y-6 flex-1 max-w-7xl mx-auto w-full">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
                <span>{cl?.title || t.modules.climate}</span>
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {cl?.subtitle ||
                  'Location-based climate hazard analysis combining NASA POWER 30-year observations with Open-Meteo CMIP6 projections.'}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <DataQualityBadge
                status={cl?.badgeStatus || 'Historical + CMIP6 + Local Risk Index'}
                source="NASA POWER & Open-Meteo CMIP6"
              />
              <button
                onClick={loadClimate}
                disabled={loading}
                className="p-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white transition-all cursor-pointer disabled:opacity-50"
                title={cl?.refreshBtn || 'Refresh Analysis'}
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-12 text-center space-y-3">
              <Loader2 className="w-8 h-8 animate-spin text-amber-500 mx-auto" />
              <p className="text-xs font-semibold text-slate-500">
                {cl?.loadingText || 'Retrieving NASA POWER climatology & CMIP6 climate projections...'}
              </p>
            </div>
          )}

          {/* Error State */}
          {!loading && errorMsg && (
            <div className="bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 rounded-2xl p-6 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div className="text-xs space-y-1">
                <div className="font-bold text-rose-900 dark:text-rose-200">{t.common.error}</div>
                <p className="text-rose-700 dark:text-rose-300">{errorMsg}</p>
              </div>
            </div>
          )}

          {/* Results */}
          {!loading && data && (
            <>
              {/* Key Hazard Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                  label={cl?.overallRisk || 'Composite Vulnerability'}
                  value={String(data.overall_climate_risk_score)}
                  unit="/ 100"
                  icon={AlertTriangle}
                  color="amber"
                  subtext={data.overall_risk_category}
                />
                <StatCard
                  label={cl?.heatStress || 'Extreme Heat Hazard'}
                  value={data.hazards?.heat_stress?.level || '—'}
                  unit={`${data.hazards?.heat_stress?.peak_monthly_max_temp_c ?? '—'} °C`}
                  icon={Thermometer}
                  color="amber"
                  subtext={`Score: ${data.hazards?.heat_stress?.score ?? '—'}/100`}
                />
                <StatCard
                  label={cl?.droughtHazard || 'Drought Exposure'}
                  value={data.hazards?.drought_hazard?.level || '—'}
                  unit={`${data.hazards?.drought_hazard?.annual_rainfall_mm ?? '—'} mm/yr`}
                  icon={CloudRain}
                  color="blue"
                  subtext={`Score: ${data.hazards?.drought_hazard?.score ?? '—'}/100`}
                />
                <StatCard
                  label={cl?.waterStress || 'Water Stress Index'}
                  value={data.hazards?.water_stress?.level || '—'}
                  unit={`P/PET: ${data.hazards?.water_stress?.aridity_ratio ?? '—'}`}
                  icon={Droplets}
                  color="blue"
                  subtext={`Heavy Rain Risk: ${data.hazards?.heavy_precipitation?.level ?? '—'}`}
                />
              </div>

              {/* CMIP6 Projection Banner */}
              <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-amber-500" />
                    <span>{cl?.cmip6Title || 'CMIP6 Climate Projection (2035–2040)'}</span>
                  </h3>
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-dark-surface text-slate-600 dark:text-slate-300">
                    {cmip6?.source}
                  </span>
                </div>

                {cmip6?.data_available ? (
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs">
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-dark-surface">
                      <span className="text-slate-400 block">{cl?.projMeanTemp || 'Projected Mean Temp'}</span>
                      <span className="text-lg font-black text-slate-900 dark:text-white">
                        {cmip6.projected_mean_temp_c} °C
                      </span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-dark-surface">
                      <span className="text-slate-400 block">{cl?.warmingDelta || 'Warming vs Baseline'}</span>
                      <span className="text-lg font-black text-amber-600">
                        {cmip6.warming_delta_vs_baseline_c >= 0
                          ? `+${cmip6.warming_delta_vs_baseline_c}`
                          : cmip6.warming_delta_vs_baseline_c}{' '}
                        °C
                      </span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-dark-surface">
                      <span className="text-slate-400 block">{cl?.hotDays || 'Projected Days ≥ 35°C / yr'}</span>
                      <span className="text-lg font-black text-rose-600">
                        {cmip6.projected_hot_days_gt35c_per_yr ?? '—'}
                      </span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-dark-surface">
                      <span className="text-slate-400 block">{cl?.projPrecip || 'Projected Precipitation'}</span>
                      <span className="text-lg font-black text-blue-600">
                        {cmip6.projected_annual_precip_mm ?? '—'} mm/yr
                      </span>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-slate-500">
                    {cl?.cmip6Unavailable || 'CMIP6 projection service is temporarily unavailable for this query.'}
                  </p>
                )}
              </div>

              {/* Monthly Climatology & Hazard Chart */}
              <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm">
                <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-1">
                  {cl?.monthlyChartTitle || 'Monthly Peak Temperature & Precipitation Baseline'}
                </h3>
                <p className="text-xs text-slate-500 mb-4">
                  {data.baseline_period} • {selectedLocation?.display_name}
                </p>

                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={data.monthly_hazard_profile || []}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                      <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                      <YAxis yAxisId="left" tick={{ fontSize: 11 }} />
                      <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Bar
                        yAxisId="right"
                        dataKey="precipitation_mm"
                        name={cl?.precipLabel || 'Precipitation (mm)'}
                        fill="#3b82f6"
                        radius={[4, 4, 0, 0]}
                        opacity={0.75}
                      />
                      <Line
                        yAxisId="left"
                        type="monotone"
                        dataKey="temp_max_c"
                        name={cl?.tempMaxLabel || 'Max Temp (°C)'}
                        stroke="#f59e0b"
                        strokeWidth={3}
                      />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Adaptation & Methodology / Uncertainty */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-3">
                    {cl?.adaptationTitle || 'Agronomic & Infrastructure Adaptation Recommendations'}
                  </h3>
                  <div className="space-y-2.5">
                    {data.adaptation_recommendations?.map((rec: string, idx: number) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{localizeBackendText(rec, language)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm space-y-3 text-xs">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                    <Info className="w-4 h-4 text-blue-500" />
                    <span>{cl?.methodologyTitle || 'Methodology, Data Provenance & Uncertainty'}</span>
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{localizeBackendText(data.methodology, language)}</p>
                  {data.provenance_breakdown && (
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-dark-surface space-y-1 text-[11px]">
                      <div>
                        <strong>{t.modulesExtra.historicalLabel}</strong> {localizeBackendText(data.provenance_breakdown.historical_observations, language)}
                      </div>
                      <div>
                        <strong>{t.modulesExtra.projectionsLabel}</strong> {localizeBackendText(data.provenance_breakdown.climate_projections, language)}
                      </div>
                      <div>
                        <strong>{t.modulesExtra.riskIndexLabel}</strong> {localizeBackendText(data.provenance_breakdown.risk_scoring, language)}
                      </div>
                    </div>
                  )}
                  <div className="space-y-1 text-[11px] text-slate-500">
                    {data.uncertainty_and_limitations?.map((u: string, idx: number) => (
                      <div key={idx}>• {localizeBackendText(u, language)}</div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
