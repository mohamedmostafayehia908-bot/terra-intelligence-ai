'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useAppStore } from '@/stores/appStore';
import {
  evaluateDiseaseRisks,
  fetchLiveDiseaseWeather,
  LiveWeatherWindow,
} from '@/utils/diseaseRiskEngine';
import {
  CloudRain,
  Thermometer,
  Droplets,
  AlertTriangle,
  ShieldCheck,
  RefreshCw,
  BookOpen,
  Sprout,
} from 'lucide-react';

const CROP_FILTERS = [
  { id: 'all', en: 'All Major Crops', ar: 'كل المحاصيل الرئيسية' },
  { id: 'tomato', en: 'Tomato', ar: 'طماطم' },
  { id: 'potato', en: 'Potato', ar: 'بطاطس' },
  { id: 'wheat', en: 'Wheat', ar: 'قمح' },
  { id: 'cucumber', en: 'Cucumber / Melon', ar: 'خيار / شمام' },
  { id: 'strawberry', en: 'Strawberry', ar: 'فراولة' },
  { id: 'pepper', en: 'Pepper', ar: 'فلفل' },
  { id: 'grape', en: 'Grape', ar: 'عنب' },
  { id: 'olive', en: 'Olive', ar: 'زيتون' },
  { id: 'rice', en: 'Rice', ar: 'أرز' },
  { id: 'date palm', en: 'Date Palm', ar: 'نخيل البلح' },
];

export const WeatherDiseaseRiskPanel: React.FC = () => {
  const { language, selectedLocation } = useAppStore();
  const isAr = language === 'ar';

  const lat = selectedLocation?.latitude ?? 30.0444;
  const lon = selectedLocation?.longitude ?? 31.2357;
  const siteName = selectedLocation?.display_name || (isAr ? 'القاهرة، مصر' : 'Cairo, Egypt');

  const [weather, setWeather] = useState<LiveWeatherWindow | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [cropFilter, setCropFilter] = useState<string>('all');
  const [showAll, setShowAll] = useState<boolean>(false);

  const loadWeather = useCallback(async () => {
    setLoading(true);
    const data = await fetchLiveDiseaseWeather(lat, lon);
    setWeather(data);
    setLoading(false);
  }, [lat, lon]);

  useEffect(() => {
    loadWeather();
  }, [loadWeather]);

  const assessments = useMemo(() => {
    if (!weather) return [];
    return evaluateDiseaseRisks(weather, cropFilter);
  }, [weather, cropFilter]);

  const visibleList = showAll ? assessments : assessments.slice(0, 4);

  const levelBadge = (level: 'low' | 'moderate' | 'elevated' | 'high') => {
    if (level === 'high') {
      return {
        cls: 'bg-rose-500/15 text-rose-500 border-rose-500/40',
        label: isAr ? 'خطر مرتفع' : 'HIGH RISK',
      };
    }
    if (level === 'elevated') {
      return {
        cls: 'bg-amber-500/15 text-amber-500 border-amber-500/40',
        label: isAr ? 'خطر متزايد' : 'ELEVATED',
      };
    }
    if (level === 'moderate') {
      return {
        cls: 'bg-sky-500/15 text-sky-500 border-sky-500/35',
        label: isAr ? 'خطر متوسط' : 'MODERATE',
      };
    }
    return {
      cls: 'bg-emerald-500/15 text-emerald-500 border-emerald-500/35',
      label: isAr ? 'خطر منخفض' : 'LOW RISK',
    };
  };

  return (
    <div className="bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/25 rounded-3xl p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-emerald-500/20 pb-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/30">
              <CloudRain className="w-3.5 h-3.5" />
              <span>{isAr ? 'توقع مخاطر الأمراض من الطقس الحي (72 ساعة)' : '72-Hour Weather Disease Risk Forecast'}</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-sky-500/15 text-sky-600 dark:text-sky-300 border border-sky-500/30">
              {weather?.isOfflineFallback
                ? isAr ? 'تقدير أوفلاين' : 'OFFLINE FALLBACK'
                : 'Open-Meteo • MODEL_ESTIMATE'}
            </span>
          </div>
          <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
            {isAr ? 'مؤشر مخاطر أمراض المحاصيل (مبني على مراجع FAO وUC IPM وCABI)' : 'Evidence-Based Crop Disease Risk Engine (FAO / UC IPM / CABI)'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {siteName} — <span className="font-mono">{lat.toFixed(4)}, {lon.toFixed(4)}</span>
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <select
            value={cropFilter}
            onChange={(e) => setCropFilter(e.target.value)}
            className="px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/25 text-slate-800 dark:text-white"
          >
            {CROP_FILTERS.map((c) => (
              <option key={c.id} value={c.id}>
                {isAr ? c.ar : c.en}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={loadWeather}
            disabled={loading}
            className="p-2 rounded-xl bg-slate-100 dark:bg-[#0B131E] hover:bg-slate-200 dark:hover:bg-[#16243A] border border-slate-200 dark:border-emerald-500/25 text-slate-600 dark:text-slate-200 cursor-pointer"
            title={isAr ? 'تحديث توقع الطقس' : 'Refresh forecast'}
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-emerald-400' : ''}`} />
          </button>
        </div>
      </div>

      {/* Live 72h Weather Summary Strip (Auto-Fetched, Zero Manual Entry) */}
      {weather && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/15">
            <div className="flex items-center gap-1 text-[10px] text-slate-500 mb-1">
              <Thermometer className="w-3.5 h-3.5 text-amber-500" />
              <span>{isAr ? 'متوسط الحرارة (72 ساعة)' : '72h Mean Temp'}</span>
            </div>
            <div className="text-lg font-black font-mono text-amber-500">{weather.avgTempC}°C</div>
            <div className="text-[10px] text-slate-400 font-mono">{weather.minTempC}° – {weather.maxTempC}°C</div>
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/15">
            <div className="flex items-center gap-1 text-[10px] text-slate-500 mb-1">
              <Droplets className="w-3.5 h-3.5 text-sky-500" />
              <span>{isAr ? 'الرطوبة النسبية' : 'Relative Humidity'}</span>
            </div>
            <div className="text-lg font-black font-mono text-sky-500">{weather.avgRhPct}%</div>
            <div className="text-[10px] text-slate-400 font-mono">
              {isAr ? `الذروة ${weather.maxRhPct}%` : `Peak ${weather.maxRhPct}%`}
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/15">
            <div className="flex items-center gap-1 text-[10px] text-slate-500 mb-1">
              <Sprout className="w-3.5 h-3.5 text-emerald-500" />
              <span>{isAr ? 'ساعات الندى / البلل' : 'Dew / Wetness Hours'}</span>
            </div>
            <div className="text-lg font-black font-mono text-emerald-500">{weather.hoursDewLikely}h</div>
            <div className="text-[10px] text-slate-400 font-mono">
              RH ≥ 90%: {weather.hoursRhOver90}h
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/15">
            <div className="flex items-center gap-1 text-[10px] text-slate-500 mb-1">
              <CloudRain className="w-3.5 h-3.5 text-blue-500" />
              <span>{isAr ? 'الأمطار المتوقعة (72 ساعة)' : '72h Forecast Rain'}</span>
            </div>
            <div className="text-lg font-black font-mono text-blue-500">{weather.totalRain72hMm} mm</div>
            <div className="text-[10px] text-slate-400 font-mono">
              {isAr ? `حر جاف: ${weather.hoursHotDry} ساعة` : `Hot-dry: ${weather.hoursHotDry}h`}
            </div>
          </div>
        </div>
      )}

      {/* Disease Risk Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {visibleList.map((item) => {
          const b = levelBadge(item.riskLevel);
          const drivers = isAr ? item.driversAr : item.driversEn;
          return (
            <div
              key={item.profile.id}
              className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/20 space-y-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-black text-slate-900 dark:text-white">
                    {isAr ? item.profile.nameAr : item.profile.nameEn}
                  </h3>
                  <div className="text-[11px] italic text-slate-500 dark:text-slate-400">
                    {item.profile.pathogen} • {item.profile.category}
                  </div>
                </div>
                <div className="text-end shrink-0">
                  <span className={`inline-block px-2.5 py-0.5 rounded-lg text-[10px] font-black border ${b.cls}`}>
                    {b.label} ({item.riskScore}%)
                  </span>
                </div>
              </div>

              <ul className="space-y-1 text-[11px] text-slate-600 dark:text-slate-300">
                {drivers.map((d, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-emerald-500 font-bold">•</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>

              <div className="p-2.5 rounded-xl bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-slate-800 text-[11px] space-y-1">
                <div>
                  <strong className="text-amber-600 dark:text-amber-300">
                    {isAr ? 'الأعراض المتوقعة: ' : 'Watch for: '}
                  </strong>
                  <span className="text-slate-600 dark:text-slate-300">
                    {isAr ? item.profile.symptomsAr : item.profile.symptomsEn}
                  </span>
                </div>
                <div>
                  <strong className="text-emerald-600 dark:text-emerald-300">
                    {isAr ? 'الإجراء الوقائي: ' : 'Recommended Action: '}
                  </strong>
                  <span className="text-slate-600 dark:text-slate-300">
                    {isAr ? item.profile.actionAr : item.profile.actionEn}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-mono">
                <BookOpen className="w-3 h-3 shrink-0 text-sky-400" />
                <span>{item.profile.citation}</span>
              </div>
            </div>
          );
        })}
      </div>

      {assessments.length > 4 && (
        <div className="text-center">
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className="px-4 py-1.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-[#0B131E] hover:bg-slate-200 dark:hover:bg-[#16243A] border border-slate-200 dark:border-emerald-500/25 text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            {showAll
              ? isAr ? 'عرض أهم 4 أمراض فقط' : 'Show Top 4 Risks Only'
              : isAr ? `عرض كل الأمراض (${assessments.length})` : `Show All ${assessments.length} Diseases`}
          </button>
        </div>
      )}

      {/* Honest Scientific Disclaimer */}
      <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-start gap-2.5 text-[11px] text-slate-700 dark:text-slate-200">
        <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
        <div>
          <strong className="text-amber-700 dark:text-amber-300">
            {isAr ? 'ملاحظة علمية مهمة: ' : 'Scientific Notice: '}
          </strong>
          <span>
            {isAr
              ? 'هذا تقييم لمخاطر الطقس الملائم للمرض فقط ولا يعني أن النبات مصاب بالفعل. افحص الأوراق ميدانيًا واستخدم فاحص الصور أعلاه أو استشر مهندسًا زراعيًا قبل أي رش كيميائي.'
              : 'This is a weather-based environmental risk forecast — NOT a confirmed infection diagnosis. Scout leaves in the field, use the image scanner above, and consult a local agronomist before chemical spraying.'}
          </span>
        </div>
      </div>
    </div>
  );
};
