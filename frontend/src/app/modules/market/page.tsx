'use client';

import React, { useEffect, useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { marketApi } from '@/services/api';
import { useAppStore } from '@/stores/appStore';
import { getTranslation } from '@/localization/translations';
import { TrendingUp, ShieldAlert, Plus, ExternalLink, DollarSign } from 'lucide-react';
import toast from 'react-hot-toast';

export default function MarketIntelligencePage() {
  const { language } = useAppStore();
  const t = getTranslation(language);
  const em = t.extraModules;
  const [data, setData] = useState<any>(null);
  const [cropName, setCropName] = useState('Wheat');
  const [price, setPrice] = useState(260);
  const [currency, setCurrency] = useState('USD');
  const [marketLoc, setMarketLoc] = useState('Local Agricultural Exchange');

  const fetchMarket = async () => {
    try {
      const res = await marketApi.getData();
      setData(res.data);
    } catch {
      toast.error('Failed to load market intelligence');
    }
  };

  useEffect(() => {
    fetchMarket();
  }, []);

  const handleRecord = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await marketApi.recordPrice({
        crop_name: cropName,
        price_per_tonne: price,
        currency,
        market_location: marketLoc,
      });
      toast.success('Market observation recorded');
      fetchMarket();
    } catch {
      toast.error('Failed to save market price');
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-dark-bg">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <TopBar />

        <main className="p-6 space-y-6 flex-1 max-w-5xl mx-auto w-full">
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-500" />
              {em.marketTitle}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {em.marketSubtitle}
            </p>
          </div>

          {/* Scientific Transparency Alert (Part 17) */}
          <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="text-xs text-amber-900 dark:text-amber-200 space-y-1">
              <p className="font-bold">{em.marketIntegrity}</p>
              <p className="leading-relaxed">{data?.explanation}</p>
            </div>
          </div>

          {/* User Entry Form */}
          <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Plus className="w-4 h-4 text-emerald-600" />
              <span>{em.recordSpotPrice}</span>
            </h3>

            <form onSubmit={handleRecord} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div>
                <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 block mb-1">
                  {em.cropName}
                </label>
                <input
                  type="text"
                  required
                  value={cropName}
                  onChange={(e) => setCropName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-dark-surface border border-slate-300 dark:border-slate-700 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 block mb-1">
                  {em.pricePerTonne}
                </label>
                <input
                  type="number"
                  required
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-dark-surface border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-mono"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 block mb-1">
                  {em.currency}
                </label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-100 dark:bg-dark-surface border border-slate-300 dark:border-slate-700 rounded-xl text-xs"
                >
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="EGP">EGP (LE)</option>
                  <option value="SAR">SAR (SR)</option>
                  <option value="INR">INR (₹)</option>
                </select>
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-sm transition-all"
                >
                  Save Entry
                </button>
              </div>
            </form>
          </div>

          {/* External Market Resources */}
          <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-3">
              Official Commodity Market Data Providers
            </h3>
            <div className="space-y-2">
              {data?.trusted_external_market_resources?.map((res: any, idx: number) => (
                <a
                  key={idx}
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-dark-surface hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-emerald-600 dark:text-emerald-400 transition-colors"
                >
                  <span>{res.provider}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
