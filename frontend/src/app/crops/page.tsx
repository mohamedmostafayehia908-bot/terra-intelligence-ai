'use client';

import React, { useEffect, useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { cropsApi, environmentApi } from '@/services/api';
import { useAppStore } from '@/stores/appStore';
import { getTranslation } from '@/localization/translations';
import { getLocalizedLocationName } from '@/localization/helpers';
import { CROPS_CATALOG, getLocalizedCropName } from '@/data/crops_catalog';
import {
  Sprout,
  Search,
  Filter,
  Droplets,
  Thermometer,
  Layers,
  X,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Sparkles,
  Info,
  Calendar,
  TrendingUp,
  MapPin,
  ShieldAlert,
  HelpCircle,
} from 'lucide-react';
import toast from 'react-hot-toast';

export interface CropProfile {
  name: string;
  arabic_name?: string;
  scientific_name: string;
  family?: string;
  category: string;
  temp_min: number;
  temp_optimal_min: number;
  temp_optimal_max: number;
  temp_max: number;
  water_min_mm: number;
  water_optimal_min_mm: number;
  water_optimal_max_mm: number;
  water_max_mm: number;
  soil_ph_min: number;
  soil_ph_max: number;
  growing_days_min: number;
  growing_days_max: number;
  kc_initial?: number;
  kc_mid?: number;
  kc_end?: number;
  salinity_tolerance_ds_m?: number;
  drought_tolerance?: string;
  expected_yield_ton_ha?: string;
  planting_period?: string;
  harvest_period?: string;
  common_diseases_pests?: string;
  storage_requirements?: string;
  economic_uses?: string;
  description?: string;
  suitable_regions?: string[];
  names?: Record<string, string>;
  names_i18n?: Record<string, string>;
  duration_i18n?: Record<string, string>;
  season_i18n?: Record<string, string>;
  planting_i18n?: Record<string, string>;
}

const FALLBACK_CROPS: CropProfile[] = [
  {
    name: 'Wheat',
    arabic_name: 'قمح',
    scientific_name: 'Triticum aestivum',
    family: 'Poaceae',
    category: 'Cereal',
    temp_min: 3.0,
    temp_optimal_min: 15.0,
    temp_optimal_max: 24.0,
    temp_max: 32.0,
    water_min_mm: 350.0,
    water_optimal_min_mm: 450.0,
    water_optimal_max_mm: 650.0,
    water_max_mm: 900.0,
    soil_ph_min: 6.0,
    soil_ph_max: 7.5,
    growing_days_min: 110,
    growing_days_max: 160,
    salinity_tolerance_ds_m: 6.0,
    drought_tolerance: 'Moderate',
    expected_yield_ton_ha: '3.5 - 7.5',
    planting_period: 'Autumn (Winter wheat) / Early Spring',
    harvest_period: 'Early to Mid Summer',
    common_diseases_pests: 'Stem rust, Fusarium head blight, Aphids',
    description: 'Major global staple cereal adapted to temperate, Mediterranean, and continental climates.',
    suitable_regions: ['Europe', 'North America', 'Middle East & North Africa', 'Central Asia'],
  },
  {
    name: 'Olive',
    arabic_name: 'زيتون',
    scientific_name: 'Olea europaea',
    family: 'Oleaceae',
    category: 'Fruit Tree',
    temp_min: -7.0,
    temp_optimal_min: 18.0,
    temp_optimal_max: 30.0,
    temp_max: 42.0,
    water_min_mm: 200.0,
    water_optimal_min_mm: 400.0,
    water_optimal_max_mm: 650.0,
    water_max_mm: 900.0,
    soil_ph_min: 6.5,
    soil_ph_max: 8.5,
    growing_days_min: 180,
    growing_days_max: 240,
    salinity_tolerance_ds_m: 4.0,
    drought_tolerance: 'High',
    expected_yield_ton_ha: '5.0 - 12.0',
    planting_period: 'Early Spring',
    harvest_period: 'Late Autumn / Early Winter',
    common_diseases_pests: 'Olive fruit fly (Bactrocera oleae), Peacock spot',
    description: 'Ancient, highly drought-tolerant evergreen tree essential for Mediterranean and semi-arid agroforestry.',
    suitable_regions: ['Mediterranean Basin', 'Middle East', 'California', 'South Australia'],
  },
  {
    name: 'Date Palm',
    arabic_name: 'نخيل التمر',
    scientific_name: 'Phoenix dactylifera',
    family: 'Arecaceae',
    category: 'Fruit Tree',
    temp_min: 0.0,
    temp_optimal_min: 25.0,
    temp_optimal_max: 38.0,
    temp_max: 52.0,
    water_min_mm: 400.0,
    water_optimal_min_mm: 1000.0,
    water_optimal_max_mm: 1800.0,
    water_max_mm: 2400.0,
    soil_ph_min: 6.5,
    soil_ph_max: 8.5,
    growing_days_min: 180,
    growing_days_max: 220,
    salinity_tolerance_ds_m: 12.0,
    drought_tolerance: 'Very High',
    expected_yield_ton_ha: '8.0 - 18.0',
    planting_period: 'Spring / Early Summer',
    harvest_period: 'Late Summer to Mid Autumn',
    common_diseases_pests: 'Red palm weevil (Rhynchophorus ferrugineus), Dubas bug',
    description: 'Premier arid-zone oasis tree with exceptional salinity and heat tolerance.',
    suitable_regions: ['North Africa', 'Arabian Peninsula', 'Middle East', 'Southwestern US'],
  },
  {
    name: 'Barley',
    arabic_name: 'شعير',
    scientific_name: 'Hordeum vulgare',
    family: 'Poaceae',
    category: 'Cereal',
    temp_min: 2.0,
    temp_optimal_min: 12.0,
    temp_optimal_max: 22.0,
    temp_max: 30.0,
    water_min_mm: 250.0,
    water_optimal_min_mm: 350.0,
    water_optimal_max_mm: 500.0,
    water_max_mm: 700.0,
    soil_ph_min: 6.5,
    soil_ph_max: 8.5,
    growing_days_min: 90,
    growing_days_max: 130,
    salinity_tolerance_ds_m: 8.0,
    drought_tolerance: 'High',
    expected_yield_ton_ha: '2.5 - 6.0',
    planting_period: 'Late Autumn / Winter',
    harvest_period: 'Late Spring to Early Summer',
    common_diseases_pests: 'Barley yellow dwarf virus, Powdery mildew',
    description: 'Resilient cereal crop with superior salinity and drought resistance compared to other small grains.',
    suitable_regions: ['Global Arid/Semi-Arid', 'Europe', 'North Africa', 'Central Asia'],
  },
  {
    name: 'Citrus (Orange / Lemon)',
    arabic_name: 'حمضيات (برتقال / ليمون)',
    scientific_name: 'Citrus sinensis',
    family: 'Rutaceae',
    category: 'Fruit Tree',
    temp_min: 2.0,
    temp_optimal_min: 20.0,
    temp_optimal_max: 32.0,
    temp_max: 38.0,
    water_min_mm: 600.0,
    water_optimal_min_mm: 900.0,
    water_optimal_max_mm: 1200.0,
    water_max_mm: 1600.0,
    soil_ph_min: 6.0,
    soil_ph_max: 7.5,
    growing_days_min: 200,
    growing_days_max: 300,
    salinity_tolerance_ds_m: 2.5,
    drought_tolerance: 'Moderate',
    expected_yield_ton_ha: '20.0 - 45.0',
    planting_period: 'Early Spring',
    harvest_period: 'Winter to Spring',
    common_diseases_pests: 'Citrus greening (HLB), Citrus canker, Red mite',
    description: 'High-value evergreen subtropical fruit trees sensitive to severe frost and high salinity.',
    suitable_regions: ['Mediterranean', 'Nile Delta', 'Florida & California', 'Brazil'],
  },
  {
    name: 'Maize (Corn)',
    arabic_name: 'ذرة شامية',
    scientific_name: 'Zea mays',
    family: 'Poaceae',
    category: 'Cereal',
    temp_min: 10.0,
    temp_optimal_min: 20.0,
    temp_optimal_max: 30.0,
    temp_max: 38.0,
    water_min_mm: 450.0,
    water_optimal_min_mm: 600.0,
    water_optimal_max_mm: 850.0,
    water_max_mm: 1100.0,
    soil_ph_min: 5.8,
    soil_ph_max: 7.2,
    growing_days_min: 90,
    growing_days_max: 140,
    salinity_tolerance_ds_m: 1.7,
    drought_tolerance: 'Low to Moderate',
    expected_yield_ton_ha: '6.0 - 12.0',
    planting_period: 'Spring',
    harvest_period: 'Late Summer to Early Autumn',
    common_diseases_pests: 'Fall armyworm (Spodoptera frugiperda), Corn borer',
    description: 'Critical warm-season C4 cereal crop with high photosynthetic efficiency and productivity.',
    suitable_regions: ['Americas', 'Sub-Saharan Africa', 'Europe', 'East & South Asia'],
  },
];

const CATEGORY_I18N: Record<string, Record<string, string>> = {
  'Cereal': { en: 'Cereal', ar: 'حبوب', fr: 'Céréale', es: 'Cereal', de: 'Getreide', tr: 'Tahıl', pt: 'Cereal', zh: '谷物', ru: 'Зерновые' },
  'Vegetable': { en: 'Vegetable', ar: 'خضروات', fr: 'Légume', es: 'Verdura', de: 'Gemüse', tr: 'Sebze', pt: 'Hortaliça', zh: '蔬菜', ru: 'Овощи' },
  'Fruit & Tree': { en: 'Fruit & Tree', ar: 'فاكهة وأشجار', fr: 'Fruits et arbres', es: 'Frutas y árboles', de: 'Obst & Bäume', tr: 'Meyve ve Ağaç', pt: 'Frutas e Árvores', zh: '果树', ru: 'Фрукты и деревья' },
  'Fruit/Tree': { en: 'Fruit/Tree', ar: 'فاكهة وأشجار', fr: 'Fruits/Arbres', es: 'Frutas/Árboles', de: 'Obst/Bäume', tr: 'Meyve/Ağaç', pt: 'Frutas/Árvores', zh: '果树', ru: 'Фрукты/деревья' },
  'Nut/Tree': { en: 'Nut/Tree', ar: 'مكسرات وأشجار', fr: 'Noix/Arbres', es: 'Frutos secos', de: 'Nussbäume', tr: 'Kabuklu Yemiş', pt: 'Nozes/Árvores', zh: '坚果树', ru: 'Ореховые деревья' },
  'Legume': { en: 'Legume', ar: 'بقوليات', fr: 'Légumineuse', es: 'Legumbre', de: 'Hülsenfrucht', tr: 'Baklagil', pt: 'Leguminosa', zh: '豆类', ru: 'Бобовые' },
  'Oilseed': { en: 'Oilseed', ar: 'بذور زيتية', fr: 'Oléagineux', es: 'Oleaginosa', de: 'Ölsaat', tr: 'Yağlı Tohum', pt: 'Oleaginosa', zh: '油料作物', ru: 'Масличные' },
  'Root & Tuber': { en: 'Root & Tuber', ar: 'جذور ودرنات', fr: 'Racines et tubercules', es: 'Raíces y tubérculos', de: 'Wurzeln & Knollen', tr: 'Kök ve Yumru', pt: 'Raízes e Tubérculos', zh: '根茎类', ru: 'Корнеплоды и клубни' },
  'Root': { en: 'Root', ar: 'جذور', fr: 'Racine', es: 'Raíz', de: 'Wurzel', tr: 'Kök', pt: 'Raiz', zh: '根菜类', ru: 'Корнеплоды' },
  'Tuber': { en: 'Tuber', ar: 'درنات', fr: 'Tubercule', es: 'Tubérculo', de: 'Knolle', tr: 'Yumru', pt: 'Tubérculo', zh: '块茎类', ru: 'Клубнеплоды' },
  'Herb & Spice': { en: 'Herb & Spice', ar: 'أعشاب وتوابل', fr: 'Herbes et épices', es: 'Hierbas y especias', de: 'Kräuter & Gewürze', tr: 'Ot ve Baharat', pt: 'Ervas e Especiarias', zh: '香草与香料', ru: 'Травы и специи' },
  'Medicinal/Aromatic': { en: 'Medicinal/Aromatic', ar: 'طبية وعطرية', fr: 'Médicinale/Aromatique', es: 'Medicinal/Aromática', de: 'Heil-/Aromapflanze', tr: 'Tıbbi/Aromatik', pt: 'Medicinal/Aromática', zh: '药用/芳香作物', ru: 'Лекарственные и эфиромасличные' },
  'Industrial & Cash': { en: 'Industrial & Cash', ar: 'محاصيل صناعية ونقدية', fr: 'Industrielle', es: 'Industrial y comercial', de: 'Industriepflanze', tr: 'Endüstriyel', pt: 'Industrial', zh: '经济与工业作物', ru: 'Технические культуры' },
  'Cash Crop': { en: 'Cash Crop', ar: 'محصول نقدي', fr: 'Culture de rente', es: 'Cultivo comercial', de: 'Marktfrucht', tr: 'Nakit Mahsul', pt: 'Cultura Comercial', zh: '经济作物', ru: 'Товарная культура' },
  'Fiber': { en: 'Fiber', ar: 'ألياف', fr: 'Fibre', es: 'Fibra', de: 'Faserpflanze', tr: 'Lif Bitkisi', pt: 'Fibra', zh: '纤维作物', ru: 'Волокнистые' },
  'Forage': { en: 'Forage', ar: 'أعلاف', fr: 'Fourrage', es: 'Forraje', de: 'Futterpflanze', tr: 'Yem Bitkisi', pt: 'Forragem', zh: '牧草', ru: 'Кормовые' },
  'Greenhouse': { en: 'Greenhouse', ar: 'صوب زراعية', fr: 'Serre', es: 'Invernadero', de: 'Gewächshaus', tr: 'Sera', pt: 'Estufa', zh: '温室作物', ru: 'Тепличные' },
};

function translateCategory(cat: string, lang: string): string {
  return CATEGORY_I18N[cat]?.[lang] || cat;
}

export default function GlobalCropExplorerPage() {
  const { selectedLocation, language } = useAppStore();
  const t = getTranslation(language);

  const [crops, setCrops] = useState<CropProfile[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedCrop, setSelectedCrop] = useState<CropProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [envData, setEnvData] = useState<any>(null);

  // Load Crops and Location Environmental Data
  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const cropsRes = await cropsApi.list();
        const loadedCrops = cropsRes.data?.crops && cropsRes.data.crops.length > 0 ? cropsRes.data.crops : (CROPS_CATALOG as unknown as CropProfile[]);
        setCrops(loadedCrops);

        const cats = Array.from(new Set(loadedCrops.map((c: any) => c.category))) as string[];
        setCategories(cats.sort());
      } catch (err) {
        const fallback = CROPS_CATALOG as unknown as CropProfile[];
        setCrops(fallback);
        const cats = Array.from(new Set(fallback.map((c: any) => c.category))) as string[];
        setCategories(cats.sort());
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  useEffect(() => {
    async function loadEnv() {
      if (!selectedLocation) return;
      try {
        const envRes = await environmentApi.analyze(
          selectedLocation.latitude,
          selectedLocation.longitude
        );
        setEnvData(envRes.data);
      } catch (err) {
        // Location env unavailable
      }
    }
    loadEnv();
  }, [selectedLocation]);

  const cp = t.cropsPage;

  // Compute Suitability Score & Scientific Rationale
  const evaluateSuitability = (crop: CropProfile) => {
    if (!envData) {
      return {
        level: 'neutral',
        label: cp.awaitingLocation,
        badgeColor: 'bg-slate-100 text-slate-700 dark:bg-dark-surface dark:text-slate-300',
        score: null,
        reasons: [cp.selectLocationHint],
      };
    }

    const meanTemp = envData.metrics?.annual_mean_temperature_c ?? 22.0;
    const annualPrecip = envData.metrics?.annual_precipitation_mm ?? 350.0;
    const soilPh = envData.soil_profile?.soil_ph ?? 7.2;

    const reasons: string[] = [];
    let penalties = 0;

    // 1. Temperature Analysis
    if (meanTemp >= crop.temp_optimal_min && meanTemp <= crop.temp_optimal_max) {
      reasons.push(cp.reasonTempOptimal.replace('{temp}', meanTemp.toFixed(1)).replace('{min}', String(crop.temp_optimal_min)).replace('{max}', String(crop.temp_optimal_max)));
    } else if (meanTemp >= crop.temp_min && meanTemp <= crop.temp_max) {
      reasons.push(cp.reasonTempViable.replace('{temp}', meanTemp.toFixed(1)).replace('{min}', String(crop.temp_optimal_min)).replace('{max}', String(crop.temp_optimal_max)));
      penalties += 15;
    } else {
      reasons.push(cp.reasonTempConstraint.replace('{temp}', meanTemp.toFixed(1)).replace('{min}', String(crop.temp_min)).replace('{max}', String(crop.temp_max)));
      penalties += 40;
    }

    // 2. Hydrologic Precipitation Analysis
    if (annualPrecip >= crop.water_optimal_min_mm) {
      reasons.push(cp.reasonPrecipOk.replace('{precip}', annualPrecip.toFixed(0)).replace('{min}', String(crop.water_optimal_min_mm)).replace('{max}', String(crop.water_optimal_max_mm)));
    } else if (annualPrecip >= crop.water_min_mm) {
      reasons.push(cp.reasonPrecipDeficit.replace('{precip}', annualPrecip.toFixed(0)).replace('{need}', (crop.water_optimal_min_mm - annualPrecip).toFixed(0)));
      penalties += 10;
    } else {
      reasons.push(cp.reasonPrecipHighDeficit.replace('{precip}', annualPrecip.toFixed(0)).replace('{min}', String(crop.water_min_mm)));
      penalties += 25;
    }

    // 3. Soil pH Compatibility
    if (soilPh >= crop.soil_ph_min && soilPh <= crop.soil_ph_max) {
      reasons.push(cp.reasonSoilOk.replace('{ph}', soilPh.toFixed(1)).replace('{min}', String(crop.soil_ph_min)).replace('{max}', String(crop.soil_ph_max)));
    } else {
      reasons.push(cp.reasonSoilAdjust.replace('{ph}', soilPh.toFixed(1)).replace('{min}', String(crop.soil_ph_min)).replace('{max}', String(crop.soil_ph_max)));
      penalties += 10;
    }

    const finalScore = Math.max(10, 100 - penalties);

    if (finalScore >= 80) {
      return {
        level: 'suitable',
        label: t.crops.suitable || 'Highly Suitable',
        badgeColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800',
        score: finalScore,
        reasons,
      };
    } else if (finalScore >= 55) {
      return {
        level: 'marginal',
        label: t.crops.potentiallySuitable || 'Marginally Suitable',
        badgeColor: 'bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 border-amber-300 dark:border-amber-800',
        score: finalScore,
        reasons,
      };
    } else {
      return {
        level: 'unsuitable',
        label: t.crops.notSuitable || 'Unsuitable',
        badgeColor: 'bg-rose-100 text-rose-800 dark:bg-rose-950/80 dark:text-rose-300 border-rose-300 dark:border-rose-800',
        score: finalScore,
        reasons,
      };
    }
  };

  // Filter crops by search query and category
  const filteredCrops = crops.filter((c) => {
    const q = search.toLowerCase().trim();
    const localizedMatch = Object.values(c.names_i18n || c.names || {}).some((v) =>
      String(v).toLowerCase().includes(q)
    );
    const matchesSearch =
      !q ||
      c.name.toLowerCase().includes(q) ||
      (c.arabic_name && c.arabic_name.toLowerCase().includes(q)) ||
      localizedMatch ||
      c.scientific_name.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q) ||
      (c.description && c.description.toLowerCase().includes(q));

    const matchesCategory = selectedCategory === 'All' || c.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-dark-bg text-slate-900 dark:text-slate-100">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <TopBar />

        <main className="p-6 space-y-6 flex-1 max-w-7xl mx-auto w-full">
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-emerald-800/40 relative overflow-hidden">
            <div className="relative z-10 space-y-2 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{cp.badge}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
                {t.crops.title}
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {t.crops.subtitle}
              </p>
            </div>

            {selectedLocation && (
              <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center gap-4 text-xs text-slate-300">
                <div className="flex items-center gap-1.5 font-bold text-white">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{cp.evaluatingFor} {getLocalizedLocationName(selectedLocation.display_name, language)}</span>
                </div>
                {envData && (
                  <>
                    <span>• {cp.tempShort} {envData.metrics?.annual_mean_temperature_c?.toFixed(1)}°C</span>
                    <span>• {cp.precipShort} {envData.metrics?.annual_precipitation_mm?.toFixed(0)} {t.dashboardExtra.unitMmYr}</span>
                    <span>• {cp.soilShort} {envData.soil_profile?.texture_class || t.dashboardExtra.sandyLoamFallback} (pH {envData.soil_profile?.soil_ph || '7.0'})</span>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Search Bar & Categories Tabs */}
          <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border p-4 rounded-2xl shadow-sm space-y-4">
            <div className="relative w-full">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.crops.searchPlaceholder || 'Search crop name in English or Arabic (e.g. Wheat, قمح, Date Palm, نخيل)...'}
                className="w-full pl-10 pr-4 py-3 bg-slate-100 dark:bg-dark-surface border border-slate-300 dark:border-slate-700 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600 dark:hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
              <button
                onClick={() => setSelectedCategory('All')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === 'All'
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                    : 'bg-slate-100 dark:bg-dark-surface text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                {t.crops.allCategory || 'All Categories'} ({crops.length})
              </button>
              {categories.map((cat) => {
                const count = crops.filter((c) => c.category === cat).length;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                      selectedCategory === cat
                        ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                        : 'bg-slate-100 dark:bg-dark-surface text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
                    }`}
                  >
                    {translateCategory(cat, language)} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Crops Grid */}
          {loading ? (
            <div className="p-12 text-center text-slate-500">
              <Sprout className="w-8 h-8 animate-spin mx-auto text-emerald-600 mb-2" />
              <p className="text-xs font-bold">{t.common.loading || 'Loading crop database...'}</p>
            </div>
          ) : filteredCrops.length === 0 ? (
            <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border p-12 rounded-2xl text-center space-y-3">
              <HelpCircle className="w-10 h-10 mx-auto text-slate-400" />
              <h3 className="font-extrabold text-sm text-slate-800 dark:text-slate-200">
                {cp.noMatchesTitle}
              </h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                {cp.noMatchesDesc}
              </p>
              <button
                onClick={() => {
                  setSearch('');
                  setSelectedCategory('All');
                }}
                className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-500 transition-colors"
              >
                {cp.resetFiltersBtn}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredCrops.map((crop, idx) => {
                const suitability = evaluateSuitability(crop);
                return (
                  <div
                    key={`${crop.name}-${crop.scientific_name}-${idx}`}
                    onClick={() => setSelectedCrop(crop)}
                    className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border hover:border-emerald-500 dark:hover:border-emerald-500 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
                  >
                    <div>
                      {/* Category & Suitability Badges */}
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-100 dark:bg-dark-surface text-slate-600 dark:text-slate-300">
                          {translateCategory(crop.category, language)}
                        </span>
                        {suitability.score !== null && (
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-md border flex items-center gap-1 ${suitability.badgeColor}`}
                          >
                            {suitability.level === 'suitable' ? (
                              <CheckCircle2 className="w-3 h-3" />
                            ) : suitability.level === 'marginal' ? (
                              <AlertTriangle className="w-3 h-3" />
                            ) : (
                              <XCircle className="w-3 h-3" />
                            )}
                            <span>{suitability.label}</span>
                          </span>
                        )}
                      </div>

                      {/* Crop Name */}
                      <div className="space-y-0.5">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-extrabold text-base text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                            {getLocalizedCropName(crop, language)}
                          </h3>
                          {language !== 'en' && getLocalizedCropName(crop, language) !== crop.name && (
                            <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 font-sans truncate max-w-[110px]">
                              {crop.name}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] italic text-slate-400 font-serif">
                          {crop.scientific_name}
                        </p>
                      </div>

                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 line-clamp-2">
                        {crop.description}
                      </p>

                      {/* Quick Param Metrics */}
                      <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-100 dark:border-dark-border text-[11px]">
                        <div>
                          <span className="text-slate-400 block">{t.crops.tempRange || 'Optimal Temp'}</span>
                          <span className="font-bold text-slate-800 dark:text-slate-200" dir="ltr">
                            {crop.temp_optimal_min}–{crop.temp_optimal_max}°C
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-400 block">{t.crops.waterNeeds || 'Water Need'}</span>
                          <span className="font-bold text-slate-800 dark:text-slate-200" dir="ltr">
                            {crop.water_optimal_min_mm}–{crop.water_optimal_max_mm} mm
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-400 block">{t.crops.soilPh || 'Soil pH'}</span>
                          <span className="font-bold text-slate-800 dark:text-slate-200" dir="ltr">
                            {crop.soil_ph_min} – {crop.soil_ph_max}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-400 block">{t.crops.growthDays || 'Growth Days'}</span>
                          <span className="font-bold text-slate-800 dark:text-slate-200" dir="ltr">
                            {crop.growing_days_min}–{crop.growing_days_max} d
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-dark-border flex items-center justify-between text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      <span>{t.crops.viewDetails || 'Explore Agronomic Profile'}</span>
                      <span>→</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>

      {/* Crop Detailed Modal / Drawer */}
      {selectedCrop && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl space-y-6 animate-in fade-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-lg bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    {selectedCrop.category}
                  </span>
                  {selectedCrop.drought_tolerance && (
                    <span className="text-xs font-bold px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-dark-surface text-slate-600 dark:text-slate-300">
                      {cp.droughtTolerance} {selectedCrop.drought_tolerance}
                    </span>
                  )}
                </div>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white mt-2 flex items-center gap-3">
                  <span>{selectedCrop.name}</span>
                  {selectedCrop.arabic_name && (
                    <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                      ({selectedCrop.arabic_name})
                    </span>
                  )}
                </h2>
                <p className="text-xs italic text-slate-500 font-serif mt-0.5">
                  {selectedCrop.scientific_name} • {cp.familyLabel} {selectedCrop.family || cp.botanicalSpecies}
                </p>
              </div>

              <button
                onClick={() => setSelectedCrop(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-dark-surface transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Location Suitability Assessment Box */}
            {(() => {
              const evalRes = evaluateSuitability(selectedCrop);
              return (
                <div className="p-4 bg-slate-50 dark:bg-dark-surface rounded-2xl border border-slate-200 dark:border-dark-border space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{t.crops.whyExplanation}</span>
                    </span>
                    {evalRes.score !== null && (
                      <span className={`text-xs font-black px-2.5 py-1 rounded-lg border ${evalRes.badgeColor}`}>
                        {evalRes.label} ({evalRes.score}%)
                      </span>
                    )}
                  </div>
                  <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1 list-disc list-inside">
                    {evalRes.reasons.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>
              );
            })()}

            {/* Agronomic Technical Parameters Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3 bg-slate-50 dark:bg-dark-surface rounded-xl">
                <span className="text-slate-400 block font-semibold">{cp.thermalRange}</span>
                <span className="font-bold text-slate-900 dark:text-white mt-1 block" dir="ltr">
                  {selectedCrop.temp_optimal_min}–{selectedCrop.temp_optimal_max}°C
                </span>
                <span className="text-[10px] text-slate-400" dir="ltr">{cp.absPrefix} {selectedCrop.temp_min}–{selectedCrop.temp_max}°C</span>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-dark-surface rounded-xl">
                <span className="text-slate-400 block font-semibold">{cp.waterDemand}</span>
                <span className="font-bold text-slate-900 dark:text-white mt-1 block" dir="ltr">
                  {selectedCrop.water_optimal_min_mm}–{selectedCrop.water_optimal_max_mm} mm
                </span>
                <span className="text-[10px] text-slate-400" dir="ltr">{cp.minPrefix} {selectedCrop.water_min_mm} mm</span>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-dark-surface rounded-xl">
                <span className="text-slate-400 block font-semibold">{cp.soilPhRange}</span>
                <span className="font-bold text-slate-900 dark:text-white mt-1 block" dir="ltr">
                  {selectedCrop.soil_ph_min} – {selectedCrop.soil_ph_max}
                </span>
                <span className="text-[10px] text-slate-400" dir="ltr">ECe &lt; {selectedCrop.salinity_tolerance_ds_m || 3.0} dS/m</span>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-dark-surface rounded-xl">
                <span className="text-slate-400 block font-semibold">{cp.growthCycle}</span>
                <span className="font-bold text-slate-900 dark:text-white mt-1 block">
                  {selectedCrop.growing_days_min}–{selectedCrop.growing_days_max} {cp.daysUnit}
                </span>
                <span className="text-[10px] text-slate-400">{cp.yieldPrefix} {selectedCrop.expected_yield_ton_ha || 'N/A'} t/ha</span>
              </div>
            </div>

            {/* FAO-56 Crop Coefficients */}
            <div className="p-4 bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 rounded-2xl space-y-1.5 text-xs">
              <span className="font-bold text-emerald-800 dark:text-emerald-300 block">
                {cp.kcTitle}
              </span>
              <div className="grid grid-cols-3 gap-2 text-center pt-1 font-semibold text-slate-700 dark:text-slate-300">
                <div className="bg-white/80 dark:bg-dark-card p-2 rounded-lg">
                  <span className="block text-[10px] text-slate-400">{cp.kcInitial}</span>
                  <span className="font-bold text-emerald-600">{selectedCrop.kc_initial ?? 0.35}</span>
                </div>
                <div className="bg-white/80 dark:bg-dark-card p-2 rounded-lg">
                  <span className="block text-[10px] text-slate-400">{cp.kcMid}</span>
                  <span className="font-bold text-emerald-600">{selectedCrop.kc_mid ?? 1.15}</span>
                </div>
                <div className="bg-white/80 dark:bg-dark-card p-2 rounded-lg">
                  <span className="block text-[10px] text-slate-400">{cp.kcEnd}</span>
                  <span className="font-bold text-emerald-600">{selectedCrop.kc_end ?? 0.45}</span>
                </div>
              </div>
            </div>

            {/* Extended Agronomic Profiles */}
            <div className="space-y-3 text-xs">
              {selectedCrop.planting_period && (
                <div>
                  <span className="font-bold text-slate-700 dark:text-slate-300 block">{cp.calendarTitle}</span>
                  <p className="text-slate-600 dark:text-slate-400 mt-0.5">
                    {cp.plantingPrefix} <span className="font-semibold text-slate-900 dark:text-white">{selectedCrop.planting_period}</span> | {cp.harvestPrefix} <span className="font-semibold text-slate-900 dark:text-white">{selectedCrop.harvest_period}</span>
                  </p>
                </div>
              )}

              {selectedCrop.common_diseases_pests && (
                <div>
                  <span className="font-bold text-slate-700 dark:text-slate-300 block">{cp.diseasesTitle}</span>
                  <p className="text-slate-600 dark:text-slate-400 mt-0.5">{selectedCrop.common_diseases_pests}</p>
                </div>
              )}

              {selectedCrop.storage_requirements && (
                <div>
                  <span className="font-bold text-slate-700 dark:text-slate-300 block">{cp.storageTitle}</span>
                  <p className="text-slate-600 dark:text-slate-400 mt-0.5">{selectedCrop.storage_requirements}</p>
                </div>
              )}

              {selectedCrop.economic_uses && (
                <div>
                  <span className="font-bold text-slate-700 dark:text-slate-300 block">{cp.economicTitle}</span>
                  <p className="text-slate-600 dark:text-slate-400 mt-0.5">{selectedCrop.economic_uses}</p>
                </div>
              )}
            </div>

            {/* Close Button */}
            <div className="pt-2 border-t border-slate-100 dark:border-dark-border flex justify-end">
              <button
                onClick={() => setSelectedCrop(null)}
                className="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-dark-surface hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold transition-colors"
              >
                {cp.closeProfileBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
