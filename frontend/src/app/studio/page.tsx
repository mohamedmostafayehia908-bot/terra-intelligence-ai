'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { useAppStore } from '@/stores/appStore';
import { sustainabilityApi, projectsApi } from '@/services/api';
import { getTranslation } from '@/localization/translations';
import { DataQualityBadge } from '@/components/DataQualityBadge';
import { CROPS_CATALOG, getLocalizedCropName } from '@/data/crops_catalog';
import {
  Sprout,
  Sun,
  Droplets,
  Recycle,
  Layers,
  Warehouse,
  MapPin,
  DollarSign,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Loader2,
  Sparkles,
  Download,
  FolderPlus,
  ShieldCheck,
  BarChart3,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from 'recharts';
import toast from 'react-hot-toast';

const PROJECT_TYPES = [
  {
    id: 'hybrid_agrisolar',
    en: 'Hybrid Agrisolar Farm',
    ar: 'مزرعة هجينة (زراعة + طاقة شمسية)',
    descEn: 'Combines high-value crops with solar PV pumping & shade arrays.',
    descAr: 'يجمع بين المحاصيل عالية العائد وتشغيل طلمبات الري بالطاقة الشمسية.',
    icon: Layers,
  },
  {
    id: 'agriculture',
    en: 'Precision Agricultural Farm',
    ar: 'مشروع زراعة ذكية ومستدامة',
    descEn: 'Crop rotation, soil conditioning, and FAO-56 drip irrigation.',
    descAr: 'دورة زراعية مدروسة وتحسين التربة والري بالتنقيط الموفر للمياه.',
    icon: Sprout,
  },
  {
    id: 'solar_farm',
    en: 'Solar PV Energy Station',
    ar: 'محطة طاقة شمسية كهروضوئية',
    descEn: 'Commercial or community photovoltaic array with grid/battery tie.',
    descAr: 'محطة توليد كهرباء شمسية تجارية أو زراعية مع حساب معامل السعة.',
    icon: Sun,
  },
  {
    id: 'greenhouse',
    en: 'Climate-Smart Greenhouse',
    ar: 'صوب زراعية ذكية محمية',
    descEn: 'Controlled-environment horticulture with minimal evaporation.',
    descAr: 'إنتاج خضروات وفاكهة عالية القيمة بأقل استهلاك للمياه.',
    icon: Warehouse,
  },
  {
    id: 'irrigation',
    en: 'Smart Irrigation Modernization',
    ar: 'تحديث شبكات الري الذكي',
    descEn: 'Convert flood irrigation to pressurized solar drip networks.',
    descAr: 'تحويل الري بالغمر إلى شبكات تنقيط حديثة موفرة بنسبة 45%.',
    icon: Droplets,
  },
  {
    id: 'waste_to_resource',
    en: 'Circular Waste-to-Compost Hub',
    ar: 'تدوير المخلفات لإنتاج السماد والبيوجاز',
    descEn: 'Valorize agricultural residues into organic compost & bioenergy.',
    descAr: 'تحويل المخلفات الزراعية إلى كمبوست عضوي وطاقة حيوية.',
    icon: Recycle,
  },
];

export default function ProjectStudioPage() {
  const router = useRouter();
  const { selectedLocation, language } = useAppStore();
  const t = getTranslation(language);
  const st = t.studioPage;
  const isAr = language === 'ar';

  const [step, setStep] = useState(1);
  const [projectName, setProjectName] = useState(st.defaultProjectName);
  const [projectType, setProjectType] = useState('hybrid_agrisolar');
  const [areaUnit, setAreaUnit] = useState<'hectares' | 'feddans'>('hectares');
  const [areaInput, setAreaInput] = useState(5);
  const [budgetUsd, setBudgetUsd] = useState(45000);
  const [waterSource, setWaterSource] = useState('drip_well');
  const [selectedCropName, setSelectedCropName] = useState('Wheat');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [blueprint, setBlueprint] = useState<any>(null);
  const [selectedScenario, setSelectedScenario] = useState('balanced');

  const areaHectares = areaUnit === 'feddans' ? Number((areaInput * 0.42).toFixed(2)) : areaInput;
  const lat = selectedLocation?.latitude ?? 30.0444;
  const lon = selectedLocation?.longitude ?? 31.2357;
  const locName = selectedLocation?.display_name || (isAr ? 'القاهرة / دلتا النيل' : 'Cairo / Nile Basin');

  const buildLocalFallbackBlueprint = () => {
    const cropItem = CROPS_CATALOG.find((c) => c.name === selectedCropName) || CROPS_CATALOG[0];
    const localizedCropLabel = getLocalizedCropName(cropItem, language);
    const solarKw = projectType === 'solar_farm' ? Math.round(areaHectares * 450) : Math.max(10, Math.round(areaHectares * 6.5));
    const solarCapex = solarKw * 820;
    const irrigationCapex = projectType === 'solar_farm' ? 0 : Math.round(areaHectares * 2200);
    const landPrepCapex = Math.round(areaHectares * 650);
    const greenhouseCapex = projectType === 'greenhouse' ? Math.round(areaHectares * 14000) : 0;
    const totalCapex = solarCapex + irrigationCapex + landPrepCapex + greenhouseCapex;
    const annualOpex = Math.round(totalCapex * 0.08 + areaHectares * 420);
    const cropRevPerHa = projectType === 'greenhouse' ? Math.round(cropItem.est_revenue_per_ha * 1.45) : cropItem.est_revenue_per_ha;
    const cropRev = projectType === 'solar_farm' ? 0 : Math.round(areaHectares * cropRevPerHa);
    const solarRev = Math.round(solarKw * 1750 * 0.085);
    const carbonRev = Math.round(areaHectares * 4.2 * 18);
    const totalRev = cropRev + solarRev + carbonRev;
    const netCash = Math.max(1200, totalRev - annualOpex);
    const payback = Number((totalCapex / netCash).toFixed(1));
    const roi = Number(((netCash / Math.max(1, totalCapex)) * 100).toFixed(1));

    return {
      project_type: projectType,
      area_hectares: areaHectares,
      budget_usd: budgetUsd,
      budget_coverage_pct: Number((Math.min(1, budgetUsd / Math.max(1, totalCapex)) * 100).toFixed(1)),
      sustainability_index: 84.2,
      technical_feasibility_score: 86.5,
      financial_model: {
        provenance: 'Modeled Engineering Estimate (Offline Fallback)',
        total_capex_usd: totalCapex,
        annual_opex_usd: annualOpex,
        annual_revenue_usd: totalRev,
        net_annual_cashflow_usd: netCash,
        roi_pct: roi,
        payback_years: payback,
        capex_breakdown: [
          { item: isAr ? 'الطاقة الشمسية والضخ' : 'Solar PV & Pumping', amount_usd: solarCapex },
          { item: isAr ? 'شبكة الري بالتنقيط' : 'Precision Drip Irrigation', amount_usd: irrigationCapex },
          { item: isAr ? 'تجهيز الأرض والتربة' : 'Land Prep & Soil Conditioning', amount_usd: landPrepCapex },
          { item: isAr ? 'الصوب المحمية' : 'Protected Greenhouse Structure', amount_usd: greenhouseCapex },
        ],
        revenue_streams: [
          { stream: isAr ? 'مبيعات المحاصيل الزراعية' : 'Agricultural Produce Sales', amount_usd: cropRev },
          { stream: isAr ? 'توليد ووفر الطاقة الشمسية' : 'Solar Energy Generation / Savings', amount_usd: solarRev },
          { stream: isAr ? 'رصيد الكربون وتدوير المخلفات' : 'Carbon Credits & Biomass', amount_usd: carbonRev },
        ],
      },
      business_model: {
        executive_summary: isAr
          ? `مشروع ${projectName} على مساحة ${areaHectares} هكتار في ${locName} يحقق توازناً ممتازاً بين الإنتاج الزراعي والطاقة المتجددة بقدرة ${solarKw} كيلوواط.`
          : `${projectName} across ${areaHectares} ha at ${locName} pairs ${solarKw} kW solar PV with precision water management for resilient annual cashflow.`,
        primary_crop: `${localizedCropLabel} (${cropItem.scientific_name})`,
        recommended_solar_kw: solarKw,
        water_demand_m3_yr: Math.round(areaHectares * cropItem.water_mid_mm * 10),
        climate_risk_level: isAr ? 'متوسط' : 'Moderate',
        key_partners: ['Local Agritech Suppliers', 'Solar EPC Contractor', 'Regional Produce Off-takers'],
        implementation_stages: [
          { phase: isAr ? 'المرحلة 1: فحص التربة وتجهيز البنية (شهر 1-3)' : 'Phase 1: Soil Testing & Land Prep (Months 1-3)', milestone: isAr ? 'تجهيز البنية التحتية' : 'Site & soil baseline verified' },
          { phase: isAr ? 'المرحلة 2: تركيب الطاقة الشمسية (شهر 4-6)' : 'Phase 2: Solar PV & Pumping Commissioning (Months 4-6)', milestone: `${solarKw} kWp operational` },
          { phase: isAr ? 'المرحلة 3: شبكة الري والزراعة (شهر 7-9)' : 'Phase 3: Precision Drip & Planting (Months 7-9)', milestone: '45% water savings active' },
          { phase: isAr ? 'المرحلة 4: الحصاد والتدوير (شهر 10-12)' : 'Phase 4: Harvest & Circular Valorization (Months 10-12)', milestone: 'Full revenue cycle active' },
        ],
      },
      scenarios: [
        {
          id: 'conservative',
          name: isAr ? 'السيناريو الاقتصادي (بداية مرحلية)' : 'Conservative / Phased Start',
          capex_usd: Math.round(totalCapex * 0.55),
          annual_revenue_usd: Math.round(totalRev * 0.62),
          payback_years: Number(((totalCapex * 0.55) / Math.max(1000, totalRev * 0.62 - annualOpex * 0.6)).toFixed(1)),
          water_savings_pct: 35,
          risk_level: isAr ? 'منخفض' : 'Low',
        },
        {
          id: 'balanced',
          name: isAr ? 'السيناريو المتوازن (موصى به)' : 'Balanced Recommended',
          capex_usd: totalCapex,
          annual_revenue_usd: totalRev,
          payback_years: payback,
          water_savings_pct: 48,
          risk_level: isAr ? 'متوسط' : 'Moderate',
        },
        {
          id: 'high_tech',
          name: isAr ? 'السيناريو المتقدم (تقنيات ذكية)' : 'High-Tech Precision Scale',
          capex_usd: Math.round(totalCapex * 1.45),
          annual_revenue_usd: Math.round(totalRev * 1.68),
          payback_years: Number(((totalCapex * 1.45) / Math.max(1000, totalRev * 1.68 - annualOpex * 1.25)).toFixed(1)),
          water_savings_pct: 62,
          risk_level: isAr ? 'متوسط إلى مرتفع' : 'Moderate-High',
        },
      ],
    };
  };

  const handleGenerateBlueprint = async () => {
    setLoading(true);
    try {
      const res = await sustainabilityApi.studioBlueprint({
        latitude: lat,
        longitude: lon,
        project_type: projectType,
        area_hectares: areaHectares,
        budget_usd: budgetUsd,
        water_source: waterSource,
        language,
      });
      const cropItem = CROPS_CATALOG.find((c) => c.name === selectedCropName) || CROPS_CATALOG[0];
      const localizedCropLabel = getLocalizedCropName(cropItem, language);
      const data = res.data ? { ...res.data } : {};
      if (projectType !== 'solar_farm' && data.business_model) {
        data.business_model = {
          ...data.business_model,
          primary_crop: `${localizedCropLabel} (${cropItem.scientific_name})`,
        };
      }
      setBlueprint(data);
      setStep(4);
      toast.success(isAr ? 'تم توليد دراسة الجدوى ونموذج العمل بنجاح!' : 'Feasibility & Business Model generated!');
    } catch {
      setBlueprint(buildLocalFallbackBlueprint());
      setStep(4);
      toast.success(isAr ? 'تم حساب دراسة الجدوى عبر المحرك الهندسي المحلي' : 'Generated blueprint using local engineering engine');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveProject = async () => {
    setSaving(true);
    const chosenScenario = blueprint?.scenarios?.find((s: any) => s.id === selectedScenario) || blueprint?.scenarios?.[1];
    const newProject = {
      id: `studio-${Date.now()}`,
      name: projectName,
      type: projectType,
      location: locName,
      latitude: lat,
      longitude: lon,
      area_hectares: areaHectares,
      budget_usd: chosenScenario?.capex_usd || budgetUsd,
      roi_pct: blueprint?.financial_model?.roi_pct || 22.5,
      payback_years: chosenScenario?.payback_years || blueprint?.financial_model?.payback_years || 4.2,
      sustainability_index: blueprint?.sustainability_index || 84,
      status: 'active',
      created_at: new Date().toISOString(),
      blueprint,
    };

    try {
      await projectsApi.create({
        name: newProject.name,
        description: blueprint?.business_model?.executive_summary || 'Generated via Terra Project Studio',
        latitude: lat,
        longitude: lon,
        project_type: projectType,
      });
    } catch {
      // Save locally seamlessly if not authenticated or offline
    }

    try {
      const existing = JSON.parse(localStorage.getItem('terra_saved_projects') || '[]');
      localStorage.setItem('terra_saved_projects', JSON.stringify([newProject, ...existing]));
    } catch {}

    setSaving(false);
    toast.success(isAr ? 'تم حفظ المشروع في مساحة المشاريع!' : 'Project saved to workspace!');
    router.push('/projects');
  };

  const handleExportJson = () => {
    if (!blueprint) return;
    const blob = new Blob([JSON.stringify({ projectName, locName, ...blueprint }, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `terra-studio-blueprint-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const stepLabels = [1, 2, 3, 4, 5, 6, 7].map((n) => `${st.stepOf} ${n}`);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-dark-bg">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <TopBar />

        <main className="p-6 pb-24 space-y-6 flex-1 max-w-6xl mx-auto w-full">
          {/* Studio Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 text-white rounded-3xl p-6 shadow-lg border border-emerald-500/20">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
                <Sparkles className="w-4 h-4" />
                <span>{st.title}</span>
              </div>
              <h1 className="text-2xl font-black mt-1">
                {st.title}
              </h1>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl">
                {st.subtitle}
              </p>
            </div>
            <DataQualityBadge status={t.common.simulatedLabel} source="NASA POWER + FAO-56" />
          </div>

          {/* 7-Stage Stepper */}
          <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-3 shadow-sm overflow-x-auto">
            <div className="flex items-center justify-between min-w-[680px] gap-2">
              {stepLabels.map((label, idx) => {
                const sNum = idx + 1;
                const disabled = sNum >= 4 && !blueprint;
                const active = step === sNum;
                const done = step > sNum || (blueprint && sNum <= 7 && sNum < step);
                return (
                  <button
                    key={sNum}
                    disabled={disabled}
                    onClick={() => setStep(sNum)}
                    className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                      active
                        ? 'bg-emerald-600 text-white shadow-md'
                        : done
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300'
                        : disabled
                        ? 'text-slate-300 dark:text-slate-600 cursor-not-allowed'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-dark-surface'
                    }`}
                  >
                    {done && !active && <CheckCircle2 className="w-3.5 h-3.5" />}
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* STAGE 1: Project Idea */}
          {step === 1 && (
            <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm space-y-6">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1.5">
                  {st.projectNameLabel}
                </label>
                <input
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-dark-surface border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
                  {st.projectTypeLabel}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {PROJECT_TYPES.map((pt) => {
                    const Icon = pt.icon;
                    const selected = projectType === pt.id;
                    const typeCopy = st.types[pt.id];
                    return (
                      <button
                        key={pt.id}
                        type="button"
                        onClick={() => setProjectType(pt.id)}
                        className={`p-4 rounded-2xl border text-start transition-all cursor-pointer ${
                          selected
                            ? 'border-emerald-600 bg-emerald-50/70 dark:bg-emerald-950/40 ring-2 ring-emerald-500/30'
                            : 'border-slate-200 dark:border-slate-800 hover:border-emerald-400'
                        }`}
                      >
                        <Icon className={`w-6 h-6 mb-2 ${selected ? 'text-emerald-600' : 'text-slate-400'}`} />
                        <div className="font-bold text-sm text-slate-900 dark:text-white">
                          {typeCopy?.title || pt.en}
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          {typeCopy?.desc || pt.descEn}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => setStep(2)}
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 cursor-pointer"
                >
                  <span>{isAr ? 'التالي: تحديد الموقع' : 'Next: Select Location'}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </button>
              </div>
            </div>
          )}

          {/* STAGE 2: Location */}
          {step === 2 && (
            <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
                <div className="flex items-center gap-3">
                  <MapPin className="w-6 h-6 text-emerald-600" />
                  <div>
                    <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                      {isAr ? 'الموقع الجغرافي المحدد حالياً' : 'Active Project Coordinates'}
                    </div>
                    <div className="text-sm font-black text-slate-900 dark:text-white">
                      {locName} ({lat.toFixed(4)}, {lon.toFixed(4)})
                    </div>
                  </div>
                </div>
                <Link
                  href="/map"
                  className="px-4 py-2 rounded-xl bg-white dark:bg-dark-surface border border-emerald-300 dark:border-emerald-700 text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 transition-colors"
                >
                  {isAr ? 'تغيير الموقع على خريطة الأرض الحية' : 'Change on Living Earth Map'}
                </Link>
              </div>

              {projectType !== 'solar_farm' && (
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-dark-surface border border-slate-200 dark:border-slate-700 space-y-2">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    {t.projectBuilder.cropSelectLabel} ({CROPS_CATALOG.length})
                  </label>
                  <select
                    value={selectedCropName}
                    onChange={(e) => setSelectedCropName(e.target.value)}
                    className="w-full px-3 py-2.5 bg-white dark:bg-dark-card border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-900 dark:text-white"
                  >
                    {CROPS_CATALOG.map((c) => (
                      <option key={c.id + '_' + c.scientific_name} value={c.name}>
                        {getLocalizedCropName(c, language)} — {c.scientific_name} ({c.water_mid_mm} mm)
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="flex items-center justify-between">
                <button
                  onClick={() => setStep(1)}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-dark-surface text-xs font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
                  <span>{isAr ? 'السابق' : 'Back'}</span>
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 cursor-pointer"
                >
                  <span>{isAr ? 'التالي: الموارد والميزانية' : 'Next: Resources & Budget'}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </button>
              </div>
            </div>
          )}

          {/* STAGE 3: Resource & Budget Constraints */}
          {step === 3 && (
            <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1.5">
                    {isAr ? 'مساحة الأرض' : 'Land Area'}
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      min={0.5}
                      step={0.5}
                      value={areaInput}
                      onChange={(e) => setAreaInput(Math.max(0.5, Number(e.target.value)))}
                      className="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-dark-surface border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold"
                    />
                    <select
                      value={areaUnit}
                      onChange={(e) => setAreaUnit(e.target.value as 'hectares' | 'feddans')}
                      className="px-3 py-2.5 bg-slate-100 dark:bg-dark-surface border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold"
                    >
                      <option value="hectares">{isAr ? 'هكتار' : 'Hectares'}</option>
                      <option value="feddans">{isAr ? 'فدان' : 'Feddans'}</option>
                    </select>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">
                    {isAr ? `المكافئ بالهكتار: ${areaHectares} هكتار` : `Equivalent: ${areaHectares} ha`}
                  </p>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1.5">
                    {isAr ? 'الميزانية المتاحة (دولار أمريكي)' : 'Available Budget (USD)'}
                  </label>
                  <input
                    type="number"
                    min={1000}
                    step={1000}
                    value={budgetUsd}
                    onChange={(e) => setBudgetUsd(Math.max(1000, Number(e.target.value)))}
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-dark-surface border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1.5">
                    {isAr ? 'مصدر المياه المتاح' : 'Water Supply Source'}
                  </label>
                  <select
                    value={waterSource}
                    onChange={(e) => setWaterSource(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-dark-surface border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold"
                  >
                    <option value="drip_well">{isAr ? 'بئر جوفي + ري بالتنقيط' : 'Groundwater Well + Drip'}</option>
                    <option value="canal">{isAr ? 'ترعة / مصدر سطحي' : 'Surface Canal / River'}</option>
                    <option value="rainfed">{isAr ? 'زراعة مطرية' : 'Rainfed Only'}</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={() => setStep(2)}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-dark-surface text-xs font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
                  <span>{isAr ? 'السابق' : 'Back'}</span>
                </button>
                <button
                  onClick={handleGenerateBlueprint}
                  disabled={loading}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-emerald-600/20 cursor-pointer"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                  <span>{isAr ? 'توليد دراسة الجدوى ونموذج العمل' : 'Generate Feasibility & Business Model'}</span>
                </button>
              </div>
            </div>
          )}

          {/* STAGE 4: Feasibility Analysis */}
          {step === 4 && blueprint && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-5">
                  <div className="text-xs text-slate-500 font-semibold">{isAr ? 'الجدوى الفنية' : 'Technical Feasibility'}</div>
                  <div className="text-2xl font-black text-emerald-600 mt-1">{blueprint.technical_feasibility_score}/100</div>
                </div>
                <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-5">
                  <div className="text-xs text-slate-500 font-semibold">{isAr ? 'مؤشر الاستدامة' : 'Sustainability Index'}</div>
                  <div className="text-2xl font-black text-teal-600 mt-1">{blueprint.sustainability_index}/100</div>
                </div>
                <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-5">
                  <div className="text-xs text-slate-500 font-semibold">{isAr ? 'القدرة الشمسية الموصى بها' : 'Recommended Solar'}</div>
                  <div className="text-2xl font-black text-amber-500 mt-1">{blueprint.business_model.recommended_solar_kw} kWp</div>
                </div>
                <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-5">
                  <div className="text-xs text-slate-500 font-semibold">{isAr ? 'تغطية الميزانية' : 'Budget Coverage'}</div>
                  <div className="text-2xl font-black text-blue-600 mt-1">{blueprint.budget_coverage_pct}%</div>
                </div>
              </div>

              <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-6 space-y-4">
                <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>{isAr ? 'ملخص الجدوى الفنية والبيئية' : 'Technical & Environmental Feasibility Summary'}</span>
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {blueprint.business_model.executive_summary}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-dark-surface">
                    <span className="text-slate-400 block">{isAr ? 'المحصول الأساسي المقترح' : 'Primary Crop'}</span>
                    <span className="font-bold text-slate-900 dark:text-white">{blueprint.business_model.primary_crop}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-dark-surface">
                    <span className="text-slate-400 block">{isAr ? 'الاحتياج المائي السنوي' : 'Annual Water Demand'}</span>
                    <span className="font-bold text-slate-900 dark:text-white">{blueprint.business_model.water_demand_m3_yr.toLocaleString()} m³/yr</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-dark-surface">
                    <span className="text-slate-400 block">{isAr ? 'مستوى المخاطر المناخية' : 'Climate Risk Level'}</span>
                    <span className="font-bold text-slate-900 dark:text-white">{blueprint.business_model.climate_risk_level}</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-between">
                <button onClick={() => setStep(3)} className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-dark-surface text-xs font-bold">
                  {isAr ? 'تعديل المدخلات' : 'Adjust Inputs'}
                </button>
                <button
                  onClick={() => setStep(5)}
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 cursor-pointer"
                >
                  <span>{isAr ? 'التالي: النموذج المالي وخطة العمل' : 'Next: Financial & Business Model'}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </button>
              </div>
            </div>
          )}

          {/* STAGE 5: Financial Model & Business Model Canvas */}
          {step === 5 && blueprint && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-5">
                  <div className="text-xs text-slate-500">{isAr ? 'التكلفة التأسيسية (CAPEX)' : 'Total CAPEX'}</div>
                  <div className="text-xl font-black text-slate-900 dark:text-white mt-1">
                    ${blueprint.financial_model.total_capex_usd.toLocaleString()}
                  </div>
                </div>
                <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-5">
                  <div className="text-xs text-slate-500">{isAr ? 'الإيراد السنوي المتوقع' : 'Est. Annual Revenue'}</div>
                  <div className="text-xl font-black text-emerald-600 mt-1">
                    ${blueprint.financial_model.annual_revenue_usd.toLocaleString()}
                  </div>
                </div>
                <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-5">
                  <div className="text-xs text-slate-500">{isAr ? 'العائد على الاستثمار (ROI)' : 'Annual ROI'}</div>
                  <div className="text-xl font-black text-teal-600 mt-1">{blueprint.financial_model.roi_pct}%</div>
                </div>
                <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-5">
                  <div className="text-xs text-slate-500">{isAr ? 'فترة الاسترداد' : 'Payback Period'}</div>
                  <div className="text-xl font-black text-amber-500 mt-1">
                    {blueprint.financial_model.payback_years} {isAr ? 'سنوات' : 'yrs'}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-6">
                  <h3 className="font-bold text-sm mb-4 flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-emerald-600" />
                    <span>{isAr ? 'توزيع التكلفة التأسيسية (CAPEX)' : 'CAPEX Breakdown (USD)'}</span>
                  </h3>
                  <div className="h-56 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={blueprint.financial_model.capex_breakdown.filter((x: any) => x.amount_usd > 0)}>
                        <XAxis dataKey="item" tick={{ fontSize: 10 }} />
                        <YAxis tick={{ fontSize: 10 }} />
                        <Tooltip />
                        <Bar dataKey="amount_usd" radius={[6, 6, 0, 0]}>
                          {blueprint.financial_model.capex_breakdown.map((_: any, i: number) => (
                            <Cell key={i} fill={['#10b981', '#0ea5e9', '#f59e0b', '#8b5cf6'][i % 4]} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-6 space-y-3">
                  <h3 className="font-bold text-sm flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-600" />
                    <span>{isAr ? 'خارطة التنفيذ المرحلية' : 'Phased Implementation Roadmap'}</span>
                  </h3>
                  <div className="space-y-2.5">
                    {blueprint.business_model.implementation_stages.map((st: any, idx: number) => (
                      <div key={idx} className="p-3 rounded-xl bg-slate-50 dark:bg-dark-surface border border-slate-200/60 dark:border-slate-800">
                        <div className="text-xs font-bold text-slate-900 dark:text-white">{st.phase}</div>
                        <div className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-0.5">{st.milestone}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-between">
                <button onClick={() => setStep(4)} className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-dark-surface text-xs font-bold">
                  {isAr ? 'السابق' : 'Back'}
                </button>
                <button
                  onClick={() => setStep(6)}
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 cursor-pointer"
                >
                  <span>{isAr ? 'التالي: مقارنة السيناريوهات' : 'Next: Compare Scenarios'}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </button>
              </div>
            </div>
          )}

          {/* STAGE 6: Scenarios Comparison */}
          {step === 6 && blueprint && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {blueprint.scenarios.map((sc: any) => {
                  const chosen = selectedScenario === sc.id;
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => setSelectedScenario(sc.id)}
                      className={`p-5 rounded-2xl border text-start transition-all cursor-pointer ${
                        chosen
                          ? 'border-emerald-600 bg-emerald-50/70 dark:bg-emerald-950/40 ring-2 ring-emerald-500/30'
                          : 'bg-white dark:bg-dark-card border-slate-200 dark:border-dark-border hover:border-emerald-400'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-black text-slate-900 dark:text-white">{sc.name}</span>
                        {chosen && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
                      </div>
                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between">
                          <span className="text-slate-500">{t.modulesExtra.capexLabel}</span>
                          <span className="font-bold">${sc.capex_usd.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">{isAr ? 'الإيراد السنوي:' : 'Annual Revenue:'}</span>
                          <span className="font-bold text-emerald-600">${sc.annual_revenue_usd.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">{isAr ? 'الاسترداد:' : 'Payback:'}</span>
                          <span className="font-bold">{sc.payback_years} {isAr ? 'سنة' : 'yrs'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">{isAr ? 'توفير المياه:' : 'Water Saved:'}</span>
                          <span className="font-bold text-blue-600">{sc.water_savings_pct}%</span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-between">
                <button onClick={() => setStep(5)} className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-dark-surface text-xs font-bold">
                  {isAr ? 'السابق' : 'Back'}
                </button>
                <button
                  onClick={() => setStep(7)}
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 cursor-pointer"
                >
                  <span>{isAr ? 'التالي: الحفظ والتصدير' : 'Next: Save & Export'}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </button>
              </div>
            </div>
          )}

          {/* STAGE 7: Save & Export */}
          {step === 7 && blueprint && (
            <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-8 text-center space-y-5">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center mx-auto">
                <DollarSign className="w-7 h-7" />
              </div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">
                {isAr ? 'مشروعك جاهز للحفظ والتنفيذ!' : 'Your Project Blueprint is Ready!'}
              </h2>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                {isAr
                  ? 'احفظ المشروع في مساحة عمل المشاريع لمتابعة المهام والتكاليف، أو قم بتصدير ملف دراسة الجدوى.'
                  : 'Save this venture into your Projects Workspace to track milestones, or export the engineering blueprint JSON.'}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  onClick={handleExportJson}
                  className="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-dark-surface hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-bold text-xs flex items-center gap-2 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>{isAr ? 'تصدير ملف الدراسة (JSON)' : 'Export Blueprint JSON'}</span>
                </button>
                <button
                  onClick={handleSaveProject}
                  disabled={saving}
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-emerald-600/20 cursor-pointer"
                >
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <FolderPlus className="w-4 h-4" />}
                  <span>{isAr ? 'حفظ في مساحة المشاريع' : 'Save to Projects Workspace'}</span>
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
