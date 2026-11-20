export interface TranslationDictionary {
  appName: string;
  tagline: string;
  nav: {
    dashboard: string;
    map: string;
    modules: string;
    crops: string;
    reports: string;
    aiAssistant: string;
    projects: string;
    settings: string;
    signIn: string;
    signOut: string;
  };
  common: {
    loading: string;
    error: string;
    analyzeLocation: string;
    selectedLocation: string;
    coordinates: string;
    viewDetails: string;
    downloadReport: string;
    save: string;
    cancel: string;
    runAnalysis: string;
    status: string;
    dataQuality: string;
    simulatedLabel: string;
  };
  modules: {
    environment: string;
    energy: string;
    agriculture: string;
    plantHealth: string;
    irrigation: string;
    water: string;
    satellite: string;
    climate: string;
    land: string;
    digitalTwin: string;
    carbon: string;
    waste: string;
    market: string;
    sustainability: string;
  };
}

export const translations: Record<string, TranslationDictionary> = {
  en: {
    appName: "Terra Intelligence AI",
    tagline: "Global AI-Powered Environmental Intelligence & Sustainability Platform",
    nav: {
      dashboard: "Dashboard",
      map: "Global Map",
      modules: "Intelligence Modules",
      crops: "Crop Explorer",
      reports: "Reports",
      aiAssistant: "Terra AI",
      projects: "Projects",
      settings: "Settings",
      signIn: "Sign In",
      signOut: "Sign Out",
    },
    common: {
      loading: "Loading scientific datasets...",
      error: "An error occurred",
      analyzeLocation: "Analyze Location",
      selectedLocation: "Selected Location",
      coordinates: "Coordinates",
      viewDetails: "View Analysis",
      downloadReport: "Download PDF Report",
      save: "Save",
      cancel: "Cancel",
      runAnalysis: "Run Analysis",
      status: "Status",
      dataQuality: "Data Provenance & Quality",
      simulatedLabel: "SIMULATION — Physical Model Estimate",
    },
    modules: {
      environment: "Environmental Overview",
      energy: "Renewable Energy Potential",
      agriculture: "Agricultural Suitability",
      plantHealth: "Plant Health Diagnostic",
      irrigation: "Smart Irrigation & FAO-56",
      water: "Water Resources & Aridity",
      satellite: "Satellite Earth Observation",
      climate: "Climate Risk (IPCC AR6)",
      land: "Land & Parcel Analysis",
      digitalTwin: "Environmental Digital Twin",
      carbon: "Carbon Footprint & Offsets",
      waste: "Waste to Resource Biomass",
      market: "Agricultural Market Intelligence",
      sustainability: "Smart Sustainability Planner",
    },
  },
  ar: {
    appName: "تيرا إنتليجنس للذكاء البيئي",
    tagline: "المنصة العالمية للذكاء البيئي والاستدامة المدعومة بالذكاء الاصطناعي",
    nav: {
      dashboard: "لوحة التحكم",
      map: "الخريطة العالمية",
      modules: "وحدات الذكاء",
      crops: "مستكشف المحاصيل",
      reports: "التقارير",
      aiAssistant: "المساعد تيرا AI",
      projects: "المشاريع",
      settings: "الإعدادات",
      signIn: "تسجيل الدخول",
      signOut: "تسجيل الخروج",
    },
    common: {
      loading: "جاري تحميل البيانات العلمية...",
      error: "حدث خطأ غير متوقع",
      analyzeLocation: "تحليل الموقع",
      selectedLocation: "الموقع المختار",
      coordinates: "الإحداثيات الجغرافية",
      viewDetails: "عرض النتائج",
      downloadReport: "تحميل تقرير PDF",
      save: "حفظ",
      cancel: "إلغاء",
      runAnalysis: "بدء التحليل",
      status: "الحالة",
      dataQuality: "مصداقية وجودة البيانات",
      simulatedLabel: "محاكاة — تقدير نموذج فيزيائي",
    },
    modules: {
      environment: "النظرة البيئية العامة",
      energy: "إمكانات الطاقة المتجددة",
      agriculture: "الملاءمة الزراعية للمحاصيل",
      plantHealth: "تشخيص صحة النبات",
      irrigation: "الري الذكي (معادلة فاو 56)",
      water: "الموارد المائية والجفاف",
      satellite: "رصد الأقمار الصناعية و NDVI",
      climate: "مخاطر المناخ (معايير IPCC)",
      land: "تحليل الأراضي والتضاريس",
      digitalTwin: "التوأم الرقمي البيئي",
      carbon: "البصمة الكربونية والموازنة",
      waste: "تحويل المخلفات إلى موارد",
      market: "معلومات الأسواق الزراعية",
      sustainability: "المخطط الذكي للاستدامة",
    },
  },
  es: {
    appName: "Terra Intelligence AI",
    tagline: "Plataforma Global de Inteligencia Ambiental y Sostenibilidad impulsada por IA",
    nav: {
      dashboard: "Panel",
      map: "Mapa Global",
      modules: "Módulos de Inteligencia",
      crops: "Explorador de Cultivos",
      reports: "Informes",
      aiAssistant: "Asistente Terra AI",
      projects: "Proyectos",
      settings: "Ajustes",
      signIn: "Iniciar Sesión",
      signOut: "Cerrar Sesión",
    },
    common: {
      loading: "Cargando datos científicos...",
      error: "Ocurrió un error",
      analyzeLocation: "Analizar Ubicación",
      selectedLocation: "Ubicación Seleccionada",
      coordinates: "Coordenadas",
      viewDetails: "Ver Análisis",
      downloadReport: "Descargar Informe PDF",
      save: "Guardar",
      cancel: "Cancelar",
      runAnalysis: "Ejecutar Análisis",
      status: "Estado",
      dataQuality: "Procedencia y Calidad de Datos",
      simulatedLabel: "SIMULACIÓN — Estimación del Modelo Físico",
    },
    modules: {
      environment: "Resumen Ambiental",
      energy: "Energía Renovable",
      agriculture: "Idoneidad Agrícola",
      plantHealth: "Salud Vegetal",
      irrigation: "Riego Inteligente",
      water: "Recursos Hídricos",
      satellite: "Monitoreo Satelital",
      climate: "Riesgo Climático",
      land: "Análisis de Terrenos",
      digitalTwin: "Gemelo Digital Ambiental",
      carbon: "Huella de Carbono",
      waste: "Residuos a Recursos",
      market: "Mercados Agrícolas",
      sustainability: "Planificador de Sostenibilidad",
    },
  },
  fr: {
    appName: "Terra Intelligence AI",
    tagline: "Plateforme Mondiale d'Intelligence Environnementale et de Durabilité par IA",
    nav: {
      dashboard: "Tableau de Bord",
      map: "Carte Globale",
      modules: "Modules d'Intelligence",
      crops: "Explorateur de Cultures",
      reports: "Rapports",
      aiAssistant: "Terra AI",
      projects: "Projets",
      settings: "Paramètres",
      signIn: "Connexion",
      signOut: "Déconnexion",
    },
    common: {
      loading: "Chargement des jeux de données scientifiques...",
      error: "Une erreur est survenue",
      analyzeLocation: "Analyser le Site",
      selectedLocation: "Site Sélectionné",
      coordinates: "Coordonnées",
      viewDetails: "Voir l'Analyse",
      downloadReport: "Télécharger Rapport PDF",
      save: "Enregistrer",
      cancel: "Annuler",
      runAnalysis: "Lancer l'Analyse",
      status: "Statut",
      dataQuality: "Traçabilité et Qualité des Données",
      simulatedLabel: "SIMULATION — Estimation de Modèle Physique",
    },
    modules: {
      environment: "Aperçu Environnemental",
      energy: "Énergie Renouvelable",
      agriculture: "Aptitude Agricole",
      plantHealth: "Santé des Plantes",
      irrigation: "Irrigation Intelligente",
      water: "Ressources en Eau",
      satellite: "Observation Satellitaire",
      climate: "Risques Climatiques",
      land: "Analyse des Terres",
      digitalTwin: "Jumeau Numérique",
      carbon: "Empreinte Carbone",
      waste: "Valorisation des Résidus",
      market: "Marchés Agricoles",
      sustainability: "Planificateur de Durabilité",
    },
  },
  de: {
    appName: "Terra Intelligence AI",
    tagline: "Globale KI-gestützte Umweltintelligenz- und Nachhaltigkeitsplattform",
    nav: {
      dashboard: "Übersicht",
      map: "Globale Karte",
      modules: "Intelligenzmodule",
      crops: "Pflanzen-Explorer",
      reports: "Berichte",
      aiAssistant: "Terra KI",
      projects: "Projekte",
      settings: "Einstellungen",
      signIn: "Anmelden",
      signOut: "Abmelden",
    },
    common: {
      loading: "Wissenschaftliche Daten werden geladen...",
      error: "Ein Fehler ist aufgetreten",
      analyzeLocation: "Standort Analysieren",
      selectedLocation: "Ausgewählter Standort",
      coordinates: "Koordinaten",
      viewDetails: "Details Anzeigen",
      downloadReport: "PDF-Bericht Herunterladen",
      save: "Speichern",
      cancel: "Abbrechen",
      runAnalysis: "Analyse Starten",
      status: "Status",
      dataQuality: "Datenherkunft & Qualität",
      simulatedLabel: "SIMULATION — Physikalisches Modell",
    },
    modules: {
      environment: "Umweltübersicht",
      energy: "Erneuerbare Energien",
      agriculture: "Landwirtschaftliche Eignung",
      plantHealth: "Pflanzengesundheit",
      irrigation: "Smarte Bewässerung",
      water: "Wasserressourcen",
      satellite: "Satellitenbeobachtung",
      climate: "Klimarisiken",
      land: "Land- & Flächenanalyse",
      digitalTwin: "Umwelt-Digitaler Zwilling",
      carbon: "CO2-Fußabdruck",
      waste: "Ressourcenkreislauf",
      market: "Agrarmärkte",
      sustainability: "Nachhaltigkeitsplaner",
    },
  },
  zh: {
    appName: "Terra Intelligence AI",
    tagline: "全球人工智能环境智能与可持续发展决策平台",
    nav: {
      dashboard: "仪表盘",
      map: "全球地图",
      modules: "智能分析模块",
      crops: "作物探索器",
      reports: "专业报告",
      aiAssistant: "Terra AI 助手",
      projects: "项目管理",
      settings: "系统设置",
      signIn: "登录",
      signOut: "退出登录",
    },
    common: {
      loading: "正在加载科学观测数据...",
      error: "发生错误",
      analyzeLocation: "分析该地点",
      selectedLocation: "当前所选位置",
      coordinates: "地理坐标",
      viewDetails: "查看详细结果",
      downloadReport: "下载 PDF 报告",
      save: "保存",
      cancel: "取消",
      runAnalysis: "执行分析",
      status: "状态",
      dataQuality: "数据溯源与可靠性",
      simulatedLabel: "模拟情景 — 物理模型估算",
    },
    modules: {
      environment: "环境综合评估",
      energy: "可再生能源潜力",
      agriculture: "农作物适生性评估",
      plantHealth: "植物健康与病害检测",
      irrigation: "智能灌溉计算 (FAO-56)",
      water: "水资源与干旱指数",
      satellite: "卫星遥感与植被指数",
      climate: "气候风险 (IPCC AR6)",
      land: "地块特征与坡度分析",
      digitalTwin: "环境数字孪生模拟",
      carbon: "碳足迹与碳减排计算",
      waste: "农业废弃物资源化",
      market: "农业市场情报",
      sustainability: "可持续发展综合规划",
    },
  },
  hi: {
    appName: "Terra Intelligence AI",
    tagline: "वैश्विक एआई-संचालित पर्यावरण बुद्धिमत्ता और स्थिरता मंच",
    nav: {
      dashboard: "डैशबोर्ड",
      map: "वैश्विक मानचित्र",
      modules: "विश्लेषण मॉड्यूल",
      crops: "फसल अन्वेषक",
      reports: "रिपोर्ट",
      aiAssistant: "टेरा एआई",
      projects: "परियोजनाएं",
      settings: "सेटिंग्स",
      signIn: "साइन इन",
      signOut: "साइन आउट",
    },
    common: {
      loading: "वैज्ञानिक डेटा लोड हो रहा है...",
      error: "त्रुटि हुई",
      analyzeLocation: "स्थान का विश्लेषण करें",
      selectedLocation: "चयनित स्थान",
      coordinates: "निर्देशांक",
      viewDetails: "विश्लेषण देखें",
      downloadReport: "पीडीएफ रिपोर्ट डाउनलोड करें",
      save: "सहेजें",
      cancel: "रद्द करें",
      runAnalysis: "विश्लेषण प्रारंभ करें",
      status: "स्थिति",
      dataQuality: "डेटा स्रोत और गुणवत्ता",
      simulatedLabel: "सिमुलेशन — भौतिक मॉडल अनुमान",
    },
    modules: {
      environment: "पर्यावरण अवलोकन",
      energy: "नवीकरणीय ऊर्जा क्षमता",
      agriculture: "कृषि उपयुक्तता",
      plantHealth: "पौधों का स्वास्थ्य",
      irrigation: "स्मार्ट सिंचाई",
      water: "जल संसाधन",
      satellite: "उपग्रह निगरानी",
      climate: "जलवायु जोखिम",
      land: "भूमि विश्लेषण",
      digitalTwin: "पर्यावरण डिजिटल ट्विन",
      carbon: "कार्बन पदचिह्न",
      waste: "अपशिष्ट से संसाधन",
      market: "कृषि बाजार",
      sustainability: "स्थिरता योजनाकार",
    },
  },
  pt: {
    appName: "Terra Intelligence AI",
    tagline: "Plataforma Global de Inteligência Ambiental e Sustentabilidade Orientada por IA",
    nav: {
      dashboard: "Painel",
      map: "Mapa Global",
      modules: "Módulos de Inteligência",
      crops: "Explorador de Culturas",
      reports: "Relatórios",
      aiAssistant: "Terra AI",
      projects: "Projetos",
      settings: "Configurações",
      signIn: "Entrar",
      signOut: "Sair",
    },
    common: {
      loading: "Carregando dados científicos...",
      error: "Ocorreu um erro",
      analyzeLocation: "Analisar Localização",
      selectedLocation: "Localização Selecionada",
      coordinates: "Coordenadas",
      viewDetails: "Ver Análise",
      downloadReport: "Baixar Relatório PDF",
      save: "Salvar",
      cancel: "Cancelar",
      runAnalysis: "Executar Análise",
      status: "Status",
      dataQuality: "Origem e Qualidade dos Dados",
      simulatedLabel: "SIMULAÇÃO — Estimativa de Modelo Físico",
    },
    modules: {
      environment: "Visão Ambiental",
      energy: "Energia Renovável",
      agriculture: "Aptidão Agrícola",
      plantHealth: "Saúde Vegetal",
      irrigation: "Irrigação Inteligente",
      water: "Recursos Hídricos",
      satellite: "Monitoramento por Satélite",
      climate: "Risco Climático",
      land: "Análise de Terras",
      digitalTwin: "Gêmeo Digital Ambiental",
      carbon: "Pegada de Carbono",
      waste: "Resíduos para Recursos",
      market: "Mercados Agrícolas",
      sustainability: "Planejador de Sustentabilidade",
    },
  },
};

export function getTranslation(lang: string = "en"): TranslationDictionary {
  return translations[lang] || translations.en;
}
