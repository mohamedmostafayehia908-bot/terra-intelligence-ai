'use client';

import React, { useEffect, useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { StatCard } from '@/components/StatCard';
import { DataQualityBadge } from '@/components/DataQualityBadge';
import { useAppStore } from '@/stores/appStore';
import { satelliteApi } from '@/services/api';
import { getTranslation } from '@/localization/translations';
import {
  Satellite,
  Eye,
  Layers,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Loader2,
  RefreshCw,
  ArrowLeftRight,
  Cloud,
} from 'lucide-react';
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
  const { selectedLocation, language } = useAppStore();
  const t = getTranslation(language);
  const sat = t.satelliteModule;

  const todayStr = new Date().toISOString().slice(0, 10);
  const pastStr = new Date(Date.now() - 120 * 24 * 3600 * 1000).toISOString().slice(0, 10);

  const [collection, setCollection] = useState<'sentinel-2-l2a' | 'landsat-c2-l2'>('sentinel-2-l2a');
  const [startDate, setStartDate] = useState(pastStr);
  const [endDate, setEndDate] = useState(todayStr);
  const [maxCloud, setMaxCloud] = useState(40);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [data, setData] = useState<any>(null);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [compareIdx, setCompareIdx] = useState<number | null>(null);

  const fetchObservations = async () => {
    if (!selectedLocation) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await satelliteApi.analyze(selectedLocation.latitude, selectedLocation.longitude, {
        collection,
        start_date: startDate,
        end_date: endDate,
        max_cloud_cover: maxCloud,
      });
      setData(res.data);
      setSelectedIdx(0);
      setCompareIdx(res.data?.observations?.length > 1 ? 1 : null);
    } catch (err: any) {
      const detail = err?.response?.data?.detail || sat?.fetchError || 'Failed to query satellite Earth observation API.';
      setErrorMsg(detail);
      setData(null);
      toast.error(detail);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchObservations();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedLocation, collection]);

  const observations: any[] = data?.observations || [];
  const activeObs = observations[selectedIdx] || data?.latest_observation || null;
  const compareObs = compareIdx !== null ? observations[compareIdx] : null;
  const ndviDelta =
    activeObs && compareObs && activeObs.ndvi_mean !== null && compareObs.ndvi_mean !== null
      ? Number((activeObs.ndvi_mean - compareObs.ndvi_mean).toFixed(4))
      : null;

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
                <Satellite className="w-5 h-5 text-purple-500" />
                <span>{sat?.title || t.modules.satellite}</span>
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {sat?.subtitle ||
                  'Real-time STAC retrieval from Copernicus Sentinel-2 L2A (10m) & Landsat-8/9 C2 L2 (30m) with pixel-level NDVI = (NIR - Red) / (NIR + Red).'}
              </p>
            </div>

            <DataQualityBadge
              status={
                data?.data_available
                  ? `${data.satellite_platform}`
                  : data?.status === 'no_scenes_found'
                  ? sat?.noScenesStatus || 'No Matching Scenes'
                  : sat?.awaitingStatus || 'STAC Live Query'
              }
              source="Planetary Computer STAC"
            />
          </div>

          {/* Controls Bar: Sensor, Date Range, Cloud Cover, Run */}
          <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-4 shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
            <div>
              <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 block mb-1">
                {sat?.sensorLabel || 'Satellite Sensor'}
              </label>
              <select
                value={collection}
                onChange={(e) => setCollection(e.target.value as 'sentinel-2-l2a' | 'landsat-c2-l2')}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-dark-surface border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold"
              >
                <option value="sentinel-2-l2a">{t.modulesExtra.sentinelSensor}</option>
                <option value="landsat-c2-l2">{t.modulesExtra.landsatSensor}</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 block mb-1">
                {sat?.startDateLabel || 'Start Date'}
              </label>
              <input
                type="date"
                value={startDate}
                max={endDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-dark-surface border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 block mb-1">
                {sat?.endDateLabel || 'End Date'}
              </label>
              <input
                type="date"
                value={endDate}
                min={startDate}
                max={todayStr}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-dark-surface border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 block mb-1">
                {sat?.maxCloudLabel || 'Max Cloud Cover'}: {maxCloud}%
              </label>
              <input
                type="range"
                min={5}
                max={90}
                step={5}
                value={maxCloud}
                onChange={(e) => setMaxCloud(Number(e.target.value))}
                className="w-full accent-purple-600"
              />
            </div>

            <button
              onClick={fetchObservations}
              disabled={loading}
              className="w-full py-2.5 px-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all disabled:opacity-50 cursor-pointer"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
              <span>{sat?.retrieveBtn || 'Retrieve Observations'}</span>
            </button>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-12 text-center space-y-3">
              <Loader2 className="w-8 h-8 animate-spin text-purple-600 mx-auto" />
              <p className="text-xs font-semibold text-slate-500">
                {sat?.loadingText || 'Querying STAC catalog & extracting Red / NIR surface reflectance bands...'}
              </p>
            </div>
          )}

          {/* Error State */}
          {!loading && (errorMsg || (data && !data.data_available)) && (
            <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-2xl p-6 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="space-y-1 text-xs">
                <div className="font-bold text-amber-900 dark:text-amber-200">
                  {sat?.unavailableTitle || 'No Satellite Observations Available'}
                </div>
                <p className="text-amber-800 dark:text-amber-300">
                  {errorMsg || data?.message || data?.error_detail}
                </p>
                {data?.data_limitations?.map((lim: string, idx: number) => (
                  <p key={idx} className="text-[11px] text-amber-700 dark:text-amber-400">
                    • {lim}
                  </p>
                ))}
              </div>
            </div>
          )}

          {/* Real Satellite Results */}
          {!loading && data?.data_available && activeObs && (
            <>
              {/* Key Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                  label={sat?.ndviLabel || 'Observed NDVI'}
                  value={activeObs.ndvi_mean?.toFixed(3) ?? '—'}
                  unit="(NIR - Red) / (NIR + Red)"
                  icon={Eye}
                  color="emerald"
                  subtext={activeObs.vegetation_status}
                />
                <StatCard
                  label={sat?.eviLabel || 'Enhanced Veg Index (EVI)'}
                  value={activeObs.evi_mean?.toFixed(3) ?? '—'}
                  unit="EVI"
                  icon={Layers}
                  color="purple"
                  subtext={`Red: ${activeObs.red_reflectance} | NIR: ${activeObs.nir_reflectance}`}
                />
                <StatCard
                  label={sat?.resolutionLabel || 'Spatial Resolution'}
                  value={String(activeObs.spatial_resolution_m)}
                  unit="m / pixel"
                  icon={Satellite}
                  color="blue"
                  subtext={`${activeObs.mission} • ${activeObs.acquisition_date}`}
                />
                <StatCard
                  label={sat?.cloudLabel || 'Scene Cloud Cover'}
                  value={String(activeObs.cloud_cover_pct)}
                  unit="%"
                  icon={Cloud}
                  color="amber"
                  subtext={`Scene: ${activeObs.scene_id.slice(0, 24)}...`}
                />
              </div>

              {/* Scene Selector + True Color & NDVI Preview Maps */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Scene Picker & Statistics */}
                <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-5 shadow-sm space-y-4">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-purple-500" />
                    <span>{sat?.acquisitionsTitle || 'Available Acquisitions'} ({observations.length})</span>
                  </h3>

                  <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                    {observations.map((obs, idx) => (
                      <button
                        key={obs.scene_id}
                        onClick={() => setSelectedIdx(idx)}
                        className={`w-full p-3 rounded-xl border text-start text-xs transition-all cursor-pointer ${
                          selectedIdx === idx
                            ? 'border-purple-600 bg-purple-50 dark:bg-purple-950/40'
                            : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-dark-surface'
                        }`}
                      >
                        <div className="flex items-center justify-between font-bold">
                          <span>{obs.acquisition_date}</span>
                          <span className="text-emerald-600">NDVI: {obs.ndvi_mean}</span>
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-slate-500 mt-1">
                          <span>{obs.mission}</span>
                          <span>{sat?.cloudShort || 'Cloud'}: {obs.cloud_cover_pct}%</span>
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Period NDVI Statistics */}
                  {data.ndvi_statistics && (
                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-3 gap-2 text-center text-xs">
                      <div className="p-2 rounded-lg bg-slate-50 dark:bg-dark-surface">
                        <span className="text-[10px] text-slate-400 block">{t.modulesExtra.minLabel}</span>
                        <span className="font-bold">{data.ndvi_statistics.min}</span>
                      </div>
                      <div className="p-2 rounded-lg bg-slate-50 dark:bg-dark-surface">
                        <span className="text-[10px] text-slate-400 block">{t.modulesExtra.meanLabel}</span>
                        <span className="font-bold text-emerald-600">{data.ndvi_statistics.mean}</span>
                      </div>
                      <div className="p-2 rounded-lg bg-slate-50 dark:bg-dark-surface">
                        <span className="text-[10px] text-slate-400 block">{t.modulesExtra.maxLabel}</span>
                        <span className="font-bold">{data.ndvi_statistics.max}</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Real True-Color & NDVI Preview Imagery */}
                <div className="lg:col-span-2 bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-5 shadow-sm space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                      {sat?.imageryTitle || 'Satellite Imagery & NDVI Spatial Pattern'} — {activeObs.acquisition_date}
                    </h3>
                    {observations.length > 1 && (
                      <div className="flex items-center gap-2 text-xs">
                        <ArrowLeftRight className="w-3.5 h-3.5 text-slate-400" />
                        <span className="text-slate-500">{sat?.compareWith || 'Compare with'}:</span>
                        <select
                          value={compareIdx ?? ''}
                          onChange={(e) => setCompareIdx(e.target.value === '' ? null : Number(e.target.value))}
                          className="px-2 py-1 rounded-lg bg-slate-100 dark:bg-dark-surface border border-slate-200 dark:border-slate-700 text-xs"
                        >
                          {observations.map((o, i) => (
                            <option key={o.scene_id} value={i}>
                              {o.acquisition_date} (NDVI {o.ndvi_mean})
                            </option>
                          ))}
                        </select>
                        {ndviDelta !== null && (
                          <span
                            className={`font-bold px-2 py-0.5 rounded ${
                              ndviDelta >= 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                            }`}
                          >
                            Δ {ndviDelta >= 0 ? `+${ndviDelta}` : ndviDelta}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-bold text-slate-500 block">
                        {sat?.trueColorLabel || 'True Color RGB Composite'}
                      </span>
                      <div className="aspect-square rounded-xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-800">
                        <img
                          src={activeObs.rgb_preview_url}
                          alt={`RGB preview ${activeObs.scene_id}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-[11px] font-bold text-slate-500 block">
                        {sat?.ndviMapLabel || 'NDVI Canopy Greenness (RdYlGn: Red=Low, Green=High)'}
                      </span>
                      <div className="aspect-square rounded-xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-800">
                        <img
                          src={activeObs.ndvi_preview_url}
                          alt={`NDVI preview ${activeObs.scene_id}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Multi-temporal NDVI Trajectory */}
              <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm">
                <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-2">
                  {sat?.trendTitle || 'Multi-Temporal NDVI Greenness Trajectory'}
                </h3>
                <p className="text-xs text-slate-500 mb-4">
                  {sat?.trendSubtitle || 'Real surface reflectance NDVI computed from NIR and Red bands across retrieved satellite passes.'}
                </p>

                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data.multitemporal_trend || []}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                      <XAxis dataKey="acquisition_date" tick={{ fontSize: 11 }} />
                      <YAxis domain={[-0.2, 1]} tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Line type="monotone" dataKey="ndvi_mean" name="NDVI" stroke="#10b981" strokeWidth={3} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Limitations & Methodology */}
                <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 space-y-1">
                  <div className="font-bold text-slate-700 dark:text-slate-300">
                    {sat?.limitationsTitle || 'Data Provenance & Limitations'}
                  </div>
                  {data.data_limitations?.map((lim: string, i: number) => (
                    <div key={i}>• {lim}</div>
                  ))}
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
