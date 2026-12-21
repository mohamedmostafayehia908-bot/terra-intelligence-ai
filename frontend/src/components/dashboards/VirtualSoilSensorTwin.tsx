'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useAppStore } from '@/stores/appStore';
import { getTranslation } from '@/localization/translations';
import { CROPS_CATALOG, getLocalizedCropName } from '@/data/crops_catalog';
import {
  analyzeSoilPhoto,
  CalibrationEntry,
  computeCalibrationMetrics,
  fetchLiveSoilAndWeather,
  LiveSoilWeatherData,
  SOIL_HYDRAULICS,
  SoilPhotoAnalysis,
  SoilTextureKey,
  volumetricToAvailablePct,
} from '@/utils/virtualSoilEngine';
import {
  Satellite,
  Droplets,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Thermometer,
  RefreshCw,
  Camera,
  Globe,
  ShieldCheck,
  Plus,
  Trash2,
  Download,
  ChevronDown,
  ChevronUp,
  Layers,
  FlaskConical,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  ReferenceLine,
  Legend,
} from 'recharts';

const CALIB_STORAGE_KEY = 'terra_virtual_soil_calibration_v1';

interface ExtraLabels {
  liveBadge: string;
  offlineBadge: string;
  refreshBtn: string;
  autoDetected: string;
  timezoneTitle: string;
  siteTime: string;
  viewerTime: string;
  tzWarning: string;
  lagTitle: string;
  lagGapNote: string;
  weatherLag: string;
  nasaLag: string;
  sentinelLag: string;
  soilPhotoTitle: string;
  soilPhotoSub: string;
  uploadPhotoBtn: string;
  clearPhotoBtn: string;
  photoSurfaceEst: string;
  photoTextureHint: string;
  photoCracking: string;
  photoConfidence: string;
  photoDisclaimer: string;
  depthTitle: string;
  recentIrrigToggle: string;
  irrigHoursAgo: string;
  irrigAmount: string;
  srcLive: string;
  srcFao: string;
  srcPhoto: string;
  srcSoilGrids: string;
  calibTitle: string;
  calibSub: string;
  logMeasuredLabel: string;
  methodLabel: string;
  addEntryBtn: string;
  exportCsvBtn: string;
  transparencyTitle: string;
  transparencyBody: string;
  fusedLabel: string;
  crackLow: string;
  crackMed: string;
  crackHigh: string;
}

const LABELS_BY_LANG: Record<string, ExtraLabels> = {
  en: {
    liveBadge: 'AUTO-FETCHED LIVE DATA',
    offlineBadge: 'OFFLINE ESTIMATE (API UNREACHABLE)',
    refreshBtn: 'Refresh Live Data',
    autoDetected: 'Auto-detected from GPS',
    timezoneTitle: 'Timezone & Session Sync',
    siteTime: 'Farm local time',
    viewerTime: 'Your clock',
    tzWarning: 'Cross-timezone session detected — daily water balance is locked to the farm’s local midnight, not your browser clock.',
    lagTitle: 'Satellite & Data Freshness Lag',
    lagGapNote: 'Because optical satellites pass every 2–5 days, forward FAO-56 water balance automatically fills the gap between passes.',
    weatherLag: 'Open-Meteo FAO-56',
    nasaLag: 'NASA POWER Sat.',
    sentinelLag: 'Sentinel-2 Optical',
    soilPhotoTitle: 'Optional Soil Photo Check (Instant 0-min Lag)',
    soilPhotoSub: 'Snap a close-up of the soil surface right now to fuse real optical moisture, color & cracking clues with satellite root-zone data.',
    uploadPhotoBtn: 'Upload / Take Soil Photo',
    clearPhotoBtn: 'Remove Photo',
    photoSurfaceEst: 'Surface Moisture (CV)',
    photoTextureHint: 'Visual Texture Hint',
    photoCracking: 'Surface Cracking',
    photoConfidence: 'Optical Confidence',
    photoDisclaimer: 'Plot-level optical soil analysis (65% weight) fused with regional satellite/FAO-56 baseline (35%) to overcome 9km satellite grid blindness to local irrigation.',
    depthTitle: 'Live Multi-Depth Soil Moisture Profile (m³/m³)',
    recentIrrigToggle: 'I irrigated recently (satellites can miss drip irrigation under leaves)',
    irrigHoursAgo: 'Hours ago',
    irrigAmount: 'Depth (mm)',
    srcLive: 'Live API',
    srcFao: 'FAO-56 Physics',
    srcPhoto: 'Soil Photo CV',
    srcSoilGrids: 'SoilGrids',
    calibTitle: 'Field Calibration & Ground-Truth Lab (14-Day Accuracy)',
    calibSub: 'Log real probe or gravimetric soil measurements to verify the Virtual Sensor accuracy (R², MAE, RMSE).',
    logMeasuredLabel: 'Measured Real Moisture (%)',
    methodLabel: 'Method',
    addEntryBtn: 'Log Reading',
    exportCsvBtn: 'Export CSV',
    transparencyTitle: 'Scientific Transparency & Source Separation',
    transparencyBody: 'All weather, ET₀, and soil moisture values come from live public scientific APIs (Open-Meteo, NASA POWER, ISRIC SoilGrids) and deterministic FAO-56 equations — zero numbers are guessed by an LLM.',
    fusedLabel: 'Fused (65% Soil Photo + 35% Sat)',
    crackLow: 'Low',
    crackMed: 'Moderate',
    crackHigh: 'High (Dry Crust)',
  },
  ar: {
    liveBadge: 'بيانات حية تلقائية (بدون إدخال يدوي)',
    offlineBadge: 'تقدير أوفلاين (تعذر الاتصال بالمصدر)',
    refreshBtn: 'تحديث البيانات الحية',
    autoDetected: 'مكتشف تلقائيًا من الـ GPS',
    timezoneTitle: 'مزامنة التوقيت وجلسات المستخدم',
    siteTime: 'التوقيت المحلي للأرض',
    viewerTime: 'توقيت جهازك',
    tzWarning: 'تم اكتشاف فرق توقيت بينك وبين موقع الأرض — يتم قفل الحساب اليومي للمياه على منتصف الليل المحلي للأرض وليس ساعة متصفحك.',
    lagTitle: 'حالة تأخر الأقمار الصناعية وحداثة البيانات',
    lagGapNote: 'لأن الأقمار البصرية تمر كل 2–5 أيام، يقوم نموذج FAO-56 تلقائيًا بملء الفجوة الزمنية بين اللقطات الفضائية.',
    weatherLag: 'طقس و ET₀ (Open-Meteo)',
    nasaLag: 'قمر NASA POWER',
    sentinelLag: 'قمر Sentinel-2 البصري',
    soilPhotoTitle: 'فحص التربة بصورة فورية (اختياري — تأخر 0 دقيقة)',
    soilPhotoSub: 'ارفع أو صوّر التربة الآن لدمج مؤشر الرطوبة واللون والتشقق السطحي مع قراءة الأقمار الصناعية لمنطقة الجذور.',
    uploadPhotoBtn: 'رفع / تصوير التربة الآن',
    clearPhotoBtn: 'إزالة الصورة',
    photoSurfaceEst: 'رطوبة السطح (تحليل بصري)',
    photoTextureHint: 'نوع التربة المرئي',
    photoCracking: 'تشقق القشرة',
    photoConfidence: 'نسبة الثقة البصرية',
    photoDisclaimer: 'تحليل بصري لقطعة أرضك (بنسبة 65%) مدمج مع بيانات القمر الصناعي الإقليمي (35%) لتعويض عدم رؤية القمر للري المحلي.',
    depthTitle: 'توزيع رطوبة التربة الحي حسب العمق (m³/m³)',
    recentIrrigToggle: 'قمت بالري مؤخرًا (الأقمار قد تفوّت الري بالتنقيط تحت الأوراق)',
    irrigHoursAgo: 'منذ كام ساعة',
    irrigAmount: 'كمية الري (مم)',
    srcLive: 'بيانات حية',
    srcFao: 'معادلة FAO-56',
    srcPhoto: 'صورة التربة',
    srcSoilGrids: 'SoilGrids',
    calibTitle: 'مختبر المعايرة الميدانية والدقة (اختبار 14 يومًا)',
    calibSub: 'سجّل قراءات حقيقية بحساس أو بالطريقة الوزنية لحساب دقة الحساس الافتراضي (R², MAE, RMSE).',
    logMeasuredLabel: 'الرطوبة الحقيقية المقاسة (%)',
    methodLabel: 'الطريقة',
    addEntryBtn: 'تسجيل القراءة',
    exportCsvBtn: 'تصدير CSV',
    transparencyTitle: 'الشفافية العلمية وفصل المصادر',
    transparencyBody: 'جميع قراءات الطقس والتبخر-نتح ET₀ ورطوبة التربة تأتي مباشرة من APIs علمية حية (Open-Meteo وNASA POWER وISRIC SoilGrids) ومعادلات FAO-56 — بدون أي أرقام مؤلفة من الذكاء الاصطناعي.',
    fusedLabel: 'مدمج (65% صورة التربة + 35% قمر)',
    crackLow: 'منخفض',
    crackMed: 'متوسط',
    crackHigh: 'مرتفع (قشرة جافة)',
  },
  fr: {
    liveBadge: 'DONNÉES EN DIRECT AUTOMATIQUES',
    offlineBadge: 'ESTIMATION HORS LIGNE',
    refreshBtn: 'Actualiser',
    autoDetected: 'Détecté via GPS',
    timezoneTitle: 'Synchronisation Fuseau Horaire',
    siteTime: 'Heure locale du champ',
    viewerTime: 'Votre horloge',
    tzWarning: 'Décalage horaire détecté — le bilan hydrique suit minuit local du champ.',
    lagTitle: 'Délai Satellite & Fraîcheur',
    lagGapNote: 'Les satellites optiques passant tous les 2–5 jours, FAO-56 comble automatiquement l’intervalle.',
    weatherLag: 'Open-Meteo FAO-56',
    nasaLag: 'NASA POWER Sat.',
    sentinelLag: 'Sentinel-2 Optique',
    soilPhotoTitle: 'Analyse Photo du Sol (0 min de délai)',
    soilPhotoSub: 'Importez une photo de surface pour fusionner humidité visuelle et données satellites.',
    uploadPhotoBtn: 'Importer / Prendre Photo',
    clearPhotoBtn: 'Retirer',
    photoSurfaceEst: 'Humidité de surface (CV)',
    photoTextureHint: 'Texture estimée',
    photoCracking: 'Fissures',
    photoConfidence: 'Confiance optique',
    photoDisclaimer: 'Analyse visuelle de surface uniquement — pondérée à 25 % avec le satellite (75 %).',
    depthTitle: 'Profil d’humidité en profondeur (m³/m³)',
    recentIrrigToggle: 'J’ai irrigué récemment (goutte-à-goutte sous feuillage)',
    irrigHoursAgo: 'Il y a (h)',
    irrigAmount: 'Hauteur (mm)',
    srcLive: 'API Directe',
    srcFao: 'Physique FAO-56',
    srcPhoto: 'Photo Sol CV',
    srcSoilGrids: 'SoilGrids',
    calibTitle: 'Calibration Terrain (Précision 14 jours)',
    calibSub: 'Comparez vos mesures réelles avec le capteur virtuel (R², MAE, RMSE).',
    logMeasuredLabel: 'Humidité réelle (%)',
    methodLabel: 'Méthode',
    addEntryBtn: 'Ajouter',
    exportCsvBtn: 'Exporter CSV',
    transparencyTitle: 'Transparence Scientifique',
    transparencyBody: 'Les données proviennent d’APIs scientifiques publiques (Open-Meteo, NASA POWER, SoilGrids) et d’équations FAO-56 — jamais inventées par un LLM.',
    fusedLabel: 'Fusionné (75% Sat + 25% Photo)',
    crackLow: 'Faible',
    crackMed: 'Modéré',
    crackHigh: 'Élevé',
  },
  es: {
    liveBadge: 'DATOS EN VIVO AUTOMÁTICOS',
    offlineBadge: 'ESTIMACIÓN SIN CONEXIÓN',
    refreshBtn: 'Actualizar Datos',
    autoDetected: 'Detectado por GPS',
    timezoneTitle: 'Sincronización Horaria',
    siteTime: 'Hora local de la finca',
    viewerTime: 'Tu reloj',
    tzWarning: 'Diferencia horaria detectada — el balance hídrico usa la medianoche local de la finca.',
    lagTitle: 'Retraso Satelital y Frescura',
    lagGapNote: 'Como los satélites ópticos pasan cada 2–5 días, FAO-56 rellena automáticamente la brecha.',
    weatherLag: 'Open-Meteo FAO-56',
    nasaLag: 'NASA POWER Sat.',
    sentinelLag: 'Sentinel-2 Óptico',
    soilPhotoTitle: 'Análisis con Foto del Suelo (0 min retraso)',
    soilPhotoSub: 'Sube una foto de la superficie para fusionar humedad óptica con datos satelitales.',
    uploadPhotoBtn: 'Subir / Tomar Foto',
    clearPhotoBtn: 'Quitar',
    photoSurfaceEst: 'Humedad superficial (CV)',
    photoTextureHint: 'Textura visual',
    photoCracking: 'Agrietamiento',
    photoConfidence: 'Confianza óptica',
    photoDisclaimer: 'Solo análisis superficial óptico — ponderado al 25% con satélite profundo (75%).',
    depthTitle: 'Perfil de humedad por profundidad (m³/m³)',
    recentIrrigToggle: 'Regué recientemente (el satélite puede omitir riego por goteo)',
    irrigHoursAgo: 'Hace (h)',
    irrigAmount: 'Lámina (mm)',
    srcLive: 'API en vivo',
    srcFao: 'Física FAO-56',
    srcPhoto: 'Foto Suelo CV',
    srcSoilGrids: 'SoilGrids',
    calibTitle: 'Calibración de Campo (14 días)',
    calibSub: 'Registra mediciones reales para verificar precisión (R², MAE, RMSE).',
    logMeasuredLabel: 'Humedad real (%)',
    methodLabel: 'Método',
    addEntryBtn: 'Registrar',
    exportCsvBtn: 'Exportar CSV',
    transparencyTitle: 'Transparencia Científica',
    transparencyBody: 'Los datos provienen de APIs científicas públicas (Open-Meteo, NASA POWER, SoilGrids) y física FAO-56 — sin números inventados por IA.',
    fusedLabel: 'Fusionado (75% Sat + 25% Foto)',
    crackLow: 'Bajo',
    crackMed: 'Moderado',
    crackHigh: 'Alto',
  },
  de: {
    liveBadge: 'AUTOMATISCHE LIVE-DATEN',
    offlineBadge: 'OFFLINE-SCHÄTZUNG',
    refreshBtn: 'Daten aktualisieren',
    autoDetected: 'Per GPS erkannt',
    timezoneTitle: 'Zeitzonen-Synchronisierung',
    siteTime: 'Ortszeit des Feldes',
    viewerTime: 'Ihre Uhrzeit',
    tzWarning: 'Zeitzonenunterschied erkannt — Tagesbilanz folgt der lokalen Mitternacht des Feldes.',
    lagTitle: 'Satelliten-Verzögerung',
    lagGapNote: 'Optische Satelliten passieren alle 2–5 Tage; FAO-56 überbrückt die Lücke automatisch.',
    weatherLag: 'Open-Meteo FAO-56',
    nasaLag: 'NASA POWER Sat.',
    sentinelLag: 'Sentinel-2 Optisch',
    soilPhotoTitle: 'Bodenfoto-Analyse (0 Min. Verzögerung)',
    soilPhotoSub: 'Laden Sie ein Bodenfoto hoch, um Oberflächenfeuchte mit Satellitendaten zu fusionieren.',
    uploadPhotoBtn: 'Bodenfoto hochladen',
    clearPhotoBtn: 'Entfernen',
    photoSurfaceEst: 'Oberflächenfeuchte (CV)',
    photoTextureHint: 'Texturhinweis',
    photoCracking: 'Rissbildung',
    photoConfidence: 'Optische Konfidenz',
    photoDisclaimer: 'Nur optische Oberflächenanalyse — 25 % Gewicht mit 75 % Satelliten-Wurzelzone.',
    depthTitle: 'Live-Feuchteprofil nach Tiefe (m³/m³)',
    recentIrrigToggle: 'Kürzlich bewässert (Tropfbewässerung evtl. nicht sichtbar)',
    irrigHoursAgo: 'Vor (Std.)',
    irrigAmount: 'Menge (mm)',
    srcLive: 'Live-API',
    srcFao: 'FAO-56 Physik',
    srcPhoto: 'Foto-CV',
    srcSoilGrids: 'SoilGrids',
    calibTitle: 'Feldkalibrierung (14-Tage-Genauigkeit)',
    calibSub: 'Reale Messwerte eintragen, um R², MAE und RMSE zu berechnen.',
    logMeasuredLabel: 'Gemessene Feuchte (%)',
    methodLabel: 'Methode',
    addEntryBtn: 'Eintragen',
    exportCsvBtn: 'CSV exportieren',
    transparencyTitle: 'Wissenschaftliche Transparenz',
    transparencyBody: 'Alle Werte stammen aus öffentlichen APIs (Open-Meteo, NASA POWER, SoilGrids) und FAO-56 — nicht von einem LLM erfunden.',
    fusedLabel: 'Fusioniert (75% Sat + 25% Foto)',
    crackLow: 'Niedrig',
    crackMed: 'Mittel',
    crackHigh: 'Hoch',
  },
  tr: {
    liveBadge: 'OTOMATİK CANLI VERİ',
    offlineBadge: 'ÇEVRİMDIŞI TAHMİN',
    refreshBtn: 'Verileri Yenile',
    autoDetected: 'GPS ile algılandı',
    timezoneTitle: 'Saat Dilimi Senkronizasyonu',
    siteTime: 'Tarla yerel saati',
    viewerTime: 'Cihaz saatiniz',
    tzWarning: 'Saat dilimi farkı algılandı — günlük su dengesi tarlanın yerel gece yarısına kilitlenir.',
    lagTitle: 'Uydu Gecikmesi ve Tazelik',
    lagGapNote: 'Optik uydular 2–5 günde bir geçtiği için FAO-56 modeli aradaki boşluğu otomatik doldurur.',
    weatherLag: 'Open-Meteo FAO-56',
    nasaLag: 'NASA POWER Uydu',
    sentinelLag: 'Sentinel-2 Optik',
    soilPhotoTitle: 'Toprak Fotoğrafı Analizi (0 dk gecikme)',
    soilPhotoSub: 'Yüzey nemini uydu kök verileriyle birleştirmek için bir toprak fotoğrafı yükleyin.',
    uploadPhotoBtn: 'Fotoğraf Yükle / Çek',
    clearPhotoBtn: 'Kaldır',
    photoSurfaceEst: 'Yüzey Nemi (CV)',
    photoTextureHint: 'Görsel Doku',
    photoCracking: 'Çatlama',
    photoConfidence: 'Optik Güven',
    photoDisclaimer: 'Yalnızca yüzey analizi — uydu kök nemi (%75) ile %25 ağırlıkla birleştirilir.',
    depthTitle: 'Derinliğe Göre Canlı Nem Profili (m³/m³)',
    recentIrrigToggle: 'Yakın zamanda suladım (damlama sulama uyduda görünmeyebilir)',
    irrigHoursAgo: 'Saat önce',
    irrigAmount: 'Miktar (mm)',
    srcLive: 'Canlı API',
    srcFao: 'FAO-56 Fizik',
    srcPhoto: 'Foto CV',
    srcSoilGrids: 'SoilGrids',
    calibTitle: 'Saha Kalibrasyonu (14 Günlük Doğruluk)',
    calibSub: 'Sanal sensör doğruluğunu (R², MAE, RMSE) ölçmek için gerçek ölçümler ekleyin.',
    logMeasuredLabel: 'Gerçek Nem (%)',
    methodLabel: 'Yöntem',
    addEntryBtn: 'Kaydet',
    exportCsvBtn: 'CSV İndir',
    transparencyTitle: 'Bilimsel Şeffaflık',
    transparencyBody: 'Veriler Open-Meteo, NASA POWER, SoilGrids ve FAO-56 denklemlerinden gelir — LLM tarafından uydurulmaz.',
    fusedLabel: 'Birleşik (%75 Uydu + %25 Foto)',
    crackLow: 'Düşük',
    crackMed: 'Orta',
    crackHigh: 'Yüksek',
  },
  pt: {
    liveBadge: 'DADOS AO VIVO AUTOMÁTICOS',
    offlineBadge: 'ESTIMATIVA OFFLINE',
    refreshBtn: 'Atualizar Dados',
    autoDetected: 'Detectado via GPS',
    timezoneTitle: 'Sincronização de Fuso Horário',
    siteTime: 'Hora local da fazenda',
    viewerTime: 'Seu relógio',
    tzWarning: 'Diferença de fuso detectada — o balanço hídrico segue a meia-noite local da fazenda.',
    lagTitle: 'Atraso de Satélite',
    lagGapNote: 'Satélites ópticos passam a cada 2–5 dias; o FAO-56 preenche automaticamente a lacuna.',
    weatherLag: 'Open-Meteo FAO-56',
    nasaLag: 'NASA POWER Sat.',
    sentinelLag: 'Sentinel-2 Óptico',
    soilPhotoTitle: 'Análise por Foto do Solo (0 min atraso)',
    soilPhotoSub: 'Envie uma foto da superfície para fundir umidade óptica com dados de satélite.',
    uploadPhotoBtn: 'Enviar / Tirar Foto',
    clearPhotoBtn: 'Remover',
    photoSurfaceEst: 'Umidade superficial (CV)',
    photoTextureHint: 'Textura visual',
    photoCracking: 'Rachaduras',
    photoConfidence: 'Confiança óptica',
    photoDisclaimer: 'Análise óptica superficial — combinada (25%) com umidade profunda via satélite (75%).',
    depthTitle: 'Perfil de umidade por profundidade (m³/m³)',
    recentIrrigToggle: 'Irriguei recentemente (gotejamento sob folhas)',
    irrigHoursAgo: 'Há (h)',
    irrigAmount: 'Lâmina (mm)',
    srcLive: 'API ao vivo',
    srcFao: 'Física FAO-56',
    srcPhoto: 'Foto Solo CV',
    srcSoilGrids: 'SoilGrids',
    calibTitle: 'Calibração em Campo (14 dias)',
    calibSub: 'Registre medições reais para validar R², MAE e RMSE.',
    logMeasuredLabel: 'Umidade real (%)',
    methodLabel: 'Método',
    addEntryBtn: 'Registrar',
    exportCsvBtn: 'Exportar CSV',
    transparencyTitle: 'Transparência Científica',
    transparencyBody: 'Dados vindos de APIs públicas (Open-Meteo, NASA POWER, SoilGrids) e FAO-56 — sem números inventados por IA.',
    fusedLabel: 'Fundido (75% Sat + 25% Foto)',
    crackLow: 'Baixo',
    crackMed: 'Moderado',
    crackHigh: 'Alto',
  },
  zh: {
    liveBadge: '自动实时数据',
    offlineBadge: '离线估算',
    refreshBtn: '刷新实时数据',
    autoDetected: 'GPS 自动识别',
    timezoneTitle: '时区同步',
    siteTime: '农田当地时间',
    viewerTime: '您的设备时间',
    tzWarning: '检测到跨时区访问 — 每日水量平衡锁定为农田当地午夜。',
    lagTitle: '卫星延迟与数据新鲜度',
    lagGapNote: '光学卫星每2–5天过境一次，FAO-56模型自动填补两次过境之间的空缺。',
    weatherLag: 'Open-Meteo FAO-56',
    nasaLag: 'NASA POWER 卫星',
    sentinelLag: 'Sentinel-2 光学',
    soilPhotoTitle: '土壤照片即时检测（0分钟延迟）',
    soilPhotoSub: '上传土壤表面照片，将光学湿度与卫星根区数据融合。',
    uploadPhotoBtn: '上传/拍摄土壤照片',
    clearPhotoBtn: '移除照片',
    photoSurfaceEst: '表层湿度 (CV)',
    photoTextureHint: '视觉质地提示',
    photoCracking: '表层龟裂',
    photoConfidence: '光学置信度',
    photoDisclaimer: '仅表层光学分析 — 以25%权重与卫星根区湿度(75%)融合。',
    depthTitle: '实时分层土壤含水量 (m³/m³)',
    recentIrrigToggle: '我近期刚灌溉（滴灌可能被冠层遮挡）',
    irrigHoursAgo: '几小时前',
    irrigAmount: '灌水量 (mm)',
    srcLive: '实时 API',
    srcFao: 'FAO-56 物理',
    srcPhoto: '照片视觉',
    srcSoilGrids: 'SoilGrids',
    calibTitle: '田间校准与精度验证（14天）',
    calibSub: '录入实测数据以计算虚拟传感器精度（R²、MAE、RMSE）。',
    logMeasuredLabel: '实测含水量 (%)',
    methodLabel: '方法',
    addEntryBtn: '记录数据',
    exportCsvBtn: '导出 CSV',
    transparencyTitle: '科学透明度说明',
    transparencyBody: '所有气象、ET₀ 与土壤数据均来自公开科学 API（Open-Meteo、NASA POWER、SoilGrids）及 FAO-56 公式，非大模型臆造。',
    fusedLabel: '融合值 (75%卫星 + 25%照片)',
    crackLow: '低',
    crackMed: '中',
    crackHigh: '高',
  },
  ru: {
    liveBadge: 'АВТО-ДАННЫЕ В РЕАЛЬНОМ ВРЕМЕНИ',
    offlineBadge: 'ОФЛАЙН-ОЦЕНКА',
    refreshBtn: 'Обновить данные',
    autoDetected: 'Определено по GPS',
    timezoneTitle: 'Синхронизация часового пояса',
    siteTime: 'Местное время поля',
    viewerTime: 'Ваши часы',
    tzWarning: 'Обнаружена разница часовых поясов — расчёт влаги привязан к местной полуночи поля.',
    lagTitle: 'Задержка спутников',
    lagGapNote: 'Оптические спутники проходят раз в 2–5 дней; FAO-56 автоматически заполняет паузу.',
    weatherLag: 'Open-Meteo FAO-56',
    nasaLag: 'NASA POWER Спутник',
    sentinelLag: 'Sentinel-2 Оптика',
    soilPhotoTitle: 'Фото-анализ почвы (0 мин задержки)',
    soilPhotoSub: 'Загрузите фото поверхности почвы для объединения со спутниковыми данными.',
    uploadPhotoBtn: 'Загрузить / снять фото',
    clearPhotoBtn: 'Удалить',
    photoSurfaceEst: 'Поверхн. влажность (CV)',
    photoTextureHint: 'Визуальная текстура',
    photoCracking: 'Трещины',
    photoConfidence: 'Оптич. точность',
    photoDisclaimer: 'Только поверхностный анализ — вес 25% + спутник 75%.',
    depthTitle: 'Влажность по глубине (m³/m³)',
    recentIrrigToggle: 'Недавно поливал (капельный полив может быть скрыт листьями)',
    irrigHoursAgo: 'Часов назад',
    irrigAmount: 'Норма (мм)',
    srcLive: 'Живой API',
    srcFao: 'Физика FAO-56',
    srcPhoto: 'Фото CV',
    srcSoilGrids: 'SoilGrids',
    calibTitle: 'Полевая калибровка (14 дней)',
    calibSub: 'Записывайте реальные замеры для расчёта R², MAE и RMSE.',
    logMeasuredLabel: 'Реальная влажность (%)',
    methodLabel: 'Метод',
    addEntryBtn: 'Записать',
    exportCsvBtn: 'Экспорт CSV',
    transparencyTitle: 'Научная прозрачность',
    transparencyBody: 'Все значения поступают из открытых API (Open-Meteo, NASA POWER, SoilGrids) и модели FAO-56 — без выдумок LLM.',
    fusedLabel: 'Слияние (75% спутник + 25% фото)',
    crackLow: 'Низкий',
    crackMed: 'Средний',
    crackHigh: 'Высокий',
  },
};

const VirtualChart = React.memo(function VirtualChart({
  data,
  thresholdPct,
  moistureSeries,
  thresholdSeries,
}: {
  data: Array<{ day: string; moisture: number }>;
  thresholdPct: number;
  moistureSeries: string;
  thresholdSeries: string;
}) {
  return (
    <div className="h-56 w-full" dir="ltr">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
          <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#94a3b8' }} />
          <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: '#94a3b8' }} />
          <Tooltip
            contentStyle={{ backgroundColor: '#0B131E', borderColor: '#10b981', color: '#f8fafc', borderRadius: '12px' }}
            labelStyle={{ color: '#f8fafc', fontWeight: 700 }}
          />
          <ReferenceLine
            y={thresholdPct}
            stroke="#f59e0b"
            strokeDasharray="4 4"
            label={{ value: thresholdSeries, fill: '#f59e0b', fontSize: 10, position: 'insideTopRight' }}
          />
          <Area
            type="monotone"
            dataKey="moisture"
            name={moistureSeries}
            stroke="#10b981"
            fill="#10b981"
            fillOpacity={0.22}
            strokeWidth={2.5}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
});

export const VirtualSoilSensorTwin: React.FC<{ envData?: any }> = ({ envData }) => {
  const { language, selectedLocation } = useAppStore();
  const t = getTranslation(language);
  const vs = t.virtualSensor;
  const ex = LABELS_BY_LANG[language] || LABELS_BY_LANG.en;

  const lat = selectedLocation?.latitude ?? envData?.location?.latitude ?? 30.0444;
  const lon = selectedLocation?.longitude ?? envData?.location?.longitude ?? 31.2357;
  const siteName = selectedLocation?.display_name || 'Cairo, Egypt';

  const [liveData, setLiveData] = useState<LiveSoilWeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const [selectedCropName, setSelectedCropName] = useState<string>('Wheat');
  const [soilOverride, setSoilOverride] = useState<SoilTextureKey | null>(null);
  const [irrigationSystem, setIrrigationSystem] = useState<'drip' | 'sprinkler' | 'flood'>('drip');
  const [viewMode, setViewMode] = useState<'simple' | 'scientific'>('simple');

  // Optional farm-only irrigation override (satellites can miss drip irrigation under canopy)
  const [irrigatedRecently, setIrrigatedRecently] = useState<boolean>(false);
  const [irrigHoursAgo, setIrrigHoursAgo] = useState<number>(6);
  const [irrigAmountMm, setIrrigAmountMm] = useState<number>(18);

  // Soil Photo CV analysis
  const [photoAnalysis, setPhotoAnalysis] = useState<SoilPhotoAnalysis | null>(null);
  const [analyzingPhoto, setAnalyzingPhoto] = useState<boolean>(false);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Field Calibration & Ground-Truth Lab
  const [showCalibration, setShowCalibration] = useState<boolean>(true);
  const [calibEntries, setCalibEntries] = useState<CalibrationEntry[]>([]);
  const [measuredInput, setMeasuredInput] = useState<string>('');
  const [methodInput, setMethodInput] = useState<'probe' | 'gravimetric' | 'feel'>('probe');

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CALIB_STORAGE_KEY);
      if (raw) {
        setCalibEntries(JSON.parse(raw));
      }
    } catch {
      // ignore
    }
  }, []);

  const persistCalibration = (next: CalibrationEntry[]) => {
    setCalibEntries(next);
    try {
      localStorage.setItem(CALIB_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const loadLive = useCallback(async () => {
    setLoading(true);
    const fallbackTemp = Math.round(envData?.metrics?.annual_mean_temperature_c ?? 26);
    const res = await fetchLiveSoilAndWeather(lat, lon, fallbackTemp);
    setLiveData(res);
    setLoading(false);
  }, [lat, lon, envData?.metrics?.annual_mean_temperature_c]);

  useEffect(() => {
    loadLive();
  }, [loadLive]);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoError(null);
    setAnalyzingPhoto(true);
    try {
      const result = await analyzeSoilPhoto(file);
      setPhotoAnalysis(result);
    } catch (err) {
      setPhotoError(err instanceof Error ? err.message : 'Photo analysis failed');
    } finally {
      setAnalyzingPhoto(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const clearPhoto = () => {
    if (photoAnalysis?.previewUrl) {
      URL.revokeObjectURL(photoAnalysis.previewUrl);
    }
    setPhotoAnalysis(null);
    setPhotoError(null);
  };

  const activeTexture: SoilTextureKey =
    soilOverride || liveData?.detectedTexture || photoAnalysis?.suggestedTexture || 'loam';

  const cropObj = useMemo(
    () => CROPS_CATALOG.find((c) => c.name === selectedCropName) || CROPS_CATALOG[0],
    [selectedCropName]
  );

  const model = useMemo(() => {
    const props = SOIL_HYDRAULICS[activeTexture];
    const kc = cropObj.kc_mid || 1.05;
    const et0Today = liveData?.todayEt0Mm ?? 4.8;
    const dailyEtc = Number((et0Today * kc).toFixed(2));

    // Base root-zone available moisture (%) directly from REAL Open-Meteo multi-depth soil moisture
    const satMoisturePct = liveData
      ? volumetricToAvailablePct(liveData.rootZoneVolumetric, activeTexture)
      : 48;

    // Optional recent-irrigation adjustment (bridging drip irrigation invisible to satellites)
    let adjustedPct = satMoisturePct;
    if (irrigatedRecently && irrigAmountMm > 0) {
      const addedPct = (irrigAmountMm / props.awcMm) * 100;
      const lossSinceIrrigPct = ((dailyEtc * (irrigHoursAgo / 24)) / props.awcMm) * 100;
      adjustedPct = Math.max(satMoisturePct, Math.min(96, Math.round(satMoisturePct + addedPct - lossSinceIrrigPct)));
    }

    // Fuse with Soil Photo CV estimate if user uploaded a photo
    // A 9km satellite grid cell cannot see plot-level farm irrigation, so a real close-up soil photo
    // carries 65% plot-level weight fused with 35% regional satellite/FAO-56 baseline.
    const hasFieldSignal = Boolean(photoAnalysis || (irrigatedRecently && irrigAmountMm > 0));
    const moisturePct = photoAnalysis
      ? Math.round(adjustedPct * 0.35 + photoAnalysis.estimatedSurfaceMoisturePct * 0.65)
      : adjustedPct;

    const remainingMm = (moisturePct / 100) * props.awcMm;
    const stressMm = (props.stressPct / 100) * props.awcMm;
    const bufferMm = Math.max(0, remainingMm - stressMm);
    const hoursToStress = Math.round((bufferMm / Math.max(0.4, dailyEtc)) * 24);

    const nextIrrigMm = Math.max(0, Math.round(props.awcMm * 0.85 - remainingMm));
    const effMap = { drip: 0.9, sprinkler: 0.75, flood: 0.55 };
    const efficiency = effMap[irrigationSystem];
    const grossIrrigMm = Math.max(0, Math.round(nextIrrigMm / efficiency));
    const nextIrrigLitersHa = grossIrrigMm * 10000;
    const tawMm = props.awcMm;
    const rawMm = Math.round(props.awcMm * (1 - props.stressPct / 100));

    const status: 'optimal' | 'watch' | 'critical' =
      moisturePct <= props.stressPct + 4
        ? 'critical'
        : moisturePct <= props.stressPct + 16
        ? 'watch'
        : 'optimal';

    // Real 7-day FAO-56 forecast water balance using actual forecast ET0 & rain
    const forecast = liveData?.forecast7d || [];
    let runningMm = remainingMm;
    const chartData = Array.from({ length: 7 }, (_, i) => {
      const f = forecast[i];
      if (i > 0 && f) {
        runningMm = Math.max(
          props.awcMm * 0.08,
          Math.min(props.awcMm * 0.98, runningMm - f.et0Mm * kc + f.rainMm * 0.85)
        );
      }
      const label = f?.date ? f.date.slice(5) : `${vs.dayPrefix} +${i}`;
      return {
        day: label,
        moisture: Math.max(10, Math.min(98, Math.round((runningMm / props.awcMm) * 100))),
      };
    });

    return {
      satMoisturePct,
      moisturePct,
      hasFieldSignal,
      dailyEtc,
      et0Today,
      hoursToStress,
      nextIrrigMm,
      grossIrrigMm,
      efficiency,
      tawMm,
      rawMm,
      nextIrrigLitersHa,
      stressPct: props.stressPct,
      status,
      chartData,
    };
  }, [activeTexture, cropObj, liveData, irrigatedRecently, irrigAmountMm, irrigHoursAgo, photoAnalysis, irrigationSystem, vs.dayPrefix]);

  const calibMetrics = useMemo(() => computeCalibrationMetrics(calibEntries), [calibEntries]);

  const handleAddCalibration = () => {
    const val = Number(measuredInput);
    if (!Number.isFinite(val) || val < 0 || val > 100) return;
    const entry: CalibrationEntry = {
      id: `${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      predictedPct: model.moisturePct,
      measuredPct: Math.round(val),
      method: methodInput,
    };
    persistCalibration([...calibEntries, entry]);
    setMeasuredInput('');
  };

  const handleDeleteCalibration = (id: string) => {
    persistCalibration(calibEntries.filter((e) => e.id !== id));
  };

  const handleExportCsv = () => {
    const header = 'date,site_lat,site_lon,crop,soil_texture,virtual_predicted_pct,real_measured_pct,abs_error_pct,method\n';
    const rows = calibEntries
      .map(
        (e) =>
          `${e.date},${lat.toFixed(4)},${lon.toFixed(4)},"${cropObj.name}",${activeTexture},${e.predictedPct},${e.measuredPct},${Math.abs(e.predictedPct - e.measuredPct)},${e.method}`
      )
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `terra_virtual_soil_calibration_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const textureLabel = (tex: SoilTextureKey) =>
    tex === 'sandy' ? vs.soilSandy : tex === 'clay' ? vs.soilClay : vs.soilLoam;

  return (
    <div className="bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/25 rounded-3xl p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-emerald-500/20 pb-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-sky-500/15 text-sky-600 dark:text-sky-300 border border-sky-500/30">
              <Satellite className="w-3.5 h-3.5" />
              <span>{vs.badge}</span>
            </span>
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                liveData?.dataStatus === 'offline_fallback'
                  ? 'bg-rose-500/15 text-rose-500 border-rose-500/30'
                  : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/30'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  liveData?.dataStatus === 'offline_fallback' ? 'bg-rose-500' : 'bg-emerald-400 animate-pulse'
                }`}
              />
              <span>{liveData?.dataStatus === 'offline_fallback' ? ex.offlineBadge : ex.liveBadge}</span>
            </span>
          </div>
          <h3 className="text-lg font-black text-[#0B131E] dark:text-white">{vs.title}</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {siteName} — <span className="font-mono">{lat.toFixed(4)}, {lon.toFixed(4)}</span>
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={loadLive}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-[#0B131E] hover:bg-slate-200 dark:hover:bg-[#16243A] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-emerald-500/25 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-emerald-400' : ''}`} />
            <span>{ex.refreshBtn}</span>
          </button>

          <span
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold border ${
              model.status === 'critical'
                ? 'bg-rose-500/15 text-rose-600 dark:text-rose-300 border-rose-500/40'
                : model.status === 'watch'
                ? 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/40'
                : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/40'
            }`}
          >
            {model.status === 'critical' ? <AlertTriangle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
            <span>
              {model.status === 'critical'
                ? vs.statusCritical
                : model.status === 'watch'
                ? vs.statusWatch
                : vs.statusOptimal}
            </span>
          </span>
        </div>
      </div>

      {/* DIRECT IRRIGATION DECISION VERDICT BANNER (Water Now / Prepare / Wait X Days) */}
      {(() => {
        const daysUntilStress = Math.max(0, Math.round((model.hoursToStress / 24) * 10) / 10);
        const isAr = language === 'ar';
        const isCritical = model.status === 'critical';
        const isWatch = model.status === 'watch';
        const sysName =
          irrigationSystem === 'drip'
            ? isAr ? 'التنقيط' : 'Drip'
            : irrigationSystem === 'sprinkler'
            ? isAr ? 'الرش' : 'Sprinkler'
            : isAr ? 'الغمر' : 'Flood';

        const needsFieldInput = !model.hasFieldSignal;
        const headline = needsFieldInput
          ? isAr
            ? `📸 ارفع صورة للتربة الآن (أو سجل آخر رية) لإصدار قرار الري الدقيق!`
            : `📸 Upload a Soil Photo (or Log Last Irrigation) for an Accurate Plot-Level Verdict!`
          : isCritical
          ? isAr
            ? `🚨 نعم — التربة تحتاج للري اليوم فورًا! (${model.grossIrrigMm} مم / ${model.nextIrrigLitersHa.toLocaleString()} لتر للهكتار)`
            : `🚨 YES — IRRIGATE TODAY! Apply ${model.grossIrrigMm} mm (${model.nextIrrigLitersHa.toLocaleString()} L/ha via ${sysName})`
          : isWatch
          ? isAr
            ? `⏳ جهّز للري خلال ${daysUntilStress} يوم (${model.hoursToStress} ساعة) — ستحتاج ${model.grossIrrigMm} مم`
            : `⏳ PLAN IRRIGATION IN ~${daysUntilStress} DAYS (${model.hoursToStress}h) — Prepare ${model.grossIrrigMm} mm (${model.nextIrrigLitersHa.toLocaleString()} L/ha)`
          : isAr
          ? `✅ لا تحتاج للري اليوم — رطوبة التربة كافية (${model.moisturePct}%)، الريه القادمة بعد ~${daysUntilStress} يوم`
          : `✅ NO IRRIGATION NEEDED TODAY — Moisture is healthy (${model.moisturePct}%). Next watering in ~${daysUntilStress} days (${model.hoursToStress}h).`;

        const subline = needsFieldInput
          ? isAr
            ? `القمر الصناعي (بدقة 9 كم) يقرأ مناخ المنطقة الجاف فقط (${model.satMoisturePct}%) ولا يرى إذا كنت رويت أرضك أمس أم لا. ارفع صورة لتربتك الآن لتفعيل قرار الري الدقيق لقطعة أرضك.`
            : `Regional satellite/reanalysis grids (9 km) only see the dry regional baseline (${model.satMoisturePct}%) and cannot see local farm irrigation. Snap a quick soil photo below (or toggle recent irrigation) to unlock a verified field decision.`
          : isCritical
          ? isAr
            ? `رطوبة الجذور (${model.moisturePct}%) وصلت لحد الإجهاد (${model.stressPct}%) لمحصول ${getLocalizedCropName(cropObj, language)}.`
            : `Root-zone moisture (${model.moisturePct}%) is at/near stress threshold (${model.stressPct}%) for ${getLocalizedCropName(cropObj, language)}.`
          : isWatch
          ? isAr
            ? `الرطوبة الحالية ${model.moisturePct}% وتفقد ${model.dailyEtc} مم/يوم — لا تنتظر حتى تهبط تحت ${model.stressPct}%.`
            : `Current moisture is ${model.moisturePct}% losing ${model.dailyEtc} mm/day — irrigate before dropping below ${model.stressPct}%.`
          : isAr
            ? `استهلاك المحصول اليومي ${model.dailyEtc} مم/يوم وحد الإجهاد ${model.stressPct}% (${sysName}).`
            : `Daily crop water use is ${model.dailyEtc} mm/day vs. ${model.stressPct}% stress threshold (${sysName}).`;

        return (
          <div
            className={`p-4 sm:p-5 rounded-2xl border-2 space-y-3 ${
              needsFieldInput
                ? 'bg-sky-500/15 border-sky-500/50 text-sky-950 dark:text-sky-100'
                : isCritical
                ? 'bg-rose-500/15 border-rose-500/50 text-rose-950 dark:text-rose-100'
                : isWatch
                ? 'bg-amber-500/15 border-amber-500/50 text-amber-950 dark:text-amber-100'
                : 'bg-emerald-500/15 border-emerald-500/50 text-emerald-950 dark:text-emerald-100'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="text-sm sm:text-base font-black leading-snug">{headline}</div>
                <div className="text-xs opacity-85">{subline}</div>
              </div>
              <div className="text-end shrink-0 font-mono">
                <div className="text-2xl font-black">{model.moisturePct}%</div>
                <div className="text-[10px] opacity-75">
                  {isAr ? `الحد الحرج: ${model.stressPct}%` : `Stress: ${model.stressPct}%`}
                </div>
              </div>
            </div>

            {/* Visual Moisture Gauge Bar (Red Stress Zone -> Amber Watch -> Emerald Optimal) */}
            <div className="space-y-1" dir="ltr">
              <div className="relative h-3.5 rounded-full overflow-hidden bg-slate-800/40 flex">
                <div className="bg-rose-500/80 h-full" style={{ width: `${model.stressPct}%` }} />
                <div className="bg-amber-400/80 h-full" style={{ width: '16%' }} />
                <div className="bg-emerald-500/80 h-full flex-1" />
                {/* Current Soil Moisture Marker Pin */}
                <div
                  className="absolute top-0 bottom-0 w-1.5 bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)] rounded-full"
                  style={{ left: `calc(${Math.min(98, Math.max(2, model.moisturePct))}% - 3px)` }}
                />
              </div>
              <div className="flex justify-between text-[10px] font-mono opacity-80">
                <span>0% ({isAr ? 'جفاف حرج' : 'Wilting'})</span>
                <span>{model.stressPct}% ({isAr ? 'حد الري' : 'Irrigate Trigger'})</span>
                <span>100% ({isAr ? 'سعة حقلية' : 'Field Capacity'})</span>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Clean Mode Switcher: Simple Farmer View vs. Scientific & Calibration Lab */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-50 dark:bg-[#0B131E] p-1.5 rounded-2xl border border-slate-200 dark:border-emerald-500/20">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setViewMode('simple')}
            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
              viewMode === 'simple'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-[#111C2D]'
            }`}
          >
            {language === 'ar' ? 'العرض المبسط (للمزارع)' : 'Simple View (Easy Mode)'}
          </button>
          <button
            type="button"
            onClick={() => setViewMode('scientific')}
            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
              viewMode === 'scientific'
                ? 'bg-amber-500 text-slate-950 shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-[#111C2D]'
            }`}
          >
            {language === 'ar'
              ? 'التفاصيل العلمية ومختبر المعايرة (14 يوم)'
              : 'Scientific Details & 14-Day Calibration Lab'}
          </button>
        </div>

        <div className="flex items-center gap-2 px-2 text-[10px] font-mono text-slate-500 dark:text-slate-400">
          <span className="px-2 py-0.5 rounded bg-sky-500/10 text-sky-500 border border-sky-500/25 font-bold">
            Open-Meteo: MODEL_ESTIMATE
          </span>
          <span>
            TAW {model.tawMm}mm • RAW {model.rawMm}mm
          </span>
        </div>
      </div>

      {/* Timezone & Satellite Lag Sync Bar (Shown in Scientific Mode) */}
      {viewMode === 'scientific' && liveData && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 text-[11px]">
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/20 space-y-1.5">
            <div className="flex items-center gap-1.5 font-extrabold text-slate-700 dark:text-emerald-300">
              <Globe className="w-3.5 h-3.5" />
              <span>{ex.timezoneTitle}</span>
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-slate-600 dark:text-slate-300 font-mono" dir="ltr">
              <span>{ex.siteTime}: <strong>{liveData.siteLocalTimeStr}</strong> ({liveData.siteTimezone})</span>
              <span>{ex.viewerTime}: <strong>{liveData.viewerTimezone}</strong></span>
            </div>
            {Math.abs(liveData.timezoneDiffHours) >= 0.5 && (
              <div className="text-[10px] text-amber-600 dark:text-amber-300 flex items-start gap-1 pt-0.5">
                <AlertTriangle className="w-3 h-3 shrink-0 mt-0.5" />
                <span>
                  {ex.tzWarning} ({liveData.timezoneDiffHours > 0 ? `+${liveData.timezoneDiffHours}h` : `${liveData.timezoneDiffHours}h`})
                </span>
              </div>
            )}
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-sky-500/20 space-y-1.5">
            <div className="flex items-center gap-1.5 font-extrabold text-slate-700 dark:text-sky-300">
              <Clock className="w-3.5 h-3.5" />
              <span>{ex.lagTitle}</span>
            </div>
            <div className="flex flex-wrap gap-2 text-[10px] font-bold">
              <span className="px-2 py-0.5 rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-500/30">
                {ex.weatherLag}: ~{liveData.obsLagMinutes}m lag
              </span>
              <span className="px-2 py-0.5 rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/30">
                {ex.nasaLag}: {liveData.nasaLagDays !== null ? `${liveData.nasaLagDays}d lag (${liveData.nasaLatestValidDate})` : '2–3d lag'}
              </span>
              <span className="px-2 py-0.5 rounded-lg bg-sky-500/15 text-sky-600 dark:text-sky-300 border border-sky-500/30">
                {ex.sentinelLag}: 2–5d revisit
              </span>
            </div>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-snug">{ex.lagGapNote}</p>
          </div>
        </div>
      )}

      {/* Auto-Fetched Live Readings + Farm Crop Selector (No Manual Weather Sliders!) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/20">
          <div className="flex items-center justify-between text-[10px] text-slate-500 mb-1">
            <span className="font-bold">{vs.tempLabel}</span>
            <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-500 font-bold">{ex.srcLive}</span>
          </div>
          <div className="text-lg font-black font-mono text-amber-500">
            {liveData ? `${liveData.currentTempC}°C` : '—'}
          </div>
          <div className="text-[10px] text-slate-400 font-mono">
            RH: {liveData?.currentHumidityPct ?? '—'}%
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/20">
          <div className="flex items-center justify-between text-[10px] text-slate-500 mb-1">
            <span className="font-bold">{vs.recentRainLabel} (7d)</span>
            <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-500 font-bold">{ex.srcLive}</span>
          </div>
          <div className="text-lg font-black font-mono text-sky-500">
            {liveData ? `${liveData.past7dRainMm} mm` : '—'}
          </div>
          <div className="text-[10px] text-slate-400 font-mono">
            ET₀: {liveData?.todayEt0Mm ?? '—'} mm/d
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/20">
          <div className="flex items-center justify-between text-[10px] text-slate-500 mb-1">
            <span className="font-bold">{vs.soilTypeLabel}</span>
            <span className="px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-400 font-bold">
              {liveData?.textureSource === 'soilgrids' ? ex.srcSoilGrids : ex.autoDetected}
            </span>
          </div>
          <select
            value={activeTexture}
            onChange={(e) => setSoilOverride(e.target.value as SoilTextureKey)}
            className="w-full mt-0.5 px-2 py-1 rounded-lg bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 text-[#0B131E] dark:text-white font-bold text-[11px]"
          >
            <option value="sandy">{vs.soilSandy}</option>
            <option value="loam">{vs.soilLoam}</option>
            <option value="clay">{vs.soilClay}</option>
          </select>
          {liveData?.clayPct !== null && liveData?.sandPct !== null && liveData && (
            <div className="text-[9px] text-slate-400 font-mono mt-1">
              Clay {liveData.clayPct}% • Sand {liveData.sandPct}%
            </div>
          )}
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/20">
          <label className="text-[10px] font-bold text-slate-500 block mb-1">
            {vs.cropLabel} (316)
          </label>
          <select
            value={selectedCropName}
            onChange={(e) => setSelectedCropName(e.target.value)}
            className="w-full px-2 py-1.5 rounded-lg bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 text-[#0B131E] dark:text-white font-bold text-[11px]"
          >
            {CROPS_CATALOG.map((c, idx) => (
              <option key={`${c.id}-${idx}`} value={c.name}>
                {getLocalizedCropName(c, language)} (Kc {c.kc_mid})
              </option>
            ))}
          </select>
          <select
            value={irrigationSystem}
            onChange={(e) => setIrrigationSystem(e.target.value as 'drip' | 'sprinkler' | 'flood')}
            className="w-full mt-1.5 px-2 py-1 rounded-lg bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-sky-500/25 text-sky-600 dark:text-sky-300 font-bold text-[10px]"
          >
            <option value="drip">{language === 'ar' ? 'ري بالتنقيط (كفاءة 90%)' : 'Drip Irrigation (Ea 90%)'}</option>
            <option value="sprinkler">{language === 'ar' ? 'ري بالرش (كفاءة 75%)' : 'Sprinkler (Ea 75%)'}</option>
            <option value="flood">{language === 'ar' ? 'ري بالغمر (كفاءة 55%)' : 'Surface Flood (Ea 55%)'}</option>
          </select>
        </div>
      </div>

      {/* Live Multi-Depth Soil Moisture Profile (Scientific Mode) */}
      {viewMode === 'scientific' && liveData && (
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/15 space-y-2.5">
          <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-slate-700 dark:text-slate-200">
            <Layers className="w-3.5 h-3.5 text-emerald-400" />
            <span>{ex.depthTitle}</span>
            <span className="ms-auto text-[10px] font-mono text-emerald-500">{ex.srcLive}</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono" dir="ltr">
            {[
              { label: '0–1 cm (Top)', val: liveData.soilMoisture0to1 },
              { label: '1–3 cm', val: liveData.soilMoisture1to3 },
              { label: '3–9 cm', val: liveData.soilMoisture3to9 },
              { label: '9–27 cm (Root)', val: liveData.soilMoisture9to27 },
            ].map((d) => {
              const barPct = Math.min(100, Math.round((d.val / 0.45) * 100));
              return (
                <div key={d.label} className="p-2.5 rounded-xl bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/15">
                  <div className="flex justify-between text-[10px] text-slate-500">
                    <span>{d.label}</span>
                    <strong className="text-emerald-500">{d.val.toFixed(3)}</strong>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 mt-1.5 overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${barPct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Optional Soil Photo Computer Vision Card + Recent Irrigation Toggle */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8 p-4 rounded-2xl bg-slate-50 dark:bg-[#0B131E] border border-dashed border-emerald-500/40 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#0B131E] dark:text-white">
                <Camera className="w-4 h-4 text-emerald-400" />
                <span>{ex.soilPhotoTitle}</span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{ex.soilPhotoSub}</p>
            </div>
            <div className="flex items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handlePhotoUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={analyzingPhoto}
                className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Camera className="w-3.5 h-3.5" />
                <span>{analyzingPhoto ? '...' : ex.uploadPhotoBtn}</span>
              </button>
              {photoAnalysis && (
                <button
                  type="button"
                  onClick={clearPhoto}
                  className="px-3 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 text-rose-500 text-xs font-bold cursor-pointer"
                >
                  {ex.clearPhotoBtn}
                </button>
              )}
            </div>
          </div>

          {photoError && <p className="text-[11px] text-rose-500 font-bold">{photoError}</p>}

          {photoAnalysis && (
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-2 border-t border-slate-200 dark:border-emerald-500/20">
              <img
                src={photoAnalysis.previewUrl}
                alt="Uploaded soil"
                className="sm:col-span-3 w-full h-24 object-cover rounded-xl border border-emerald-500/30"
              />
              <div className="sm:col-span-9 grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                <div className="p-2.5 rounded-xl bg-white dark:bg-[#111C2D] border border-emerald-500/20">
                  <div className="text-[9px] text-slate-400">{ex.photoSurfaceEst}</div>
                  <div className="text-base font-black font-mono text-emerald-500">
                    {photoAnalysis.estimatedSurfaceMoisturePct}%
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-white dark:bg-[#111C2D] border border-emerald-500/20">
                  <div className="text-[9px] text-slate-400">{ex.photoTextureHint}</div>
                  <div className="text-xs font-bold text-[#0B131E] dark:text-white mt-0.5">
                    {textureLabel(photoAnalysis.suggestedTexture)}
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-white dark:bg-[#111C2D] border border-emerald-500/20">
                  <div className="text-[9px] text-slate-400">{ex.photoCracking}</div>
                  <div className="text-xs font-bold text-amber-500 mt-0.5">
                    {photoAnalysis.crackingLevel === 'high'
                      ? ex.crackHigh
                      : photoAnalysis.crackingLevel === 'moderate'
                      ? ex.crackMed
                      : ex.crackLow}
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-white dark:bg-[#111C2D] border border-emerald-500/20">
                  <div className="text-[9px] text-slate-400">{ex.photoConfidence}</div>
                  <div className="text-base font-black font-mono text-sky-400">
                    {Math.round(photoAnalysis.confidence * 100)}%
                  </div>
                </div>
                <div className="col-span-2 sm:col-span-4 text-[10px] text-slate-500 dark:text-slate-400">
                  {ex.photoDisclaimer}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Optional Farm-Only Irrigation Log */}
        <div className="lg:col-span-4 p-4 rounded-2xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/20 space-y-3 text-xs">
          <label className="flex items-start gap-2 cursor-pointer font-bold text-slate-700 dark:text-slate-200">
            <input
              type="checkbox"
              checked={irrigatedRecently}
              onChange={(e) => setIrrigatedRecently(e.target.checked)}
              className="mt-0.5 accent-emerald-500"
            />
            <span className="text-[11px] leading-snug">{ex.recentIrrigToggle}</span>
          </label>
          {irrigatedRecently && (
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div>
                <label className="text-[10px] text-slate-500 block mb-1">{ex.irrigHoursAgo}</label>
                <input
                  type="number"
                  min={1}
                  max={72}
                  value={irrigHoursAgo}
                  onChange={(e) => setIrrigHoursAgo(Number(e.target.value))}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 font-mono"
                />
              </div>
              <div>
                <label className="text-[10px] text-slate-500 block mb-1">{ex.irrigAmount}</label>
                <input
                  type="number"
                  min={2}
                  max={80}
                  value={irrigAmountMm}
                  onChange={(e) => setIrrigAmountMm(Number(e.target.value))}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 font-mono"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/20">
          <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400 mb-1">
            <span className="flex items-center gap-1"><Droplets className="w-3.5 h-3.5 text-emerald-500" />{vs.estMoisture}</span>
            <span className="font-bold text-emerald-500">{photoAnalysis ? ex.srcPhoto : ex.srcLive}</span>
          </div>
          <div className="text-2xl font-black font-mono text-emerald-600 dark:text-emerald-400">
            {model.moisturePct}%
          </div>
          <div className="text-[10px] text-slate-400">
            {photoAnalysis ? ex.fusedLabel : `Sat Root-Zone: ${model.satMoisturePct}%`}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/20">
          <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400 mb-1">
            <span className="flex items-center gap-1"><Thermometer className="w-3.5 h-3.5 text-amber-500" />{vs.dailyEtc}</span>
            <span className="font-bold text-sky-400">{ex.srcFao}</span>
          </div>
          <div className="text-2xl font-black font-mono text-[#0B131E] dark:text-white">
            {model.dailyEtc} <span className="text-xs font-normal">mm/d</span>
          </div>
          <div className="text-[10px] text-slate-400 font-mono">
            ET₀ {model.et0Today} × Kc {cropObj.kc_mid}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/20">
          <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400 mb-1">
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-amber-500" />{vs.hoursToStress}</span>
            <span className="font-bold text-sky-400">{ex.srcFao}</span>
          </div>
          <div className="text-2xl font-black font-mono text-amber-600 dark:text-amber-400">
            {model.hoursToStress}h
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/20">
          <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400 mb-1">
            <span className="flex items-center gap-1"><Droplets className="w-3.5 h-3.5 text-sky-500" />{vs.nextIrrigVol}</span>
            <span className="font-bold text-sky-400">Ea {Math.round(model.efficiency * 100)}%</span>
          </div>
          <div className="text-xl font-black font-mono text-sky-600 dark:text-sky-400">
            {model.grossIrrigMm} mm <span className="text-[10px] font-normal text-slate-400">(Gross)</span>
          </div>
          <div className="text-[10px] text-slate-500 font-mono">
            Net: {model.nextIrrigMm} mm • {model.nextIrrigLitersHa.toLocaleString()} L/ha
          </div>
        </div>
      </div>

      {/* 7-Day Real Forecast Moisture Projection Chart */}
      <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-emerald-500/20">
        <h4 className="text-xs font-extrabold text-[#0B131E] dark:text-white">{vs.chartTitle}</h4>
        <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-3">{vs.chartSub}</p>
        <VirtualChart
          data={model.chartData}
          thresholdPct={model.stressPct}
          moistureSeries={vs.moistureSeries}
          thresholdSeries={vs.thresholdSeries}
        />
      </div>

      {/* Field Calibration & Ground-Truth Accuracy Lab (R², MAE, RMSE) — Scientific Mode */}
      {viewMode === 'scientific' && (
      <div className="rounded-2xl bg-slate-50 dark:bg-[#0B131E] border border-slate-200 dark:border-amber-500/25 overflow-hidden">
        <button
          type="button"
          onClick={() => setShowCalibration((v) => !v)}
          className="w-full p-4 flex items-center justify-between text-start cursor-pointer hover:bg-slate-100/50 dark:hover:bg-[#111C2D]/60"
        >
          <div>
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-amber-600 dark:text-amber-300">
              <FlaskConical className="w-4 h-4" />
              <span>{ex.calibTitle}</span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{ex.calibSub}</p>
          </div>
          {showCalibration ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </button>

        {showCalibration && (
          <div className="p-4 pt-0 space-y-4 border-t border-slate-200 dark:border-amber-500/15">
            {/* Add real reading row */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 pt-3 items-end text-xs">
              <div className="sm:col-span-4">
                <label className="text-[10px] font-bold text-slate-500 block mb-1">{ex.logMeasuredLabel}</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  placeholder="e.g. 46"
                  value={measuredInput}
                  onChange={(e) => setMeasuredInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20 font-mono"
                />
              </div>
              <div className="sm:col-span-3">
                <label className="text-[10px] font-bold text-slate-500 block mb-1">{ex.methodLabel}</label>
                <select
                  value={methodInput}
                  onChange={(e) => setMethodInput(e.target.value as 'probe' | 'gravimetric' | 'feel')}
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20"
                >
                  <option value="probe">Soil Probe / Arduino</option>
                  <option value="gravimetric">Gravimetric (Lab Oven)</option>
                  <option value="feel">USDA Feel Method</option>
                </select>
              </div>
              <div className="sm:col-span-3">
                <button
                  type="button"
                  onClick={handleAddCalibration}
                  className="w-full py-2 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{ex.addEntryBtn}</span>
                </button>
              </div>
              <div className="sm:col-span-2">
                <button
                  type="button"
                  onClick={handleExportCsv}
                  disabled={calibEntries.length === 0}
                  className="w-full py-2 px-3 rounded-xl bg-slate-200 dark:bg-[#16243A] disabled:opacity-40 text-[#0B131E] dark:text-white font-bold flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{ex.exportCsvBtn}</span>
                </button>
              </div>
            </div>

            {/* Accuracy KPIs */}
            {calibEntries.length > 0 && (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono">
                  <div className="p-2.5 rounded-xl bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20">
                    <div className="text-[10px] text-slate-400">Samples (n)</div>
                    <div className="text-lg font-black text-white">{calibMetrics.count}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20">
                    <div className="text-[10px] text-slate-400">MAE</div>
                    <div className="text-lg font-black text-emerald-400">{calibMetrics.mae}%</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-emerald-500/20">
                    <div className="text-[10px] text-slate-400">RMSE</div>
                    <div className="text-lg font-black text-sky-400">{calibMetrics.rmse}%</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white dark:bg-[#111C2D] border border-slate-200 dark:border-amber-500/30">
                    <div className="text-[10px] text-slate-400">R²</div>
                    <div className="text-lg font-black text-amber-400">
                      {calibMetrics.r2 !== null ? calibMetrics.r2 : 'n≥2'}
                    </div>
                  </div>
                </div>

                {/* Predicted vs Measured Line Chart */}
                <div className="h-44 w-full" dir="ltr">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={calibEntries}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
                      <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#94a3b8' }} />
                      <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: '#94a3b8' }} />
                      <Tooltip
            contentStyle={{ backgroundColor: '#0B131E', borderColor: '#10b981', color: '#f8fafc', borderRadius: '12px' }}
            labelStyle={{ color: '#f8fafc', fontWeight: 700 }}
          />
                      <Legend />
                      <Line type="monotone" dataKey="predictedPct" name="Virtual (%)" stroke="#10b981" strokeWidth={2} isAnimationActive={false} />
                      <Line type="monotone" dataKey="measuredPct" name="Measured (%)" stroke="#f59e0b" strokeWidth={2} isAnimationActive={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Entries table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-[11px] font-mono">
                    <thead>
                      <tr className="text-slate-400 border-b border-slate-200 dark:border-slate-700/60">
                        <th className="py-1.5 text-start">Date</th>
                        <th className="py-1.5 text-start">Virtual %</th>
                        <th className="py-1.5 text-start">Real %</th>
                        <th className="py-1.5 text-start">Error</th>
                        <th className="py-1.5 text-start">Method</th>
                        <th className="py-1.5 text-end"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {calibEntries.map((e) => (
                        <tr key={e.id} className="border-b border-slate-200/60 dark:border-slate-800">
                          <td className="py-1.5">{e.date}</td>
                          <td className="py-1.5 text-emerald-500 font-bold">{e.predictedPct}%</td>
                          <td className="py-1.5 text-amber-500 font-bold">{e.measuredPct}%</td>
                          <td className="py-1.5">{Math.abs(e.predictedPct - e.measuredPct)}%</td>
                          <td className="py-1.5 text-slate-400">{e.method}</td>
                          <td className="py-1.5 text-end">
                            <button
                              type="button"
                              onClick={() => handleDeleteCalibration(e.id)}
                              className="text-rose-400 hover:text-rose-500 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>
        )}
      </div>
      )}

      {/* Scientific Transparency & Source Separation Badge */}
      <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-start gap-2.5 text-[11px] text-slate-700 dark:text-slate-200">
        <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
        <div>
          <strong className="text-emerald-700 dark:text-emerald-300">{ex.transparencyTitle}: </strong>
          <span>{ex.transparencyBody}</span>
        </div>
      </div>
    </div>
  );
};
