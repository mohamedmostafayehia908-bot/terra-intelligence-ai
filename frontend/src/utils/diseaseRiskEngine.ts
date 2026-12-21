export interface DiseaseProfile {
  id: string;
  nameEn: string;
  nameAr: string;
  pathogen: string;
  category: 'Oomycete' | 'Fungal' | 'Bacterial' | 'Pest (Mite)';
  hosts: string[]; // lowercase crop keywords
  optTempMin: number;
  optTempMax: number;
  absTempMin: number;
  absTempMax: number;
  moistureMode: 'high_rh_wet' | 'moderate_rh_dry_leaf' | 'low_rh_hot_dry' | 'warm_soil_stress';
  rhThreshold: number; // %
  minWetHours?: number; // hours of RH>=threshold or dew
  rainBoosts: boolean;
  symptomsEn: string;
  symptomsAr: string;
  actionEn: string;
  actionAr: string;
  citation: string;
}

export interface LiveWeatherWindow {
  latitude: number;
  longitude: number;
  timezone: string;
  fetchedAtIso: string;
  dataType: 'MODEL_ESTIMATE';
  avgTempC: number;
  minTempC: number;
  maxTempC: number;
  avgRhPct: number;
  maxRhPct: number;
  minRhPct: number;
  totalRain72hMm: number;
  hoursRhOver85: number;
  hoursRhOver90: number;
  hoursDewLikely: number; // T - DewPoint <= 2.0 C
  hoursHotDry: number; // T >= 28 C and RH <= 45%
  isOfflineFallback: boolean;
}

export interface DiseaseRiskAssessment {
  profile: DiseaseProfile;
  riskScore: number; // 0..100
  riskLevel: 'low' | 'moderate' | 'elevated' | 'high';
  driversEn: string[];
  driversAr: string[];
}

export const DISEASE_KNOWLEDGE_BASE: DiseaseProfile[] = [
  {
    id: 'late_blight',
    nameEn: 'Late Blight',
    nameAr: 'اللفحة المتأخرة',
    pathogen: 'Phytophthora infestans',
    category: 'Oomycete',
    hosts: ['tomato', 'potato', 'eggplant', 'all'],
    optTempMin: 15,
    optTempMax: 20,
    absTempMin: 10,
    absTempMax: 26,
    moistureMode: 'high_rh_wet',
    rhThreshold: 90,
    minWetHours: 10,
    rainBoosts: true,
    symptomsEn: 'Water-soaked dark green/brown leaf lesions with white mold ring on underside in humid mornings.',
    symptomsAr: 'بقع داكنة مائية على الأوراق مع نمو زغبي أبيض على السطح السفلي في الصباح الرطب.',
    actionEn: 'Scout lower canopy daily; avoid overhead irrigation; consult local extension before preventive fungicide.',
    actionAr: 'افحص الأوراق السفلية يوميًا، تجنب الري بالرش العلوي، واستشر المهندس الزراعي قبل الرش الوقائي.',
    citation: 'UC IPM & FAO (Wallin / Smith Period Thresholds)',
  },
  {
    id: 'early_blight',
    nameEn: 'Early Blight',
    nameAr: 'اللفحة المبكرة',
    pathogen: 'Alternaria solani',
    category: 'Fungal',
    hosts: ['tomato', 'potato', 'pepper', 'all'],
    optTempMin: 24,
    optTempMax: 29,
    absTempMin: 12,
    absTempMax: 35,
    moistureMode: 'high_rh_wet',
    rhThreshold: 85,
    minWetHours: 6,
    rainBoosts: true,
    symptomsEn: 'Dark brown concentric-ring ("bullseye") spots starting on older lower leaves with yellow halo.',
    symptomsAr: 'بقع بنية داكنة ذات حلقات متحدة المركز تبدأ على الأوراق السفلية القديمة مع هالة صفراء.',
    actionEn: 'Improve canopy airflow, remove infected lower leaves, and irrigate via drip at soil base.',
    actionAr: 'حسّن التهوية بين النباتات، أزل الأوراق السفلية المصابة، واستخدم الري بالتنقيط عند سطح التربة.',
    citation: 'WSU Extension & NIH Phytopathology Review',
  },
  {
    id: 'botrytis_gray_mold',
    nameEn: 'Gray Mold (Botrytis)',
    nameAr: 'العفن الرمادي (بوترايتس)',
    pathogen: 'Botrytis cinerea',
    category: 'Fungal',
    hosts: ['strawberry', 'tomato', 'grape', 'pepper', 'cucumber', 'all'],
    optTempMin: 18,
    optTempMax: 23,
    absTempMin: 4,
    absTempMax: 28,
    moistureMode: 'high_rh_wet',
    rhThreshold: 90,
    minWetHours: 12,
    rainBoosts: true,
    symptomsEn: 'Soft watery rot on flowers, fruits, or stems covered by fuzzy gray spore masses.',
    symptomsAr: 'تعفن طري مائي على الأزهار أو الثمار يغطيه نمو فطري رمادي.',
    actionEn: 'Ventilate greenhouses to keep RH < 85%, remove fallen petals/debris, avoid evening watering.',
    actionAr: 'قم بتهوية الصوب لإبقاء الرطوبة أقل من 85%، أزل الأوراق المتساقطة، وتجنب الري مساءً.',
    citation: 'UC IPM Gray Mold Management Guidelines',
  },
  {
    id: 'wheat_stripe_rust',
    nameEn: 'Wheat Stripe (Yellow) Rust',
    nameAr: 'الصدأ الأصفر (المخطط) في القمح',
    pathogen: 'Puccinia striiformis',
    category: 'Fungal',
    hosts: ['wheat', 'barley', 'cereal', 'all'],
    optTempMin: 10,
    optTempMax: 15,
    absTempMin: 4,
    absTempMax: 22,
    moistureMode: 'high_rh_wet',
    rhThreshold: 85,
    minWetHours: 4,
    rainBoosts: true,
    symptomsEn: 'Linear rows of bright yellow-orange spore pustules along leaf veins.',
    symptomsAr: 'خطوط طولية من البثرات الصفراء البرتقالية بمحاذاة عروق الورقة.',
    actionEn: 'Inspect early-sown wheat fields after cool dewy nights; verify resistant cultivar status.',
    actionAr: 'افحص حقول القمح بعد الليالي الباردة ذات الندى، وتأكد من مقاومة الصنف المنزرع.',
    citation: 'FAO / CIMMYT / CABI Global Rust Initiative',
  },
  {
    id: 'wheat_leaf_rust',
    nameEn: 'Wheat Leaf Rust',
    nameAr: 'صدأ الأوراق في القمح',
    pathogen: 'Puccinia triticina',
    category: 'Fungal',
    hosts: ['wheat', 'barley', 'cereal', 'all'],
    optTempMin: 15,
    optTempMax: 22,
    absTempMin: 10,
    absTempMax: 30,
    moistureMode: 'high_rh_wet',
    rhThreshold: 90,
    minWetHours: 5,
    rainBoosts: true,
    symptomsEn: 'Scattered small round orange-brown pustules mostly on upper leaf surface.',
    symptomsAr: 'بثرات صغيرة دائرية بنية برتقالية متناثرة على السطح العلوي للأوراق.',
    actionEn: 'Monitor flag leaf closely during heading stage; avoid excessive nitrogen fertilization.',
    actionAr: 'راقب ورقة العلم بدقة أثناء طرد السنابل وتجنب الإفراط في التسميد النيتروجيني.',
    citation: 'FAO / CIMMYT / Frontiers in Plant Science',
  },
  {
    id: 'wheat_stem_rust',
    nameEn: 'Wheat Stem (Black) Rust',
    nameAr: 'صدأ الساق (الأسود) في القمح',
    pathogen: 'Puccinia graminis',
    category: 'Fungal',
    hosts: ['wheat', 'barley', 'cereal', 'all'],
    optTempMin: 20,
    optTempMax: 30,
    absTempMin: 15,
    absTempMax: 35,
    moistureMode: 'high_rh_wet',
    rhThreshold: 85,
    minWetHours: 6,
    rainBoosts: true,
    symptomsEn: 'Elongated dark reddish-brown pustules rupturing stems and leaf sheaths.',
    symptomsAr: 'بثرات طولية بنية محمرة داكنة تمزق بشرة السيقان وأغماد الأوراق.',
    actionEn: 'Scout stems immediately after warm humid spells with morning dew; report suspected outbreaks.',
    actionAr: 'افحص السيقان فورًا بعد الفترات الدافئة الرطبة المصحوبة بالندى الصباحي.',
    citation: 'CABI Compendium & FAO Rust Surveillance',
  },
  {
    id: 'downy_mildew',
    nameEn: 'Downy Mildew',
    nameAr: 'البياض الزغبي',
    pathogen: 'Pseudoperonospora cubensis',
    category: 'Oomycete',
    hosts: ['cucumber', 'melon', 'squash', 'grape', 'onion', 'all'],
    optTempMin: 18,
    optTempMax: 23,
    absTempMin: 12,
    absTempMax: 32,
    moistureMode: 'high_rh_wet',
    rhThreshold: 90,
    minWetHours: 6,
    rainBoosts: true,
    symptomsEn: 'Angular yellow leaf spots bounded by veins with grayish-purple downy growth underneath.',
    symptomsAr: 'بقع صفراء مضلعة محددة بعروق الورقة مع نمو زغبي رمادي بنفسجي على السطح السفلي.',
    actionEn: 'Irrigate early morning so foliage dries quickly; increase row spacing for ventilation.',
    actionAr: 'اروِ في الصباح الباكر لجفاف الأوراق سريعًا وزد مسافات الزراعة للتهوية.',
    citation: 'INRAE / WVU Extension / NIH Cucurbit IPM',
  },
  {
    id: 'powdery_mildew',
    nameEn: 'Powdery Mildew',
    nameAr: 'البياض الدقيقي',
    pathogen: 'Podosphaera xanthii / Erysiphaceae',
    category: 'Fungal',
    hosts: ['cucumber', 'wheat', 'grape', 'tomato', 'mango', 'squash', 'all'],
    optTempMin: 20,
    optTempMax: 30,
    absTempMin: 14,
    absTempMax: 37,
    moistureMode: 'moderate_rh_dry_leaf',
    rhThreshold: 65,
    rainBoosts: false, // Heavy rain inhibits spores
    symptomsEn: 'White talcum-like powdery patches on upper and lower leaf surfaces; thrives without free rain.',
    symptomsAr: 'بقع بيضاء تشبه الدقيق على سطحي الورقة؛ ينتشر في الرطوبة المتوسطة بدون مطر غزير.',
    actionEn: 'Scout shaded inner leaves; prune dense foliage; organic sulfur/potassium bicarbonate options.',
    actionAr: 'افحص الأوراق الداخلية المظللة، قلّم الأوراق الكثيفة، واستشر حول الكبريت الميكروني الوقائي.',
    citation: 'EPPO Standards & Cucurbit Powdery Mildew IPM',
  },
  {
    id: 'spider_mites',
    nameEn: 'Two-Spotted Spider Mite (Heat-Dry Stress)',
    nameAr: 'العنكبوت الأحمر (إجهاد الحر والجفاف)',
    pathogen: 'Tetranychus urticae',
    category: 'Pest (Mite)',
    hosts: ['cucumber', 'strawberry', 'cotton', 'tomato', 'citrus', 'date palm', 'all'],
    optTempMin: 30,
    optTempMax: 35,
    absTempMin: 24,
    absTempMax: 44,
    moistureMode: 'low_rh_hot_dry',
    rhThreshold: 45,
    rainBoosts: false,
    symptomsEn: 'Fine yellow stippling on leaves, bronzing, and delicate webbing underneath during hot dry spells.',
    symptomsAr: 'تبقع أصفر دقيق على الأوراق وخيوط عنكبوتية ناعمة على السطح السفلي أثناء الحر والجفاف.',
    actionEn: 'Avoid drought stress, reduce field dust, inspect leaf undersides with a magnifier, consider predatory mites.',
    actionAr: 'تجنب تعطيش النبات، قلل الغبار، افحص أسفل الأوراق بالعدسة، وادعم المكافحة الحيوية.',
    citation: 'EPPO & Semantic Scholar Acarology Thresholds',
  },
  {
    id: 'fusarium_wilt',
    nameEn: 'Fusarium Wilt (Soil-Borne)',
    nameAr: 'ذبول الفيوزاريوم (فطر التربة)',
    pathogen: 'Fusarium oxysporum',
    category: 'Fungal',
    hosts: ['tomato', 'banana', 'cotton', 'melon', 'date palm', 'all'],
    optTempMin: 25,
    optTempMax: 28,
    absTempMin: 18,
    absTempMax: 34,
    moistureMode: 'warm_soil_stress',
    rhThreshold: 50,
    rainBoosts: false,
    symptomsEn: 'One-sided yellowing and wilting of leaves during midday heat with brown vascular discoloration inside stem.',
    symptomsAr: 'اصفرار وذبول أحد جانبي النبات وقت الظهيرة مع تلون بني في الأوعية الداخلية للساق.',
    actionEn: 'Prevent alternating drought/overwatering stress, use resistant rootstocks, practice 3-year crop rotation.',
    actionAr: 'تجنب تذبذب العطش والغمر، استخدم أصولاً مقاومة، وطبق دورة زراعية 3 سنوات.',
    citation: 'CGIAR & Frontiers in Microbiology Soil-Borne Pathogens',
  },
  {
    id: 'rice_blast',
    nameEn: 'Rice Blast',
    nameAr: 'لفحة الأرز',
    pathogen: 'Magnaporthe oryzae',
    category: 'Fungal',
    hosts: ['rice', 'cereal'],
    optTempMin: 19,
    optTempMax: 28,
    absTempMin: 15,
    absTempMax: 32,
    moistureMode: 'high_rh_wet',
    rhThreshold: 90,
    minWetHours: 12,
    rainBoosts: true,
    symptomsEn: 'Diamond/spindle-shaped gray-centered lesions with brown borders on leaves and panicle necks.',
    symptomsAr: 'بقع مغزلية رمادية المركز ذات حواف بنية على الأوراق وأعناق السنابل.',
    actionEn: 'Avoid excess nitrogen, maintain steady flood water level, scout after 12h+ dewy nights.',
    actionAr: 'تجنب زيادة التسميد الأزوتي، حافظ على مستوى مياه ثابت، وافحص بعد الليالي الطويلة الرطبة.',
    citation: 'HAL Science & CABI Rice Blast Epidemiology',
  },
  {
    id: 'bacterial_spot',
    nameEn: 'Bacterial Leaf Spot / Blight',
    nameAr: 'التبقع البكتيري للأوراق',
    pathogen: 'Xanthomonas spp.',
    category: 'Bacterial',
    hosts: ['pepper', 'tomato', 'citrus', 'rice', 'all'],
    optTempMin: 25,
    optTempMax: 30,
    absTempMin: 18,
    absTempMax: 35,
    moistureMode: 'high_rh_wet',
    rhThreshold: 80,
    minWetHours: 6,
    rainBoosts: true,
    symptomsEn: 'Small water-soaked dark lesions that turn dry/scabby; spreads rapidly after wind-driven rain.',
    symptomsAr: 'بقع مائية صغيرة داكنة تتحول لجافة متقرحة؛ تنتشر بسرعة بعد الأمطار المصحوبة بالرياح.',
    actionEn: 'Do not work in wet fields (prevents mechanical spread); use certified disease-free seeds and drip irrigation.',
    actionAr: 'تجنب العمل داخل الحقل والأوراق مبللة، استخدم بذورًا معتمدة خالية من المرض وري بالتنقيط.',
    citation: 'NCSU Plant Pathology & NIH Xanthomonas Guidelines',
  },
  {
    id: 'olive_peacock_spot',
    nameEn: 'Olive Peacock Spot',
    nameAr: 'عين الطاووس في الزيتون',
    pathogen: 'Spilocaea oleagina',
    category: 'Fungal',
    hosts: ['olive'],
    optTempMin: 15,
    optTempMax: 20,
    absTempMin: 5,
    absTempMax: 25,
    moistureMode: 'high_rh_wet',
    rhThreshold: 92,
    minWetHours: 12,
    rainBoosts: true,
    symptomsEn: 'Circular dark green-brown spots with yellow ring ("peacock eye") on upper leaf surface causing defoliation.',
    symptomsAr: 'بقع دائرية داكنة محاطة بهالة صفراء تشبه عين الطاووس على السطح العلوي تؤدي لتساقط الأوراق.',
    actionEn: 'Prune olive canopy to improve air circulation and sunlight penetration before winter rains.',
    actionAr: 'قلّم أشجار الزيتون لفتح قلب الشجرة للتهوية والشمس قبل أمطار الخريف والشتاء.',
    citation: 'CABI & LBTU Olive Leaf Spot Epidemiology',
  },
];

async function fetchWithTimeout(url: string, timeoutMs = 6500): Promise<Response> {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { signal: controller.signal });
  } finally {
    clearTimeout(id);
  }
}

export async function fetchLiveDiseaseWeather(lat: number, lon: number): Promise<LiveWeatherWindow> {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(4)}&longitude=${lon.toFixed(4)}` +
    `&hourly=temperature_2m,relative_humidity_2m,dew_point_2m,precipitation` +
    `&forecast_days=3&timezone=auto`;

  try {
    const res = await fetchWithTimeout(url, 7000);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const h = data.hourly || {};
    const temps: number[] = (h.temperature_2m || []).slice(0, 72);
    const rhs: number[] = (h.relative_humidity_2m || []).slice(0, 72);
    const dews: number[] = (h.dew_point_2m || []).slice(0, 72);
    const precs: number[] = (h.precipitation || []).slice(0, 72);

    const n = Math.max(1, temps.length);
    const avgTempC = Number((temps.reduce((a, b) => a + b, 0) / n).toFixed(1));
    const minTempC = Number(Math.min(...temps).toFixed(1));
    const maxTempC = Number(Math.max(...temps).toFixed(1));
    const avgRhPct = Math.round(rhs.reduce((a, b) => a + b, 0) / n);
    const maxRhPct = Math.round(Math.max(...rhs));
    const minRhPct = Math.round(Math.min(...rhs));
    const totalRain72hMm = Number(precs.reduce((a, b) => a + b, 0).toFixed(1));

    let hoursRhOver85 = 0;
    let hoursRhOver90 = 0;
    let hoursDewLikely = 0;
    let hoursHotDry = 0;

    for (let i = 0; i < n; i++) {
      const t = temps[i];
      const rh = rhs[i];
      const dp = dews[i];
      if (rh >= 85) hoursRhOver85++;
      if (rh >= 90) hoursRhOver90++;
      if (typeof dp === 'number' && t - dp <= 2.0) hoursDewLikely++;
      if (t >= 28 && rh <= 45) hoursHotDry++;
    }

    return {
      latitude: lat,
      longitude: lon,
      timezone: data.timezone || 'UTC',
      fetchedAtIso: new Date().toISOString(),
      dataType: 'MODEL_ESTIMATE',
      avgTempC,
      minTempC,
      maxTempC,
      avgRhPct,
      maxRhPct,
      minRhPct,
      totalRain72hMm,
      hoursRhOver85,
      hoursRhOver90,
      hoursDewLikely,
      hoursHotDry,
      isOfflineFallback: false,
    };
  } catch {
    return {
      latitude: lat,
      longitude: lon,
      timezone: 'UTC',
      fetchedAtIso: new Date().toISOString(),
      dataType: 'MODEL_ESTIMATE',
      avgTempC: 24,
      minTempC: 16,
      maxTempC: 31,
      avgRhPct: 48,
      maxRhPct: 68,
      minRhPct: 28,
      totalRain72hMm: 0,
      hoursRhOver85: 0,
      hoursRhOver90: 0,
      hoursDewLikely: 2,
      hoursHotDry: 12,
      isOfflineFallback: true,
    };
  }
}

export function evaluateDiseaseRisks(
  weather: LiveWeatherWindow,
  cropFilter = 'all'
): DiseaseRiskAssessment[] {
  const filterKey = cropFilter.toLowerCase().trim();
  const candidates =
    filterKey === 'all' || !filterKey
      ? DISEASE_KNOWLEDGE_BASE
      : DISEASE_KNOWLEDGE_BASE.filter(
          (d) =>
            d.hosts.some((h) => filterKey.includes(h) || h.includes(filterKey)) ||
            d.hosts.includes('all')
        );

  const results: DiseaseRiskAssessment[] = candidates.map((profile) => {
    const driversEn: string[] = [];
    const driversAr: string[] = [];

    // 1. Temperature suitability score (0..50)
    let tempScore = 0;
    const t = weather.avgTempC;
    if (t >= profile.optTempMin && t <= profile.optTempMax) {
      tempScore = 50;
      driversEn.push(`Avg temp ${t}°C is inside optimal window (${profile.optTempMin}–${profile.optTempMax}°C)`);
      driversAr.push(`متوسط الحرارة ${t}°م داخل النطاق الأمثل للمرض (${profile.optTempMin}–${profile.optTempMax}°م)`);
    } else if (t >= profile.absTempMin && t <= profile.absTempMax) {
      tempScore = 26;
      driversEn.push(`Avg temp ${t}°C is within active range (${profile.absTempMin}–${profile.absTempMax}°C)`);
      driversAr.push(`متوسط الحرارة ${t}°م ضمن نطاق النشاط (${profile.absTempMin}–${profile.absTempMax}°م)`);
    } else {
      tempScore = 5;
      driversEn.push(`Avg temp ${t}°C is outside pathogen thermal range (${profile.absTempMin}–${profile.absTempMax}°C)`);
      driversAr.push(`متوسط الحرارة ${t}°م خارج النطاق الحراري للمسبب (${profile.absTempMin}–${profile.absTempMax}°م)`);
    }

    // 2. Moisture / Humidity / Dew suitability score (0..50)
    let moistScore = 0;
    if (profile.moistureMode === 'high_rh_wet') {
      const wetHours = Math.max(
        profile.rhThreshold >= 90 ? weather.hoursRhOver90 : weather.hoursRhOver85,
        weather.hoursDewLikely
      );
      const req = profile.minWetHours || 6;
      if (wetHours >= req) {
        moistScore = 42;
        driversEn.push(`${wetHours}h of high RH/dew detected over 72h (threshold ≥ ${req}h)`);
        driversAr.push(`رُصدت ${wetHours} ساعة رطوبة/ندى مرتفع خلال 72 ساعة (الحد ≥ ${req} ساعات)`);
      } else if (wetHours >= Math.ceil(req / 2) || weather.maxRhPct >= profile.rhThreshold) {
        moistScore = 24;
        driversEn.push(`Peak RH reaches ${weather.maxRhPct}% (${wetHours}h wet/dew)`);
        driversAr.push(`ذروة الرطوبة تصل إلى ${weather.maxRhPct}% (${wetHours} ساعة ندى)`);
      } else {
        moistScore = 5;
        driversEn.push(`Air is relatively dry (max RH ${weather.maxRhPct}%, ${wetHours}h dew)`);
        driversAr.push(`الهواء جاف نسبيًا (أقصى رطوبة ${weather.maxRhPct}%، ${wetHours} ساعة ندى)`);
      }
      if (profile.rainBoosts && weather.totalRain72hMm >= 2) {
        moistScore = Math.min(50, moistScore + 10);
        driversEn.push(`Forecast rain ${weather.totalRain72hMm} mm increases splash/wetness`);
        driversAr.push(`توقع أمطار ${weather.totalRain72hMm} مم يزيد من بلل الأوراق`);
      }
    } else if (profile.moistureMode === 'moderate_rh_dry_leaf') {
      // Powdery mildew: moderate RH + no heavy rain
      if (weather.avgRhPct >= 55 && weather.avgRhPct <= 85 && weather.totalRain72hMm < 5) {
        moistScore = 45;
        driversEn.push(`Moderate RH (${weather.avgRhPct}%) with dry leaves favors powdery mildew`);
        driversAr.push(`رطوبة متوسطة (${weather.avgRhPct}%) بدون أمطار غزيرة تلائم البياض الدقيقي`);
      } else if (weather.maxRhPct >= 65 && weather.totalRain72hMm < 10) {
        moistScore = 24;
        driversEn.push(`Peak RH ${weather.maxRhPct}% with low rainfall`);
        driversAr.push(`ذروة الرطوبة ${weather.maxRhPct}% مع قلة الأمطار`);
      } else {
        moistScore = 8;
        driversEn.push(`Humidity/rain conditions suppress powdery mildew`);
        driversAr.push(`ظروف الرطوبة/المطر تحد من انتشار البياض الدقيقي`);
      }
    } else if (profile.moistureMode === 'low_rh_hot_dry') {
      // Spider mites thrive in hot + dry air
      if (weather.hoursHotDry >= 14) {
        moistScore = 48;
        driversEn.push(`${weather.hoursHotDry}h of hot dry air (≥28°C & RH≤45%) accelerates mite outbreaks`);
        driversAr.push(`${weather.hoursHotDry} ساعة من الحر الجاف (≥28°م ورطوبة ≤45%) تسرّع تكاثر العنكبوت`);
      } else if (weather.minRhPct <= 45 && weather.maxTempC >= 27) {
        moistScore = 28;
        driversEn.push(`Daytime dry heat (max ${weather.maxTempC}°C, min RH ${weather.minRhPct}%)`);
        driversAr.push(`حر نهاري جاف (عظمى ${weather.maxTempC}°م وأدنى رطوبة ${weather.minRhPct}%)`);
      } else {
        moistScore = 6;
        driversEn.push(`Cooler/more humid air slows spider mite reproduction`);
        driversAr.push(`اعتدال الحرارة والرطوبة يبطئ نشاط العنكبوت الأحمر`);
      }
    } else {
      // Warm soil-borne Fusarium
      moistScore = weather.maxTempC >= 25 ? 32 : 14;
      driversEn.push(`Soil-borne pathogen: risk rises when warm soil (${weather.maxTempC}°C max) meets irrigation stress`);
      driversAr.push(`فطر تربة: يزداد الخطر عند تزامن دفء التربة مع تذبذب الري`);
    }

    const riskScore = Math.max(5, Math.min(98, Math.round(tempScore + moistScore)));
    const riskLevel: DiseaseRiskAssessment['riskLevel'] =
      riskScore >= 75 ? 'high' : riskScore >= 55 ? 'elevated' : riskScore >= 35 ? 'moderate' : 'low';

    return { profile, riskScore, riskLevel, driversEn, driversAr };
  });

  return results.sort((a, b) => b.riskScore - a.riskScore);
}
