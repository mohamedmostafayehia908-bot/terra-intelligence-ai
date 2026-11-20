'use client';

import React, { useEffect, useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { reportsApi } from '@/services/api';
import { useAppStore } from '@/stores/appStore';
import { FileText, Download, FileDown, Calendar, HardDrive, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ReportsPage() {
  const { selectedLocation, language } = useAppStore();
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  const fetchReports = async () => {
    setLoading(true);
    try {
      const res = await reportsApi.list();
      setReports(res.data.reports || []);
    } catch {
      toast.error('Failed to load reports archive');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      const res = await reportsApi.generate({
        project_name: selectedLocation?.display_name?.split(',')[0] || 'Site Project',
        location_data: {
          location: selectedLocation,
          metrics: {
            annual_mean_temperature_c: 21.0,
            annual_precipitation_mm: 380,
            annual_solar_radiation_kwh_m2: 1950,
            annual_mean_wind_speed_ms: 4.2,
          },
          climate_classification: { code: 'Csa', description: 'Mediterranean' },
          environmental_score: 84.5,
        },
        language,
      });
      toast.success('Report successfully compiled!');
      fetchReports();
    } catch {
      toast.error('Report compilation failed');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-dark-bg">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <TopBar />

        <main className="p-6 space-y-6 flex-1 max-w-5xl mx-auto w-full">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-emerald-600" />
                Executive PDF Reports Archive
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Download formal, publication-ready environmental master plans compiled with scientific citations.
              </p>
            </div>

            <button
              onClick={handleGenerate}
              disabled={generating}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all disabled:opacity-50"
            >
              {generating ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileDown className="w-4 h-4" />}
              <span>Generate Executive Report</span>
            </button>
          </div>

          {/* Reports List */}
          <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl overflow-hidden shadow-sm">
            <div className="p-4 border-b border-slate-200 dark:border-dark-border">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                Generated Documents
              </h3>
            </div>

            {loading ? (
              <div className="p-12 text-center text-xs text-slate-400">
                <Loader2 className="w-6 h-6 animate-spin mx-auto text-emerald-600 mb-2" />
                Loading PDF repository...
              </div>
            ) : reports.length === 0 ? (
              <div className="p-12 text-center space-y-2">
                <FileText className="w-10 h-10 text-slate-300 dark:text-slate-700 mx-auto" />
                <p className="text-xs text-slate-500">No reports generated yet.</p>
                <button
                  onClick={handleGenerate}
                  className="text-xs text-emerald-600 font-bold hover:underline"
                >
                  Generate your first report now →
                </button>
              </div>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {reports.map((r, idx) => (
                  <div
                    key={idx}
                    className="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-dark-surface/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-xs text-slate-900 dark:text-white">
                          {r.filename}
                        </h4>
                        <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-0.5">
                          <span className="flex items-center gap-1">
                            <HardDrive className="w-3 h-3" />
                            {(r.size_bytes / 1024).toFixed(1)} KB
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            PDF Format (ReportLab)
                          </span>
                        </div>
                      </div>
                    </div>

                    <a
                      href={r.download_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-dark-surface dark:hover:bg-slate-800 text-xs font-semibold text-emerald-600 dark:text-emerald-400 border border-slate-200 dark:border-dark-border transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download PDF</span>
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
