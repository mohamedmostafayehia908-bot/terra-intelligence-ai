export type SoilTextureKey = 'sandy' | 'loam' | 'clay';

export interface LiveSoilWeatherData {
  fetchedAtIso: string;
  latitude: number;
  longitude: number;
  siteTimezone: string;
  utcOffsetSeconds: number;
  siteLocalTimeStr: string;
  viewerTimezone: string;
  timezoneDiffHours: number;

  // Live current weather & soil moisture (Open-Meteo assimilated satellite + ERA5/model)
  currentTempC: number;
  currentHumidityPct: number;
  currentPrecipMm: number;
  currentObsTime: string;
  obsLagMinutes: number;

  // Multi-depth volumetric soil moisture (m3/m3)
  soilMoisture0to1: number;
  soilMoisture1to3: number;
  soilMoisture3to9: number;
  soilMoisture9to27: number;
  rootZoneVolumetric: number; // weighted average (m3/m3)

  // Real past-7d & forecast FAO-56 ET0 + rain
  past7dRainMm: number;
  todayEt0Mm: number;
  forecast7d: Array<{
    date: string;
    et0Mm: number;
    rainMm: number;
    tempMaxC: number;
    tempMinC: number;
  }>;

  // Auto-detected soil texture (SoilGrids or fallback)
  detectedTexture: SoilTextureKey;
  textureSource: 'soilgrids' | 'fallback';
  clayPct: number | null;
  sandPct: number | null;
  siltPct: number | null;

  // Satellite lag report (NASA POWER)
  nasaLatestValidDate: string | null;
  nasaLagDays: number | null;
  nasaTempC: number | null;
  nasaSolarMj: number | null;
  dataStatus: 'live' | 'partial' | 'offline_fallback';
}

export interface SoilPhotoAnalysis {
  previewUrl: string;
  fileName: string;
  capturedAtIso: string;
  estimatedSurfaceMoisturePct: number;
  suggestedTexture: SoilTextureKey;
  crackingLevel: 'low' | 'moderate' | 'high';
  meanBrightness: number; // 0..100
  meanSaturation: number; // 0..100
  redYellowRatio: number;
  confidence: number; // 0..1
}

export interface CalibrationEntry {
  id: string;
  date: string;
  predictedPct: number;
  measuredPct: number;
  method: 'probe' | 'gravimetric' | 'feel';
}

export interface CalibrationMetrics {
  count: number;
  mae: number | null;
  rmse: number | null;
  r2: number | null;
}

export const SOIL_HYDRAULICS: Record<
  SoilTextureKey,
  { awcMm: number; fieldCapacity: number; wiltingPoint: number; stressPct: number }
> = {
  // Field capacity & wilting point in volumetric m3/m3
  sandy: { awcMm: 65, fieldCapacity: 0.16, wiltingPoint: 0.06, stressPct: 35 },
  loam: { awcMm: 105, fieldCapacity: 0.28, wiltingPoint: 0.12, stressPct: 40 },
  clay: { awcMm: 140, fieldCapacity: 0.39, wiltingPoint: 0.20, stressPct: 45 },
};

export function volumetricToAvailablePct(volumetric: number, texture: SoilTextureKey): number {
  const { fieldCapacity, wiltingPoint } = SOIL_HYDRAULICS[texture];
  const raw = ((volumetric - wiltingPoint) / Math.max(0.05, fieldCapacity - wiltingPoint)) * 100;
  return Math.max(8, Math.min(98, Math.round(raw)));
}

function formatTimeInZone(date: Date, timeZone: string): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone,
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(date);
  } catch {
    return date.toISOString().slice(0, 16).replace('T', ' ') + ' UTC';
  }
}

function getTimezoneDiffHours(siteUtcOffsetSeconds: number): number {
  // JS getTimezoneOffset() returns minutes behind UTC (e.g. UTC+2 => -120)
  const viewerOffsetSeconds = -new Date().getTimezoneOffset() * 60;
  return Number(((siteUtcOffsetSeconds - viewerOffsetSeconds) / 3600).toFixed(1));
}

async function fetchWithTimeout(url: string, timeoutMs = 6000): Promise<Response> {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { signal: controller.signal });
  } finally {
    clearTimeout(id);
  }
}

function classifyTexture(clayPct: number, sandPct: number): SoilTextureKey {
  if (clayPct >= 35) return 'clay';
  if (sandPct >= 62 && clayPct < 20) return 'sandy';
  return 'loam';
}

function formatYyyymmdd(d: Date): string {
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}${m}${day}`;
}

export async function fetchLiveSoilAndWeather(
  lat: number,
  lon: number,
  fallbackTempC = 26
): Promise<LiveSoilWeatherData> {
  const now = new Date();
  const viewerTimezone =
    typeof Intl !== 'undefined'
      ? Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'
      : 'UTC';

  // Run Open-Meteo, ISRIC SoilGrids, and NASA POWER in parallel
  const openMeteoUrl =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(4)}&longitude=${lon.toFixed(4)}` +
    `&current=temperature_2m,relative_humidity_2m,precipitation,soil_moisture_0_to_1cm,soil_moisture_1_to_3cm,soil_moisture_3_to_9cm,soil_moisture_9_to_27cm` +
    `&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,et0_fao_evapotranspiration` +
    `&past_days=7&forecast_days=7&timezone=auto`;

  const soilGridsUrl =
    `https://rest.isric.org/soilgrids/v2.0/properties/query?lon=${lon.toFixed(4)}&lat=${lat.toFixed(4)}` +
    `&property=clay&property=sand&property=silt&depth=0-5cm&value=mean`;

  const endDate = formatYyyymmdd(now);
  const startD = new Date(now.getTime() - 10 * 86400 * 1000);
  const startDate = formatYyyymmdd(startD);
  const nasaUrl =
    `https://power.larc.nasa.gov/api/temporal/daily/point?parameters=T2M,ALLSKY_SFC_SW_DWN` +
    `&community=AG&longitude=${lon.toFixed(4)}&latitude=${lat.toFixed(4)}` +
    `&start=${startDate}&end=${endDate}&format=JSON`;

  const [meteoRes, soilRes, nasaRes] = await Promise.allSettled([
    fetchWithTimeout(openMeteoUrl, 7000).then((r) => (r.ok ? r.json() : Promise.reject(r.status))),
    fetchWithTimeout(soilGridsUrl, 5000).then((r) => (r.ok ? r.json() : Promise.reject(r.status))),
    fetchWithTimeout(nasaUrl, 5500).then((r) => (r.ok ? r.json() : Promise.reject(r.status))),
  ]);

  // 1. Parse SoilGrids texture
  let detectedTexture: SoilTextureKey = lat >= 21 && lat <= 28 && lon >= 25 && lon <= 35 ? 'sandy' : 'loam';
  let textureSource: 'soilgrids' | 'fallback' = 'fallback';
  let clayPct: number | null = null;
  let sandPct: number | null = null;
  let siltPct: number | null = null;

  if (soilRes.status === 'fulfilled' && soilRes.value?.properties?.layers) {
    try {
      const layers: any[] = soilRes.value.properties.layers;
      const getVal = (name: string) => {
        const layer = layers.find((l) => l.name === name);
        const v = layer?.depths?.[0]?.values?.mean;
        return typeof v === 'number' && v > 0 ? Number((v / 10).toFixed(1)) : null; // g/kg -> %
      };
      const c = getVal('clay');
      const s = getVal('sand');
      const si = getVal('silt');
      if (c !== null && s !== null) {
        clayPct = c;
        sandPct = s;
        siltPct = si;
        detectedTexture = classifyTexture(c, s);
        textureSource = 'soilgrids';
      }
    } catch {
      // keep fallback
    }
  }

  // 2. Parse NASA POWER lag check
  let nasaLatestValidDate: string | null = null;
  let nasaLagDays: number | null = null;
  let nasaTempC: number | null = null;
  let nasaSolarMj: number | null = null;

  if (nasaRes.status === 'fulfilled' && nasaRes.value?.properties?.parameter?.T2M) {
    try {
      const t2m = nasaRes.value.properties.parameter.T2M as Record<string, number>;
      const sw = (nasaRes.value.properties.parameter.ALLSKY_SFC_SW_DWN || {}) as Record<string, number>;
      const validDates = Object.keys(t2m)
        .filter((d) => typeof t2m[d] === 'number' && t2m[d] > -900)
        .sort();
      if (validDates.length > 0) {
        const latest = validDates[validDates.length - 1];
        nasaLatestValidDate = `${latest.slice(0, 4)}-${latest.slice(4, 6)}-${latest.slice(6, 8)}`;
        const latestDateObj = new Date(`${nasaLatestValidDate}T12:00:00Z`);
        nasaLagDays = Math.max(0, Math.round((now.getTime() - latestDateObj.getTime()) / 86400000));
        nasaTempC = Number(t2m[latest].toFixed(1));
        if (typeof sw[latest] === 'number' && sw[latest] > -900) {
          nasaSolarMj = Number(sw[latest].toFixed(1));
        }
      }
    } catch {
      // ignore
    }
  }

  // 3. Parse Open-Meteo Live Weather + FAO-56 ET0 + Multi-Depth Soil Moisture
  if (meteoRes.status === 'fulfilled' && meteoRes.value?.current) {
    const m = meteoRes.value;
    const siteTimezone = m.timezone || 'UTC';
    const utcOffsetSeconds = Number(m.utc_offset_seconds ?? 0);
    const cur = m.current;
    const daily = m.daily || {};
    const times: string[] = daily.time || [];
    const et0Arr: number[] = daily.et0_fao_evapotranspiration || [];
    const rainArr: number[] = daily.precipitation_sum || [];
    const maxTArr: number[] = daily.temperature_2m_max || [];
    const minTArr: number[] = daily.temperature_2m_min || [];

    // Find today's index (past_days=7 => index 7 is today)
    const todayIdx = Math.min(Math.max(0, times.length - 7), 7);
    const past7Rain = rainArr
      .slice(Math.max(0, todayIdx - 7), todayIdx)
      .reduce((acc, v) => acc + (Number(v) || 0), 0);

    const forecast7d = times.slice(todayIdx, todayIdx + 7).map((dateStr, offset) => ({
      date: dateStr,
      et0Mm: Number((et0Arr[todayIdx + offset] ?? 4.2).toFixed(2)),
      rainMm: Number((rainArr[todayIdx + offset] ?? 0).toFixed(1)),
      tempMaxC: Math.round(maxTArr[todayIdx + offset] ?? cur.temperature_2m ?? fallbackTempC),
      tempMinC: Math.round(minTArr[todayIdx + offset] ?? (cur.temperature_2m ?? fallbackTempC) - 8),
    }));

    const sm01 = Number(cur.soil_moisture_0_to_1cm ?? 0.14);
    const sm13 = Number(cur.soil_moisture_1_to_3cm ?? sm01);
    const sm39 = Number(cur.soil_moisture_3_to_9cm ?? sm13);
    const sm927 = Number(cur.soil_moisture_9_to_27cm ?? sm39);
    // Weight deeper root zone more heavily than bare top crust
    const rootZoneVolumetric = Number(
      (sm01 * 0.1 + sm13 * 0.15 + sm39 * 0.3 + sm927 * 0.45).toFixed(3)
    );

    const obsStr: string = cur.time || now.toISOString();
    // Estimate lag in minutes relative to local wall clock
    const approxObsUtc =
      obsStr.endsWith('Z')
        ? new Date(obsStr).getTime()
        : new Date(`${obsStr}:00Z`).getTime() - utcOffsetSeconds * 1000;
    const obsLagMinutes = Number.isFinite(approxObsUtc)
      ? Math.max(5, Math.min(360, Math.round((now.getTime() - approxObsUtc) / 60000)))
      : 45;

    return {
      fetchedAtIso: now.toISOString(),
      latitude: lat,
      longitude: lon,
      siteTimezone,
      utcOffsetSeconds,
      siteLocalTimeStr: formatTimeInZone(now, siteTimezone),
      viewerTimezone,
      timezoneDiffHours: getTimezoneDiffHours(utcOffsetSeconds),
      currentTempC: Number((cur.temperature_2m ?? fallbackTempC).toFixed(1)),
      currentHumidityPct: Math.round(cur.relative_humidity_2m ?? 42),
      currentPrecipMm: Number((cur.precipitation ?? 0).toFixed(1)),
      currentObsTime: obsStr,
      obsLagMinutes,
      soilMoisture0to1: Number(sm01.toFixed(3)),
      soilMoisture1to3: Number(sm13.toFixed(3)),
      soilMoisture3to9: Number(sm39.toFixed(3)),
      soilMoisture9to27: Number(sm927.toFixed(3)),
      rootZoneVolumetric,
      past7dRainMm: Number(past7Rain.toFixed(1)),
      todayEt0Mm: Number((et0Arr[todayIdx] ?? 4.8).toFixed(2)),
      forecast7d,
      detectedTexture,
      textureSource,
      clayPct,
      sandPct,
      siltPct,
      nasaLatestValidDate,
      nasaLagDays,
      nasaTempC,
      nasaSolarMj,
      dataStatus: nasaLagDays !== null || textureSource === 'soilgrids' ? 'live' : 'partial',
    };
  }

  // Offline / blocked fallback (clearly labeled as offline_fallback!)
  const estUtcOffset = Math.round(lon / 15) * 3600;
  const fallbackEt0 = Math.max(2.2, Number((0.2 * fallbackTempC - 0.3).toFixed(2)));
  return {
    fetchedAtIso: now.toISOString(),
    latitude: lat,
    longitude: lon,
    siteTimezone: 'UTC (Offline Est.)',
    utcOffsetSeconds: estUtcOffset,
    siteLocalTimeStr: formatTimeInZone(now, 'UTC'),
    viewerTimezone,
    timezoneDiffHours: getTimezoneDiffHours(estUtcOffset),
    currentTempC: fallbackTempC,
    currentHumidityPct: 38,
    currentPrecipMm: 0,
    currentObsTime: now.toISOString().slice(0, 16),
    obsLagMinutes: 180,
    soilMoisture0to1: 0.14,
    soilMoisture1to3: 0.16,
    soilMoisture3to9: 0.18,
    soilMoisture9to27: 0.21,
    rootZoneVolumetric: 0.19,
    past7dRainMm: 0,
    todayEt0Mm: fallbackEt0,
    forecast7d: Array.from({ length: 7 }, (_, i) => {
      const d = new Date(now.getTime() + i * 86400000);
      return {
        date: d.toISOString().slice(0, 10),
        et0Mm: fallbackEt0,
        rainMm: 0,
        tempMaxC: Math.round(fallbackTempC + 4),
        tempMinC: Math.round(fallbackTempC - 6),
      };
    }),
    detectedTexture,
    textureSource,
    clayPct,
    sandPct,
    siltPct,
    nasaLatestValidDate,
    nasaLagDays,
    nasaTempC,
    nasaSolarMj,
    dataStatus: 'offline_fallback',
  };
}

/**
 * Real client-side HTML5 Canvas computer vision analysis for a soil surface photo.
 * Measures optical darkening (wet soil has lower luminance & shifted saturation),
 * hue/color ratio (clay reddish vs. sandy pale vs. dark loam), and local gradient contrast
 * (surface cracking/crusting indicator).
 */
export async function analyzeSoilPhoto(file: File): Promise<SoilPhotoAnalysis> {
  const previewUrl = URL.createObjectURL(file);
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('Failed to load soil image'));
    el.src = previewUrl;
  });

  const canvas = document.createElement('canvas');
  const size = 160;
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas context unavailable');
  }

  // Crop center 70% to minimize sky/hand/background contamination
  const sw = img.width * 0.7;
  const sh = img.height * 0.7;
  const sx = (img.width - sw) / 2;
  const sy = (img.height - sh) / 2;
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, size, size);

  const { data } = ctx.getImageData(0, 0, size, size);
  let sumR = 0;
  let sumG = 0;
  let sumB = 0;
  let sumV = 0;
  let sumS = 0;
  let count = 0;
  const lumGrid = new Float32Array(size * size);

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i] / 255;
    const g = data[i + 1] / 255;
    const b = data[i + 2] / 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const s = max === 0 ? 0 : (max - min) / max;
    const v = max;
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    lumGrid[i / 4] = lum;

    // Filter out obvious pure-white glare or green leaf pixels
    const isStrongGreenLeaf = g > r * 1.15 && g > b * 1.15 && g > 0.25;
    if (!isStrongGreenLeaf && lum < 0.94) {
      sumR += r;
      sumG += g;
      sumB += b;
      sumV += v;
      sumS += s;
      count++;
    }
  }

  if (count < 200) {
    // Fallback to whole sample if user shot grassy soil
    count = size * size;
    sumR = 0;
    sumG = 0;
    sumB = 0;
    sumV = 0;
    sumS = 0;
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i] / 255;
      const g = data[i + 1] / 255;
      const b = data[i + 2] / 255;
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      sumR += r;
      sumG += g;
      sumB += b;
      sumV += max;
      sumS += max === 0 ? 0 : (max - min) / max;
    }
  }

  const avgR = sumR / count;
  const avgG = sumG / count;
  const avgB = sumB / count;
  const avgV = sumV / count;
  const avgS = sumS / count;

  // Compute local edge/crack density using horizontal+vertical luminance gradient
  let edgeSum = 0;
  let edgeCount = 0;
  for (let y = 1; y < size - 1; y++) {
    for (let x = 1; x < size - 1; x++) {
      const idx = y * size + x;
      const gx = Math.abs(lumGrid[idx + 1] - lumGrid[idx - 1]);
      const gy = Math.abs(lumGrid[idx + size] - lumGrid[idx - size]);
      edgeSum += gx + gy;
      edgeCount++;
    }
  }
  const meanEdge = edgeSum / Math.max(1, edgeCount);
  const crackingLevel: 'low' | 'moderate' | 'high' =
    meanEdge > 0.17 ? 'high' : meanEdge > 0.11 ? 'moderate' : 'low';

  // Optical moisture darkening heuristic (wet soil is darker & slightly higher saturation)
  const darknessFactor = Math.max(0, Math.min(1, 1 - (avgV - 0.12) / 0.72));
  const satBoost = Math.max(0, Math.min(0.15, (avgS - 0.18) * 0.35));
  const crackPenalty = crackingLevel === 'high' ? -0.14 : crackingLevel === 'moderate' ? -0.05 : 0;
  const estimatedSurfaceMoisturePct = Math.round(
    Math.max(8, Math.min(92, (darknessFactor * 0.85 + satBoost + crackPenalty) * 100))
  );

  // Soil color / texture hint
  const redYellowRatio = Number((avgR / Math.max(0.05, avgB)).toFixed(2));
  let suggestedTexture: SoilTextureKey = 'loam';
  if (avgV > 0.56 && redYellowRatio > 1.25) {
    suggestedTexture = 'sandy';
  } else if (redYellowRatio > 1.55 || (crackingLevel === 'high' && avgV < 0.55)) {
    suggestedTexture = 'clay';
  } else {
    suggestedTexture = 'loam';
  }

  // Honest optical confidence (never claims lab accuracy)
  const validPixelShare = Math.min(1, count / (size * size));
  const confidence = Number((0.48 + validPixelShare * 0.28).toFixed(2));

  return {
    previewUrl,
    fileName: file.name,
    capturedAtIso: new Date().toISOString(),
    estimatedSurfaceMoisturePct,
    suggestedTexture,
    crackingLevel,
    meanBrightness: Math.round(avgV * 100),
    meanSaturation: Math.round(avgS * 100),
    redYellowRatio,
    confidence,
  };
}

export function computeCalibrationMetrics(entries: CalibrationEntry[]): CalibrationMetrics {
  const n = entries.length;
  if (n === 0) {
    return { count: 0, mae: null, rmse: null, r2: null };
  }
  const absErrors = entries.map((e) => Math.abs(e.predictedPct - e.measuredPct));
  const sqErrors = entries.map((e) => (e.predictedPct - e.measuredPct) ** 2);
  const mae = absErrors.reduce((a, b) => a + b, 0) / n;
  const rmse = Math.sqrt(sqErrors.reduce((a, b) => a + b, 0) / n);

  if (n < 2) {
    return {
      count: n,
      mae: Number(mae.toFixed(1)),
      rmse: Number(rmse.toFixed(1)),
      r2: null,
    };
  }
  const meanY = entries.reduce((a, e) => a + e.measuredPct, 0) / n;
  const ssTot = entries.reduce((a, e) => a + (e.measuredPct - meanY) ** 2, 0);
  const ssRes = sqErrors.reduce((a, b) => a + b, 0);
  const r2 = ssTot === 0 ? 1 : Math.max(-1, 1 - ssRes / ssTot);

  return {
    count: n,
    mae: Number(mae.toFixed(1)),
    rmse: Number(rmse.toFixed(1)),
    r2: Number(r2.toFixed(2)),
  };
}
