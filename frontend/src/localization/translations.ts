import {
  MODULE_TRANSLATIONS,
  SatelliteModuleStrings,
  ClimateModuleStrings,
  EnvironmentModuleStrings,
  AgricultureModuleStrings,
  IrrigationModuleStrings,
  DigitalTwinModuleStrings,
  CarbonModuleStrings,
} from './module_translations';
import {
  SHELL_AND_HOME_TRANSLATIONS,
  ShellTranslations,
  HomeTranslations,
  AiChatTranslations,
} from './shell_and_home_translations';
import {
  PAGES_TRANSLATIONS,
  MapPageStrings,
  ReportsPageStrings,
  SettingsPageStrings,
  ProfilePageStrings,
  StudioPageStrings,
  ExtraModulesStrings,
} from './pages_translations';
import { INNOVATIONS_TRANSLATIONS, InnovationBundle } from './bundles/innovations';
import { EXTRA_TRANSLATIONS, ExtraTranslations } from './extra_translations';
import {
  JUDGE_AND_AUDIT_TRANSLATIONS,
  JudgeAndAuditTranslations,
} from './judge_and_audit_translations';
import {
  TELEMETRY_AND_VISION_TRANSLATIONS,
  TelemetryAndVisionTranslations,
} from './telemetry_and_vision_translations';
import {
  ONBOARDING_AND_BRAND_TRANSLATIONS,
  OnboardingAndBrandTranslations,
} from './onboarding_translations';
import {
  SIMPLIFIED_UX_TRANSLATIONS,
  SimplifiedUxTranslations,
} from './simplified_ux_translations';
import {
  ROLE_WORKSPACES_TRANSLATIONS,
  RoleWorkspacesTranslations,
} from './role_workspaces_translations';
import {
  PROJECT_BUILDER_TRANSLATIONS,
  ProjectBuilderTranslations,
} from './project_builder_translations';

export interface TranslationDictionary {
  appName: string;
  tagline: string;
  nav: {
    dashboard: string;
    map: string;
    modules: string;
    crops: string;
    planner: string;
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
    observedLabel: string;
  };
  auth: {
    createAccountTitle: string;
    createAccountSubtitle: string;
    fullName: string;
    username: string;
    email: string;
    password: string;
    confirmPassword: string;
    primaryRole: string;
    hide: string;
    show: string;
    securityChecklist: string;
    registerButton: string;
    registerSuccess: string;
    alreadyHaveAccount: string;
    signInLink: string;
    signInTitle: string;
    signInSubtitle: string;
    emailOrUser: string;
    loginSuccess: string;
    dontHaveAccount: string;
    registerLink: string;
    passwordMismatch: string;
    passwordLengthError: string;
  };
  crops: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allCategory: string;
    category: string;
    waterNeeds: string;
    soilPh: string;
    tempRange: string;
    growthDays: string;
    suitability: string;
    suitable: string;
    potentiallySuitable: string;
    notSuitable: string;
    whyExplanation: string;
    viewDetails: string;
  };
  energy: {
    title: string;
    subtitle: string;
    landFootprint: string;
    solarTitle: string;
    windTitle: string;
    hybridTitle: string;
    annualYield: string;
    capacityFactor: string;
    paybackPeriod: string;
    co2Avoided: string;
  };
  planner: {
    title: string;
    subtitle: string;
    step1: string;
    step2: string;
    step3: string;
    step4: string;
    step5: string;
    step6: string;
    step7: string;
    step8: string;
    generatePlan: string;
    saveProject: string;
    exportPdf: string;
  };
  projects: {
    title: string;
    subtitle: string;
    newProject: string;
    status: string;
    budget: string;
    timeline: string;
    tasks: string;
    createWizard: string;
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
  dashboard?: {
    commandHub: string;
    globalOverview: string;
    climateClassification: string;
    launchPlanner: string;
    annualMeanTemp: string;
    annualPrecipitation: string;
    solarIrradiance: string;
    meanWindVelocity: string;
    monthlyProfile: string;
    monthlyProfileSub: string;
    envQualityScore: string;
    envQualitySub: string;
    ecoResilience: string;
    ecoResilienceSub: string;
    elevation: string;
    soil: string;
    modulesTitle: string;
    viewAllModules: string;
  };
  satelliteModule?: SatelliteModuleStrings;
  climateModule?: ClimateModuleStrings;
  environmentModule?: EnvironmentModuleStrings;
  agricultureModule?: AgricultureModuleStrings;
  irrigationModule?: IrrigationModuleStrings;
  digitalTwinModule?: DigitalTwinModuleStrings;
  carbonModule?: CarbonModuleStrings;
  shell: ShellTranslations;
  home: HomeTranslations;
  aiChat: AiChatTranslations;
  mapPage: MapPageStrings;
  reportsPage: ReportsPageStrings;
  settingsPage: SettingsPageStrings;
  profilePage: ProfilePageStrings;
  studioPage: StudioPageStrings;
  extraModules: ExtraModulesStrings;
}

export const translations: Record<string, Omit<TranslationDictionary, 'shell' | 'home' | 'aiChat' | 'mapPage' | 'reportsPage' | 'settingsPage' | 'profilePage' | 'studioPage' | 'extraModules'>> = {
  en: {
    appName: "Terra Intelligence AI",
    tagline: "Global AI-Powered Environmental Intelligence & Sustainability Platform",
    nav: {
      dashboard: "Dashboard",
      map: "Global Map",
      modules: "Intelligence Modules",
      crops: "Crop Explorer",
      planner: "Smart Planner",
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
      viewDetails: "View Details",
      downloadReport: "Download PDF",
      save: "Save Changes",
      cancel: "Cancel",
      runAnalysis: "Run Simulation",
      status: "Operational Status",
      dataQuality: "Data Provenance",
      simulatedLabel: "Simulated Scenario",
      observedLabel: "Observed Data",
    },
    auth: {
      createAccountTitle: "Create Terra Account",
      createAccountSubtitle: "Join the scientific environmental intelligence & sustainability platform",
      fullName: "Full Name",
      username: "Username",
      email: "Email Address",
      password: "Password",
      confirmPassword: "Confirm Password",
      primaryRole: "Primary Specialization",
      hide: "Hide",
      show: "Show",
      securityChecklist: "Password Security Requirements:",
      registerButton: "Complete Registration",
      registerSuccess: "Account registered successfully! Please sign in.",
      alreadyHaveAccount: "Already have a verified account?",
      signInLink: "Sign In here",
      signInTitle: "Sign In to Terra Intelligence",
      signInSubtitle: "Access environmental intelligence dashboards, saved models, and project roadmaps",
      emailOrUser: "Email or Username",
      loginSuccess: "Authentication successful",
      dontHaveAccount: "Don't have an account?",
      registerLink: "Register here",
      passwordMismatch: "Passwords do not match",
      passwordLengthError: "Password must be at least 8 characters long",
    },
    crops: {
      title: "Global Crop Explorer & Agronomic Database",
      subtitle: "Inspect agronomic environmental parameters, thermal limits, and seasonal water requirements for 40+ global staple and commercial crops.",
      searchPlaceholder: "Search crop or botanical name in English or Arabic (e.g. Wheat, قمح, Date Palm, نخيل)...",
      allCategory: "All Categories",
      category: "Category",
      waterNeeds: "Water Demand",
      soilPh: "Soil pH Range",
      tempRange: "Optimal Temperature",
      growthDays: "Growth Cycle",
      suitability: "Suitability Score",
      suitable: "Highly Suitable",
      potentiallySuitable: "Marginally Suitable",
      notSuitable: "Unsuitable",
      whyExplanation: "Scientific Agronomic Rationale",
      viewDetails: "Explore Agronomic Profile",
    },
    energy: {
      title: "Renewable Energy Intelligence",
      subtitle: "Physics-based solar PV yields, wind turbine capacity factors, and hybrid BESS storage modeling.",
      landFootprint: "Land Footprint",
      solarTitle: "Solar Photovoltaic Performance",
      windTitle: "Wind Resource Assessment",
      hybridTitle: "Hybrid Microgrid & Storage",
      annualYield: "Annual Energy Production",
      capacityFactor: "Capacity Factor",
      paybackPeriod: "Estimated Payback Period",
      co2Avoided: "Annual Avoided Carbon",
    },
    planner: {
      title: "Terra Smart Planner — Decision Center",
      subtitle: "Synthesizes multi-module intelligence into an actionable agricultural, renewable energy, and land-use plan.",
      step1: "1. Select Location",
      step2: "2. Define Primary Goal",
      step3: "3. Project Requirements",
      step4: "4. Multi-Engine Analysis",
      step5: "5. Comprehensive Plan",
      step6: "6. Interactive Visual Simulation",
      step7: "7. Performance Dashboard",
      step8: "8. Save & Export Report",
      generatePlan: "Generate Master Plan",
      saveProject: "Save to Projects Workspace",
      exportPdf: "Export Executive PDF",
    },
    projects: {
      title: "Projects & Decision Workspace",
      subtitle: "Manage, simulate, and track agricultural developments, solar farms, and environmental restorations.",
      newProject: "Create New Project",
      status: "Project Status",
      budget: "Estimated Budget",
      timeline: "Milestones & Timeline",
      tasks: "Action Items",
      createWizard: "Launch Project Wizard",
    },
    modules: {
      environment: "Environmental Overview",
      energy: "Renewable Energy",
      agriculture: "Crop Suitability",
      plantHealth: "Plant Health Diagnostic",
      irrigation: "Smart FAO-56 Irrigation",
      water: "Water Resources & Aridity",
      satellite: "Satellite Remote Sensing (NDVI)",
      climate: "Climate Risk (IPCC AR6)",
      land: "Land & Topography Analysis",
      digitalTwin: "Environmental Digital Twin",
      carbon: "Carbon Footprint & Mitigation",
      waste: "Waste-to-Resource Circularity",
      market: "Agricultural Market Indicators",
      sustainability: "Master Sustainability Plan",
    },
    dashboard: {
      commandHub: "Environmental Intelligence Command Hub",
      globalOverview: "Global Overview",
      climateClassification: "Location Climate Classification",
      launchPlanner: "Launch Smart Decision Planner",
      annualMeanTemp: "Annual Mean Temp",
      annualPrecipitation: "Annual Precipitation",
      solarIrradiance: "Solar Irradiance (GHI)",
      meanWindVelocity: "Mean Wind Velocity",
      monthlyProfile: "Monthly Climatological Profile",
      monthlyProfileSub: "Solar Radiation (GHI) and Mean Air Temperature seasonality",
      envQualityScore: "Environmental Quality Score",
      envQualitySub: "Multi-criteria thermal & hydrological balance index",
      ecoResilience: "Location Eco-Resilience",
      ecoResilienceSub: "Favorable for Solar PV & Precision Irrigation",
      elevation: "Elevation",
      soil: "Soil",
      modulesTitle: "Intelligence Modules & Diagnostic Suites",
      viewAllModules: "View All 15 Modules",
    },
  },
  ar: {
    appName: "تيرا إنتليجنس للذكاء الاصطناعي",
    tagline: "المنصة العالمية للذكاء البيئي والاستدامة المدعومة بالذكاء الاصطناعي",
    nav: {
      dashboard: "لوحة التحكم",
      map: "الخريطة العالمية",
      modules: "وحدات الذكاء",
      crops: "مستكشف المحاصيل",
      planner: "المخطط الذكي",
      reports: "التقارير",
      aiAssistant: "مساعد تيرا",
      projects: "المشاريع",
      settings: "الإعدادات",
      signIn: "تسجيل الدخول",
      signOut: "تسجيل الخروج",
    },
    common: {
      loading: "جارٍ تحميل البيانات العلمية...",
      error: "حدث خطأ غير متوقع",
      analyzeLocation: "تحليل الموقع",
      selectedLocation: "الموقع المحدد",
      coordinates: "الإحداثيات الجغرافية",
      viewDetails: "عرض التفاصيل",
      downloadReport: "تحميل تقرير PDF",
      save: "حفظ التغييرات",
      cancel: "إلغاء",
      runAnalysis: "تشغيل المحاكاة",
      status: "الحالة التشغيلية",
      dataQuality: "مصدر وموثوقية البيانات",
      simulatedLabel: "سيناريو محاكاة",
      observedLabel: "بيانات مرصودة",
    },
    auth: {
      createAccountTitle: "إنشاء حساب جديد في تيرا",
      createAccountSubtitle: "انضم إلى منصة الذكاء البيئي والاستدامة الزراعية والهندسية",
      fullName: "الاسم الكامل",
      username: "اسم المستخدم",
      email: "البريد الإلكتروني",
      password: "كلمة المرور",
      confirmPassword: "تأكيد كلمة المرور",
      primaryRole: "التخصص الرئيسي",
      hide: "إخفاء",
      show: "إظهار",
      securityChecklist: "معايير أمان كلمة المرور:",
      registerButton: "إتمام التسجيل",
      registerSuccess: "تم إنشاء الحساب بنجاح! يرجى تسجيل الدخول.",
      alreadyHaveAccount: "هل لديك حساب مفعل بالفعل؟",
      signInLink: "سجل دخولك هنا",
      signInTitle: "تسجيل الدخول إلى تيرا إنتليجنس",
      signInSubtitle: "الوصول إلى لوحات المعلومات البيئية، النماذج المحفوظة، وخطط المشاريع",
      emailOrUser: "البريد الإلكتروني أو اسم المستخدم",
      loginSuccess: "تمت المصادقة بنجاح",
      dontHaveAccount: "ليس لديك حساب؟",
      registerLink: "أنشئ حساباً هنا",
      passwordMismatch: "كلمتا المرور غير متطابقتين",
      passwordLengthError: "يجب ألا تقل كلمة المرور عن 8 أحرف",
    },
    crops: {
      title: "مستكشف المحاصيل العالمي وقاعدة البيانات الزراعية",
      subtitle: "فحص المعايير البيئية الزراعية والحدود الحرارية والاحتياجات المائية الموسمية لأكثر من 40 محصولاً عالمياً وتجارياً.",
      searchPlaceholder: "ابحث عن المحصول بالاسم العربي أو الإنجليزي (مثل: قمح، نخيل، زيتون، ذرة، Wheat)...",
      allCategory: "جميع الفئات",
      category: "فئة المحصول",
      waterNeeds: "الاحتياج المائي",
      soilPh: "نطاق حموضة التربة pH",
      tempRange: "الحرارة المثالية",
      growthDays: "دورة النمو",
      suitability: "درجة الملاءمة",
      suitable: "ملائم للغاية",
      potentiallySuitable: "ملائم بشروط",
      notSuitable: "غير ملائم",
      whyExplanation: "التفسير العلمي الزراعي للملاءمة",
      viewDetails: "استعراض الملف الزراعي الكامل",
    },
    energy: {
      title: "ذكاء الطاقة المتجددة",
      subtitle: "حسابات توليد الطاقة الكهروضوئية، معاملات سعة توربينات الرياح، ونمذجة التخزين الهجين بالبطاريات.",
      landFootprint: "المساحة المتاحة",
      solarTitle: "أداء الطاقة الشمسية الكهروضوئية",
      windTitle: "تقييم مصادر طاقة الرياح",
      hybridTitle: "الشبكة المصغرة الهجينة والتخزين",
      annualYield: "الإنتاج السنوي للطاقة",
      capacityFactor: "معامل السعة",
      paybackPeriod: "فترة الاسترداد التقديرية",
      co2Avoided: "الكربون السنوي المتجنب",
    },
    planner: {
      title: "مخطط تيرا الذكي — مركز اتخاذ القرار الشامل",
      subtitle: "توليف مخرجات محركات المنصة في خطة تنفيذية شاملة للزراعة والطاقة المتجددة واستخدام الأراضي.",
      step1: "1. تحديد الموقع",
      step2: "2. تحديد الهدف الرئيسي",
      step3: "3. متطلبات المشروع",
      step4: "4. التحليل متعدد المحركات",
      step5: "5. الخطة المتكاملة",
      step6: "6. المحاكاة البصرية التفاعلية",
      step7: "7. لوحة مؤشرات الأداء",
      step8: "8. الحفظ وتصدير التقرير",
      generatePlan: "توليد الخطة الاستراتيجية",
      saveProject: "حفظ في مساحة المشاريع",
      exportPdf: "تصدير تقرير تنفيذي PDF",
    },
    projects: {
      title: "مساحة إدارة المشاريع والقرارات",
      subtitle: "إدارة ومحاكاة ومتابعة التطورات الزراعية، محطات الطاقة الشمسية، وترميم النظم البيئية.",
      newProject: "إنشاء مشروع جديد",
      status: "حالة المشروع",
      budget: "الميزانية التقديرية",
      timeline: "الجدول الزمني والمراحل",
      tasks: "بنود العمل والمهام",
      createWizard: "بدء معالج المشاريع",
    },
    modules: {
      environment: "النظرة البيئية العامة",
      energy: "الطاقة المتجددة",
      agriculture: "ملاءمة المحاصيل",
      plantHealth: "تشخيص صحة النبات",
      irrigation: "الري الذكي FAO-56",
      water: "الموارد المائية والجفاف",
      satellite: "الاستشعار عن بعد (NDVI)",
      climate: "مخاطر المناخ (IPCC)",
      land: "تحليل الأراضي والتضاريس",
      digitalTwin: "التوأم الرقمي البيئي",
      carbon: "البصمة الكربونية وخفضها",
      waste: "تدوير المخلفات للموارد",
      market: "مؤشرات الأسواق الزراعية",
      sustainability: "خطة الاستدامة الشاملة",
    },
    dashboard: {
      commandHub: "مركز قيادة الذكاء البيئي",
      globalOverview: "نظرة عامة عالمية",
      climateClassification: "التصنيف المناخي للموقع",
      launchPlanner: "تشغيل المخطط الذكي",
      annualMeanTemp: "متوسط الحرارة السنوي",
      annualPrecipitation: "الهطول المطري السنوي",
      solarIrradiance: "الإشعاع الشمسي (GHI)",
      meanWindVelocity: "متوسط سرعة الرياح",
      monthlyProfile: "الملف المناخي الشهري",
      monthlyProfileSub: "موسمية الإشعاع الشمسي ومتوسط درجة حرارة الهواء",
      envQualityScore: "مؤشر الجودة البيئية",
      envQualitySub: "مؤشر التوازن الحراري والمائي متعدد المعايير",
      ecoResilience: "المرونة البيئية للموقع",
      ecoResilienceSub: "ملائم للطاقة الشمسية والري الذكي",
      elevation: "الارتفاع عن سطح البحر",
      soil: "التربة",
      modulesTitle: "وحدات الذكاء ومجموعات التشخيص",
      viewAllModules: "عرض جميع الوحدات (15)",
    },
  },
  fr: {
    appName: "Terra Intelligence AI",
    tagline: "Plateforme Mondiale d'Intelligence Environnementale et de Durabilité par IA",
    nav: {
      dashboard: "Tableau de Bord",
      map: "Carte Mondiale",
      modules: "Modules d'Intelligence",
      crops: "Explorateur de Cultures",
      planner: "Planificateur Intelligent",
      reports: "Rapports",
      aiAssistant: "Terra IA",
      projects: "Projets",
      settings: "Paramètres",
      signIn: "Connexion",
      signOut: "Déconnexion",
    },
    common: {
      loading: "Chargement des jeux de données scientifiques...",
      error: "Une erreur est survenue",
      analyzeLocation: "Analyser le Lieu",
      selectedLocation: "Lieu Sélectionné",
      coordinates: "Coordonnées",
      viewDetails: "Voir les Détails",
      downloadReport: "Télécharger PDF",
      save: "Enregistrer",
      cancel: "Annuler",
      runAnalysis: "Lancer la Simulation",
      status: "État Opérationnel",
      dataQuality: "Provenance des Données",
      simulatedLabel: "Scénario Simulé",
      observedLabel: "Données Observées",
    },
    auth: {
      createAccountTitle: "Créer un Compte Terra",
      createAccountSubtitle: "Rejoignez la plateforme scientifique d'intelligence environnementale et de durabilité",
      fullName: "Nom Complet",
      username: "Nom d'Utilisateur",
      email: "Adresse E-mail",
      password: "Mot de Passe",
      confirmPassword: "Confirmer le Mot de Passe",
      primaryRole: "Spécialisation Principale",
      hide: "Masquer",
      show: "Afficher",
      securityChecklist: "Exigences de Sécurité du Mot de Passe :",
      registerButton: "Compléter l'Inscription",
      registerSuccess: "Compte créé avec succès ! Veuillez vous connecter.",
      alreadyHaveAccount: "Vous avez déjà un compte ?",
      signInLink: "Connectez-vous ici",
      signInTitle: "Connexion à Terra Intelligence",
      signInSubtitle: "Accédez aux tableaux de bord et aux feuilles de route de vos projets",
      emailOrUser: "E-mail ou Nom d'Utilisateur",
      loginSuccess: "Authentification réussie",
      dontHaveAccount: "Vous n'avez pas de compte ?",
      registerLink: "Inscrivez-vous ici",
      passwordMismatch: "Les mots de passe ne correspondent pas",
      passwordLengthError: "Le mot de passe doit comporter au moins 8 caractères",
    },
    crops: {
      title: "Explorateur Mondial de Cultures et Base Agronomique",
      subtitle: "Analysez les paramètres agronomiques, les seuils thermiques et les besoins en eau pour plus de 40 cultures.",
      searchPlaceholder: "Rechercher une culture en français, anglais ou nom botanique...",
      allCategory: "Toutes les Catégories",
      category: "Catégorie",
      waterNeeds: "Besoins en Eau",
      soilPh: "Plage de pH du Sol",
      tempRange: "Température Optimale",
      growthDays: "Cycle de Croissance",
      suitability: "Score d'Aptitude",
      suitable: "Très Approprié",
      potentiallySuitable: "Marginalement Approprié",
      notSuitable: "Inadapté",
      whyExplanation: "Justification Scientifique et Agronomique",
      viewDetails: "Explorer le Profil Agronomique",
    },
    energy: {
      title: "Intelligence Énergétique Renouvelable",
      subtitle: "Production photovoltaïque physique, facteurs de charge éoliens et modélisation du stockage BESS.",
      landFootprint: "Emprise Foncière",
      solarTitle: "Performance Solaire Photovoltaïque",
      windTitle: "Évaluation du Potentiel Éolien",
      hybridTitle: "Micro-réseau Hybride et Stockage",
      annualYield: "Production Énergétique Annuelle",
      capacityFactor: "Facteur de Charge",
      paybackPeriod: "Période d'Amortissement Estimée",
      co2Avoided: "Carbone Évité Annuellement",
    },
    planner: {
      title: "Planificateur Terra — Centre de Décision",
      subtitle: "Synthèse décisionnelle intégrant agriculture, énergies renouvelables et aménagement durable.",
      step1: "1. Sélection du Lieu",
      step2: "2. Objectif Principal",
      step3: "3. Exigences du Projet",
      step4: "4. Analyse Multi-Moteurs",
      step5: "5. Plan Stratégique",
      step6: "6. Simulation Visuelle Interactive",
      step7: "7. Indicateurs de Performance",
      step8: "8. Sauvegarder et Exporter",
      generatePlan: "Générer le Plan Directeur",
      saveProject: "Enregistrer dans l'Espace Projets",
      exportPdf: "Exporter en PDF Exécutif",
    },
    projects: {
      title: "Espace Projets et Décisions",
      subtitle: "Gérez, simulez et suivez vos exploitations agricoles et parcs d'énergie propre.",
      newProject: "Nouveau Projet",
      status: "Statut du Projet",
      budget: "Budget Estimé",
      timeline: "Calendrier et Jalons",
      tasks: "Plan d'Action",
      createWizard: "Lancer l'Assistant de Projet",
    },
    modules: {
      environment: "Aperçu Environnemental",
      energy: "Énergie Renouvelable",
      agriculture: "Aptitude des Cultures",
      plantHealth: "Diagnostic Santé Végétale",
      irrigation: "Irrigation Intelligente FAO-56",
      water: "Ressources en Eau et Aridité",
      satellite: "Télédétection Satellitaire (NDVI)",
      climate: "Risque Climatique (GIEC AR6)",
      land: "Analyse des Terres et Topographie",
      digitalTwin: "Jumeau Numérique Environnemental",
      carbon: "Bilan Carbone et Atténuation",
      waste: "Circulaire Déchets-Ressources",
      market: "Indicateurs du Marché Agricole",
      sustainability: "Plan Directeur de Durabilité",
    },
    dashboard: {
      commandHub: "Centre de Commandement Environnemental",
      globalOverview: "Vue d’Ensemble Mondiale",
      climateClassification: "Classification Climatique du Site",
      launchPlanner: "Lancer le Planificateur Intelligent",
      annualMeanTemp: "Temp. Moyenne Annuelle",
      annualPrecipitation: "Précipitations Annuelles",
      solarIrradiance: "Irradiance Solaire (GHI)",
      meanWindVelocity: "Vitesse Moyenne du Vent",
      monthlyProfile: "Profil Climatologique Mensuel",
      monthlyProfileSub: "Saisonnalité du rayonnement solaire (GHI) et de la température moyenne",
      envQualityScore: "Score de Qualité Environnementale",
      envQualitySub: "Indice d’équilibre thermique et hydrologique multicritère",
      ecoResilience: "Éco-Résilience du Site",
      ecoResilienceSub: "Favorable au solaire PV et à l’irrigation de précision",
      elevation: "Élévation",
      soil: "Sol",
      modulesTitle: "Modules d’Intelligence et Suites de Diagnostic",
      viewAllModules: "Voir les 15 Modules",
    },
  },
  tr: {
    appName: "Terra Intelligence AI",
    tagline: "Yapay Zeka Destekli Küresel Çevre Zekası ve Sürdürülebilirlik Platformu",
    nav: {
      dashboard: "Kontrol Paneli",
      map: "Küresel Harita",
      modules: "Zeka Modülleri",
      crops: "Ürün Gezgini",
      planner: "Akıllı Planlayıcı",
      reports: "Raporlar",
      aiAssistant: "Terra Yapay Zeka",
      projects: "Projeler",
      settings: "Ayarlar",
      signIn: "Giriş Yap",
      signOut: "Çıkış Yap",
    },
    common: {
      loading: "Bilimsel veri setleri yükleniyor...",
      error: "Bir hata oluştu",
      analyzeLocation: "Konumu Analiz Et",
      selectedLocation: "Seçilen Konum",
      coordinates: "Koordinatlar",
      viewDetails: "Ayrıntıları Görüntüle",
      downloadReport: "PDF Raporu İndir",
      save: "Değişiklikleri Kaydet",
      cancel: "İptal",
      runAnalysis: "Simülasyonu Çalıştır",
      status: "Operasyonel Durum",
      dataQuality: "Veri Kaynağı ve Kalitesi",
      simulatedLabel: "Simüle Edilmiş Senaryo",
      observedLabel: "Gözlemlenen Veri",
    },
    auth: {
      createAccountTitle: "Terra Hesabı Oluştur",
      createAccountSubtitle: "Bilimsel çevre zekası ve sürdürülebilirlik platformuna katılın",
      fullName: "Tam İsim",
      username: "Kullanıcı Adı",
      email: "E-posta Adresi",
      password: "Şifre",
      confirmPassword: "Şifreyi Onayla",
      primaryRole: "Ana Uzmanlık Alanı",
      hide: "Gizle",
      show: "Göster",
      securityChecklist: "Şifre Güvenlik Gereksinimleri:",
      registerButton: "Kaydı Tamamla",
      registerSuccess: "Hesap başarıyla oluşturuldu! Lütfen giriş yapın.",
      alreadyHaveAccount: "Zaten bir hesabınız var mı?",
      signInLink: "Buradan giriş yapın",
      signInTitle: "Terra Intelligence Girişi",
      signInSubtitle: "Çevre panellerine, kayıtlı modellere ve proje yol haritalarına erişin",
      emailOrUser: "E-posta veya Kullanıcı Adı",
      loginSuccess: "Giriş başarılı",
      dontHaveAccount: "Hesabınız yok mu?",
      registerLink: "Buradan kaydolun",
      passwordMismatch: "Şifreler eşleşmiyor",
      passwordLengthError: "Şifre en az 8 karakter olmalıdır",
    },
    crops: {
      title: "Küresel Tarım Ürünleri Gezgini ve Agronomik Veritabanı",
      subtitle: "40'tan fazla küresel tarım ürünü için agronomik çevre parametrelerini, sıcaklık sınırlarını ve mevsimsel su ihtiyaçlarını inceleyin.",
      searchPlaceholder: "Ürün veya botanik adı arayın (örn. Buğday, Wheat, Zeytin, Mısır)...",
      allCategory: "Tüm Kategoriler",
      category: "Kategori",
      waterNeeds: "Su İhtiyacı",
      soilPh: "Toprak pH Aralığı",
      tempRange: "Optimum Sıcaklık",
      growthDays: "Gelişim Döngüsü",
      suitability: "Uygunluk Puanı",
      suitable: "Yüksek Derecede Uygun",
      potentiallySuitable: "Kısmen Uygun",
      notSuitable: "Uygun Değil",
      whyExplanation: "Bilimsel Agronomik Gerekçe",
      viewDetails: "Agronomik Profili İncele",
    },
    energy: {
      title: "Yenilenebilir Enerji Zekası",
      subtitle: "Fizik temelli güneş PV verimleri, rüzgar türbini kapasite faktörleri ve hibrit BESS depolama modellemesi.",
      landFootprint: "Arazi Alanı",
      solarTitle: "Güneş Fotovoltaik Performansı",
      windTitle: "Rüzgar Kaynağı Değerlendirmesi",
      hybridTitle: "Hibrit Mikroşebeke ve Depolama",
      annualYield: "Yıllık Enerji Üretimi",
      capacityFactor: "Kapasite Faktörü",
      paybackPeriod: "Tahmini Geri Ödeme Süresi",
      co2Avoided: "Yıllık Önlenen Karbon",
    },
    planner: {
      title: "Terra Akıllı Planlayıcı — Karar Merkezi",
      subtitle: "Tüm zeka motorlarını eyleme geçirilebilir bir tarım, temiz enerji ve arazi kullanım planında birleştirir.",
      step1: "1. Konum Belirle",
      step2: "2. Temel Hedefi Seç",
      step3: "3. Proje Gereksinimleri",
      step4: "4. Çoklu Motor Analizi",
      step5: "5. Kapsamlı Proje Planı",
      step6: "6. Etkileşimli Görsel Simülasyon",
      step7: "7. Performans Göstergeleri",
      step8: "8. Kaydet ve Raporu İndir",
      generatePlan: "Ana Planı Oluştur",
      saveProject: "Proje Alanına Kaydet",
      exportPdf: "Yönetici PDF'i Dışa Aktar",
    },
    projects: {
      title: "Projeler ve Karar Çalışma Alanı",
      subtitle: "Tarım arazilerini, güneş santrallerini ve ekolojik restorasyon projelerini yönetin ve simüle edin.",
      newProject: "Yeni Proje Oluştur",
      status: "Proje Durumu",
      budget: "Tahmini Bütçe",
      timeline: "Zaman Çizelgesi ve Aşamalar",
      tasks: "Eylem Maddeleri",
      createWizard: "Proje Sihirbazını Başlat",
    },
    modules: {
      environment: "Çevresel Genel Bakış",
      energy: "Yenilenebilir Enerji",
      agriculture: "Ürün Uygunluğu",
      plantHealth: "Bitki Sağlığı Teşhisi",
      irrigation: "Akıllı FAO-56 Sulama",
      water: "Su Kaynakları ve Kuraklık",
      satellite: "Uydu Uzaktan Algılama (NDVI)",
      climate: "İklim Riski (IPCC AR6)",
      land: "Arazi ve Topoğrafya Analizi",
      digitalTwin: "Çevresel Dijital İkiz",
      carbon: "Karbon Ayak İzi ve Azaltımı",
      waste: "Atıktan Kaynağa Döngüsellik",
      market: "Tarımsal Piyasa Göstergeleri",
      sustainability: "Sürdürülebilirlik Ana Planı",
    },
    dashboard: {
      commandHub: "Çevresel Zeka Komuta Merkezi",
      globalOverview: "Küresel Genel Bakış",
      climateClassification: "Konum İklim Sınıflandırması",
      launchPlanner: "Akıllı Karar Planlayıcıyı Başlat",
      annualMeanTemp: "Yıllık Ort. Sıcaklık",
      annualPrecipitation: "Yıllık Yağış",
      solarIrradiance: "Güneş Işınımı (GHI)",
      meanWindVelocity: "Ortalama Rüzgar Hızı",
      monthlyProfile: "Aylık İklim Profili",
      monthlyProfileSub: "Güneş radyasyonu (GHI) ve ortalama hava sıcaklığı mevsimselliği",
      envQualityScore: "Çevresel Kalite Puanı",
      envQualitySub: "Çok kriterli termal ve hidrolojik denge indeksi",
      ecoResilience: "Konum Eko-Dayanıklılığı",
      ecoResilienceSub: "Güneş PV ve Hassas Sulama için Elverişli",
      elevation: "Rakım",
      soil: "Toprak",
      modulesTitle: "Zeka Modülleri ve Tanı Paketleri",
      viewAllModules: "Tüm 15 Modülü Görüntüle",
    },
  },
  es: {
    appName: "Terra Intelligence AI",
    tagline: "Plataforma Global de Inteligencia Ambiental y Sostenibilidad Impulsada por IA",
    nav: {
      dashboard: "Panel de Control",
      map: "Mapa Global",
      modules: "Módulos de Inteligencia",
      crops: "Explorador de Cultivos",
      planner: "Planificador Inteligente",
      reports: "Informes",
      aiAssistant: "Terra IA",
      projects: "Proyectos",
      settings: "Configuración",
      signIn: "Iniciar Sesión",
      signOut: "Cerrar Sesión",
    },
    common: {
      loading: "Cargando datos científicos...",
      error: "Ocurrió un error inesperado",
      analyzeLocation: "Analizar Ubicación",
      selectedLocation: "Ubicación Seleccionada",
      coordinates: "Coordenadas",
      viewDetails: "Ver Detalles",
      downloadReport: "Descargar PDF",
      save: "Guardar Cambios",
      cancel: "Cancelar",
      runAnalysis: "Ejecutar Simulación",
      status: "Estado Operativo",
      dataQuality: "Procedencia de Datos",
      simulatedLabel: "Escenario Simulado",
      observedLabel: "Datos Observados",
    },
    auth: {
      createAccountTitle: "Crear Cuenta en Terra",
      createAccountSubtitle: "Únase a la plataforma científica de inteligencia ambiental y sostenibilidad",
      fullName: "Nombre Completo",
      username: "Nombre de Usuario",
      email: "Correo Electrónico",
      password: "Contraseña",
      confirmPassword: "Confirmar Contraseña",
      primaryRole: "Especialización Principal",
      hide: "Ocultar",
      show: "Mostrar",
      securityChecklist: "Requisitos de Seguridad de la Contraseña:",
      registerButton: "Completar Registro",
      registerSuccess: "¡Cuenta creada exitosamente! Inicie sesión.",
      alreadyHaveAccount: "¿Ya tiene una cuenta verificada?",
      signInLink: "Inicie sesión aquí",
      signInTitle: "Iniciar Sesión en Terra Intelligence",
      signInSubtitle: "Acceda a paneles ambientales y hojas de ruta de proyectos guardados",
      emailOrUser: "Correo Electrónico o Usuario",
      loginSuccess: "Autenticación exitosa",
      dontHaveAccount: "¿No tiene una cuenta?",
      registerLink: "Regístrese aquí",
      passwordMismatch: "Las contraseñas no coinciden",
      passwordLengthError: "La contraseña debe tener al menos 8 caracteres",
    },
    crops: {
      title: "Explorador Global de Cultivos y Base Agronómica",
      subtitle: "Examine parámetros ambientales, límites térmicos y requerimientos hídricos para más de 40 cultivos globales.",
      searchPlaceholder: "Buscar cultivo por nombre en español, inglés o botánico...",
      allCategory: "Todas las Categorías",
      category: "Categoría",
      waterNeeds: "Demanda Hídrica",
      soilPh: "Rango de pH del Suelo",
      tempRange: "Temperatura Óptima",
      growthDays: "Ciclo de Crecimiento",
      suitability: "Puntuación de Aptitud",
      suitable: "Altamente Apto",
      potentiallySuitable: "Marginalmente Apto",
      notSuitable: "No Apto",
      whyExplanation: "Fundamento Científico y Agronómico",
      viewDetails: "Explorar Perfil Agronómico",
    },
    energy: {
      title: "Inteligencia de Energía Renovable",
      subtitle: "Rendimientos solares fotovoltaicos, factores de capacidad eólica y almacenamiento híbrido BESS.",
      landFootprint: "Superficie de Terreno",
      solarTitle: "Rendimiento Solar Fotovoltaico",
      windTitle: "Evaluación de Recursos Eólicos",
      hybridTitle: "Microrred Híbrida y Almacenamiento",
      annualYield: "Generación Anual de Energía",
      capacityFactor: "Factor de Capacidad",
      paybackPeriod: "Periodo de Retorno Estimado",
      co2Avoided: "Carbono Anual Evitado",
    },
    planner: {
      title: "Planificador Inteligente Terra — Centro de Decisiones",
      subtitle: "Sintetiza inteligencia agronómica, energía limpia y uso del suelo en un plan de acción integral.",
      step1: "1. Seleccionar Ubicación",
      step2: "2. Objetivo Principal",
      step3: "3. Requisitos del Proyecto",
      step4: "4. Análisis Multi-Motor",
      step5: "5. Plan Integral",
      step6: "6. Simulación Visual Interactiva",
      step7: "7. Indicadores de Rendimiento",
      step8: "8. Guardar y Exportar Informe",
      generatePlan: "Generar Plan Maestro",
      saveProject: "Guardar en Proyectos",
      exportPdf: "Exportar Informe Ejecutivo PDF",
    },
    projects: {
      title: "Espacio de Proyectos y Decisiones",
      subtitle: "Gestione, simule y supervise explotaciones agrícolas, parques solares y restauración ambiental.",
      newProject: "Crear Nuevo Proyecto",
      status: "Estado del Proyecto",
      budget: "Presupuesto Estimado",
      timeline: "Cronograma e Hitos",
      tasks: "Plan de Acción",
      createWizard: "Iniciar Asistente de Proyecto",
    },
    modules: {
      environment: "Panorama Ambiental",
      energy: "Energía Renovable",
      agriculture: "Aptitud de Cultivos",
      plantHealth: "Diagnóstico de Salud Vegetal",
      irrigation: "Riego Inteligente FAO-56",
      water: "Recursos Hídricos y Sequía",
      satellite: "Teledetección Satelital (NDVI)",
      climate: "Riesgo Climático (IPCC AR6)",
      land: "Análisis de Suelo y Topografía",
      digitalTwin: "Gemelo Digital Ambiental",
      carbon: "Huella de Carbono y Mitigación",
      waste: "Circularidad de Residuos a Recursos",
      market: "Indicadores del Mercado Agrícola",
      sustainability: "Plan Maestro de Sostenibilidad",
    },
    dashboard: {
      commandHub: "Centro de Comando de Inteligencia Ambiental",
      globalOverview: "Resumen Global",
      climateClassification: "Clasificación Climática del Sitio",
      launchPlanner: "Abrir Planificador Inteligente",
      annualMeanTemp: "Temp. Media Anual",
      annualPrecipitation: "Precipitación Anual",
      solarIrradiance: "Irradiancia Solar (GHI)",
      meanWindVelocity: "Velocidad Media del Viento",
      monthlyProfile: "Perfil Climatológico Mensual",
      monthlyProfileSub: "Estacionalidad de radiación solar (GHI) y temperatura media",
      envQualityScore: "Índice de Calidad Ambiental",
      envQualitySub: "Índice multicriterio de balance térmico e hidrológico",
      ecoResilience: "Eco-Resiliencia del Sitio",
      ecoResilienceSub: "Favorable para Solar FV y Riego de Precisión",
      elevation: "Elevación",
      soil: "Suelo",
      modulesTitle: "Módulos de Inteligencia y Diagnóstico",
      viewAllModules: "Ver los 15 Módulos",
    },
  },
  de: {
    appName: "Terra Intelligence AI",
    tagline: "Globale KI-gestützte Plattform für Umweltintelligenz und Nachhaltigkeit",
    nav: {
      dashboard: "Dashboard",
      map: "Weltkarte",
      modules: "Intelligenzmodule",
      crops: "Pflanzen-Explorer",
      planner: "Intelligenter Planer",
      reports: "Berichte",
      aiAssistant: "Terra KI",
      projects: "Projekte",
      settings: "Einstellungen",
      signIn: "Anmelden",
      signOut: "Abmelden",
    },
    common: {
      loading: "Wissenschaftliche Datensätze werden geladen...",
      error: "Ein Fehler ist aufgetreten",
      analyzeLocation: "Standort Analysieren",
      selectedLocation: "Ausgewählter Standort",
      coordinates: "Koordinaten",
      viewDetails: "Details Anzeigen",
      downloadReport: "PDF Herunterladen",
      save: "Speichern",
      cancel: "Abbrechen",
      runAnalysis: "Simulation Starten",
      status: "Betriebsstatus",
      dataQuality: "Datenherkunft",
      simulatedLabel: "Simuliertes Szenario",
      observedLabel: "Beobachtete Daten",
    },
    auth: {
      createAccountTitle: "Terra-Konto Erstellen",
      createAccountSubtitle: "Treten Sie der wissenschaftlichen Umweltintelligenz-Plattform bei",
      fullName: "Vollständiger Name",
      username: "Benutzername",
      email: "E-Mail-Adresse",
      password: "Passwort",
      confirmPassword: "Passwort Bestätigen",
      primaryRole: "Fachrichtung",
      hide: "Ausblenden",
      show: "Anzeigen",
      securityChecklist: "Passwort-Sicherheitsanforderungen:",
      registerButton: "Registrierung Abschließen",
      registerSuccess: "Konto erfolgreich erstellt! Bitte melden Sie sich an.",
      alreadyHaveAccount: "Haben Sie bereits ein verifiziertes Konto?",
      signInLink: "Hier anmelden",
      signInTitle: "Anmeldung bei Terra Intelligence",
      signInSubtitle: "Zugriff auf Umwelt-Dashboards und gespeicherte Projektpläne",
      emailOrUser: "E-Mail oder Benutzername",
      loginSuccess: "Authentifizierung erfolgreich",
      dontHaveAccount: "Noch kein Konto?",
      registerLink: "Hier registrieren",
      passwordMismatch: "Passwörter stimmen nicht überein",
      passwordLengthError: "Passwort muss mindestens 8 Zeichen lang sein",
    },
    crops: {
      title: "Globaler Pflanzen-Explorer & Agrardatenbank",
      subtitle: "Analysieren Sie agronomische Parameter, Temperaturgrenzen und Wasserbedarf für über 40 Nutzpflanzen.",
      searchPlaceholder: "Pflanze oder botanischen Namen suchen...",
      allCategory: "Alle Kategorien",
      category: "Kategorie",
      waterNeeds: "Wasserbedarf",
      soilPh: "Boden-pH-Bereich",
      tempRange: "Optimale Temperatur",
      growthDays: "Wachstumszyklus",
      suitability: "Eignungsbewertung",
      suitable: "Sehr Gut Geeignet",
      potentiallySuitable: "Bedingt Geeignet",
      notSuitable: "Ungeeignet",
      whyExplanation: "Wissenschaftliche Agrar-Begründung",
      viewDetails: "Agrarprofil Erkunden",
    },
    energy: {
      title: "Intelligenz für Erneuerbare Energien",
      subtitle: "Physikalische Solar-PV-Erträge, Windkraft-Kapazitätsfaktoren und hybride Batteriespeicher-Modellierung.",
      landFootprint: "Flächenbedarf",
      solarTitle: "Solar-Photovoltaik-Leistung",
      windTitle: "Windressourcen-Bewertung",
      hybridTitle: "Hybrides Mikronetz & Speicher",
      annualYield: "Jährliche Energieerzeugung",
      capacityFactor: "Kapazitätsfaktor",
      paybackPeriod: "Geschätzte Amortisationszeit",
      co2Avoided: "Jährlich Vermiedenes CO2",
    },
    planner: {
      title: "Terra Smart Planner — Entscheidungszentrum",
      subtitle: "Kombiniert Landwirtschaft, saubere Energie und Landnutzung in einem umsetzbaren Masterplan.",
      step1: "1. Standort Wählen",
      step2: "2. Hauptziel Definieren",
      step3: "3. Projektanforderungen",
      step4: "4. Multi-Engine-Analyse",
      step5: "5. Umfassender Plan",
      step6: "6. Interaktive Simulation",
      step7: "7. Leistungs-Dashboard",
      step8: "8. Speichern & PDF-Export",
      generatePlan: "Masterplan Erstellen",
      saveProject: "In Projekten Speichern",
      exportPdf: "Exekutiv-PDF Exportieren",
    },
    projects: {
      title: "Projekt- & Entscheidungs-Workspace",
      subtitle: "Verwalten und simulieren Sie landwirtschaftliche Entwicklungen und Solarfarmen.",
      newProject: "Neues Projekt Erstellen",
      status: "Projektstatus",
      budget: "Geschätztes Budget",
      timeline: "Zeitplan & Meilensteine",
      tasks: "Aufgaben",
      createWizard: "Projektassistent Starten",
    },
    modules: {
      environment: "Umweltübersicht",
      energy: "Erneuerbare Energie",
      agriculture: "Pflanzeneignung",
      plantHealth: "Pflanzengesundheits-Diagnose",
      irrigation: "Smarte FAO-56 Bewässerung",
      water: "Wasserressourcen & Dürre",
      satellite: "Satelliten-Fernerkundung (NDVI)",
      climate: "Klimarisiko (IPCC AR6)",
      land: "Boden- & Topographie-Analyse",
      digitalTwin: "Umwelt-Digitaler-Zwilling",
      carbon: "CO2-Fußabdruck & Minderung",
      waste: "Abfall-zu-Ressource Kreislauf",
      market: "Agrarmarkt-Indikatoren",
      sustainability: "Nachhaltigkeits-Masterplan",
    },
    dashboard: {
      commandHub: "Kommandozentrale für Umweltintelligenz",
      globalOverview: "Globale Übersicht",
      climateClassification: "Klimaklassifikation des Standorts",
      launchPlanner: "Intelligenten Planer starten",
      annualMeanTemp: "Jahresmitteltemperatur",
      annualPrecipitation: "Jahresniederschlag",
      solarIrradiance: "Sonneneinstrahlung (GHI)",
      meanWindVelocity: "Mittlere Windgeschwindigkeit",
      monthlyProfile: "Monatliches Klimaprofil",
      monthlyProfileSub: "Saisonalität von Globalstrahlung (GHI) und Lufttemperatur",
      envQualityScore: "Umweltqualitäts-Score",
      envQualitySub: "Multikriterieller Thermo- und Wasserhaushaltsindex",
      ecoResilience: "Standort-Öko-Resilienz",
      ecoResilienceSub: "Günstig für Solar-PV & Präzisionsbewässerung",
      elevation: "Höhenlage",
      soil: "Boden",
      modulesTitle: "Intelligenzmodule & Diagnosesuiten",
      viewAllModules: "Alle 15 Module anzeigen",
    },
  },
  zh: {
    appName: "Terra Intelligence AI",
    tagline: "全球人工智能驱动的环境智能与可持续决策平台",
    nav: {
      dashboard: "仪表盘",
      map: "全球地图",
      modules: "智能分析模块",
      crops: "作物资源库",
      planner: "智能规划中心",
      reports: "评估报告",
      aiAssistant: "Terra 人工智能",
      projects: "项目工作区",
      settings: "系统设置",
      signIn: "登录系统",
      signOut: "退出登录",
    },
    common: {
      loading: "正在加载科学数据集...",
      error: "发生意外错误",
      analyzeLocation: "分析当前位置",
      selectedLocation: "已选位置",
      coordinates: "地理坐标",
      viewDetails: "查看详细数据",
      downloadReport: "下载 PDF 报告",
      save: "保存更改",
      cancel: "取消操作",
      runAnalysis: "执行仿真模拟",
      status: "运行状态",
      dataQuality: "数据真实度与来源",
      simulatedLabel: "模拟情景",
      observedLabel: "实际观测数据",
    },
    auth: {
      createAccountTitle: "创建 Terra 账号",
      createAccountSubtitle: "加入全球科学环境智能与农业可持续决策平台",
      fullName: "真实姓名",
      username: "用户名",
      email: "电子邮箱",
      password: "登录密码",
      confirmPassword: "确认密码",
      primaryRole: "主要专业领域",
      hide: "隐藏",
      show: "显示",
      securityChecklist: "密码安全要求：",
      registerButton: "完成注册",
      registerSuccess: "账号创建成功！请登录。",
      alreadyHaveAccount: "已有账号？",
      signInLink: "立即登录",
      signInTitle: "登录 Terra Intelligence",
      signInSubtitle: "访问环境分析面板、保存的模型与可持续规划图",
      emailOrUser: "邮箱或用户名",
      loginSuccess: "身份验证成功",
      dontHaveAccount: "还没有账号？",
      registerLink: "立即注册",
      passwordMismatch: "两次输入的密码不一致",
      passwordLengthError: "密码长度至少需要8个字符",
    },
    crops: {
      title: "全球作物资源库与农学环境数据库",
      subtitle: "检索40多种全球大宗及经济作物的农学环境阈值、适宜积温与季节性需水量。",
      searchPlaceholder: "搜索作物的中文、英文或学名（如：水稻、小麦、Wheat、玉米）...",
      allCategory: "全部作物分类",
      category: "作物分类",
      waterNeeds: "需水量",
      soilPh: "适宜土壤 pH 值",
      tempRange: "最适宜温度",
      growthDays: "生长周期（天）",
      suitability: "适宜度评分",
      suitable: "高度适宜",
      potentiallySuitable: "边缘适宜",
      notSuitable: "不适宜",
      whyExplanation: "农学科学原理与判定说明",
      viewDetails: "查看完整农学档案",
    },
    energy: {
      title: "可再生清洁能源智能",
      subtitle: "基于严谨物理学的光伏发电量计算、风机容量因数及光储混合微电网仿真。",
      landFootprint: "可用土地面积",
      solarTitle: "太阳能光伏发电性能",
      windTitle: "风能资源潜力评估",
      hybridTitle: "光储混合系统与微电网",
      annualYield: "年发电总量",
      capacityFactor: "容量因数",
      paybackPeriod: "投资回报回收周期",
      co2Avoided: "年减少碳排放量",
    },
    planner: {
      title: "Terra 智能规划师 — 决策中心",
      subtitle: "综合农学、清洁能源和土地利用智能，生成落地实施的可持续总规划方案。",
      step1: "1. 选定地理区位",
      step2: "2. 确立主要建设目标",
      step3: "3. 填报项目参数",
      step4: "4. 多引擎科学研判",
      step5: "5. 综合总规划方案",
      step6: "6. 交互式立体模拟",
      step7: "7. 经济与生态绩效看板",
      step8: "8. 保存并导出执行报告",
      generatePlan: "生成整体规划方案",
      saveProject: "保存到项目工作区",
      exportPdf: "导出执行版 PDF 报告",
    },
    projects: {
      title: "项目管理与决策工作区",
      subtitle: "管理、仿真和跟踪现代化农场、光伏电站与生态修复项目。",
      newProject: "新建项目",
      status: "项目阶段",
      budget: "预估投资预算",
      timeline: "推进里程碑与周期",
      tasks: "行动任务项",
      createWizard: "启动项目创建向导",
    },
    modules: {
      environment: "综合环境概览",
      energy: "可再生能源",
      agriculture: "作物适宜性评价",
      plantHealth: "植株健康视觉诊断",
      irrigation: "FAO-56 智慧灌溉",
      water: "水资源承载与干旱",
      satellite: "卫星遥感监测 (NDVI)",
      climate: "气候风险预警 (IPCC)",
      land: "地貌与地形测绘",
      digitalTwin: "生态环境数字孪生",
      carbon: "碳足迹与碳减排",
      waste: "农林废弃物资源化",
      market: "农产品大宗市场参考",
      sustainability: "综合可持续总规划",
    },
    dashboard: {
      commandHub: "环境智能指挥中心",
      globalOverview: "全球概览",
      climateClassification: "站点气候分类",
      launchPlanner: "启动智能决策规划器",
      annualMeanTemp: "年平均气温",
      annualPrecipitation: "年降水量",
      solarIrradiance: "太阳总辐射 (GHI)",
      meanWindVelocity: "年均风速",
      monthlyProfile: "逐月气候特征曲线",
      monthlyProfileSub: "太阳总辐射 (GHI) 与平均气温季节变化",
      envQualityScore: "环境质量综合评分",
      envQualitySub: "多准则水热平衡评估指数",
      ecoResilience: "区域生态韧性",
      ecoResilienceSub: "适宜光伏发电与精准节水灌溉",
      elevation: "海拔高度",
      soil: "土壤",
      modulesTitle: "智能分析与诊断模块",
      viewAllModules: "查看全部 15 个模块",
    },
  },
  pt: {
    appName: "Terra Intelligence AI",
    tagline: "Plataforma Global de Inteligência Ambiental e Sustentabilidade com IA",
    nav: {
      dashboard: "Painel",
      map: "Mapa Global",
      modules: "Módulos de Inteligência",
      crops: "Explorador de Culturas",
      planner: "Planejador Inteligente",
      reports: "Relatórios",
      aiAssistant: "Terra IA",
      projects: "Projetos",
      settings: "Configurações",
      signIn: "Entrar",
      signOut: "Sair",
    },
    common: {
      loading: "Carregando dados científicos...",
      error: "Ocorreu um erro",
      analyzeLocation: "Analisar Local",
      selectedLocation: "Local Selecionado",
      coordinates: "Coordenadas",
      viewDetails: "Ver Detalhes",
      downloadReport: "Baixar PDF",
      save: "Salvar",
      cancel: "Cancelar",
      runAnalysis: "Executar Simulação",
      status: "Status Operacional",
      dataQuality: "Origem dos Dados",
      simulatedLabel: "Cenário Simulado",
      observedLabel: "Dados Observados",
    },
    auth: {
      createAccountTitle: "Criar Conta no Terra",
      createAccountSubtitle: "Junte-se à plataforma científica de inteligência ambiental e sustentabilidade",
      fullName: "Nome Completo",
      username: "Nome de Usuário",
      email: "Endereço de E-mail",
      password: "Senha",
      confirmPassword: "Confirmar Senha",
      primaryRole: "Especialização Principal",
      hide: "Ocultar",
      show: "Mostrar",
      securityChecklist: "Requisitos de Segurança da Senha:",
      registerButton: "Concluir Cadastro",
      registerSuccess: "Conta criada com sucesso! Faça login.",
      alreadyHaveAccount: "Já possui uma conta?",
      signInLink: "Entre aqui",
      signInTitle: "Entrar no Terra Intelligence",
      signInSubtitle: "Acesse painéis ambientais e mapas de projetos salvos",
      emailOrUser: "E-mail ou Usuário",
      loginSuccess: "Autenticação bem-sucedida",
      dontHaveAccount: "Não tem uma conta?",
      registerLink: "Cadastre-se aqui",
      passwordMismatch: "As senhas não coincidem",
      passwordLengthError: "A senha deve ter no mínimo 8 caracteres",
    },
    crops: {
      title: "Explorador Global de Culturas e Base Agronômica",
      subtitle: "Analise parâmetros agronômicos, limites térmicos e demandas hídricas para mais de 40 culturas.",
      searchPlaceholder: "Buscar cultura pelo nome em português, inglês ou botânico...",
      allCategory: "Todas as Categorias",
      category: "Categoria",
      waterNeeds: "Demanda Hídrica",
      soilPh: "Faixa de pH do Solo",
      tempRange: "Temperatura Ótima",
      growthDays: "Ciclo de Crescimento",
      suitability: "Pontuação de Aptidão",
      suitable: "Altamente Apto",
      potentiallySuitable: "Marginalmente Apto",
      notSuitable: "Inapto",
      whyExplanation: "Justificativa Científica e Agronômica",
      viewDetails: "Explorar Perfil Agronômico",
    },
    energy: {
      title: "Inteligência de Energia Renovável",
      subtitle: "Geração solar fotovoltaica, fatores de capacidade eólica e armazenamento híbrido com baterias BESS.",
      landFootprint: "Área de Terreno",
      solarTitle: "Desempenho Solar Fotovoltaico",
      windTitle: "Avaliação do Potencial Eólico",
      hybridTitle: "Microrrede Híbrida e Armazenamento",
      annualYield: "Produção Anual de Energia",
      capacityFactor: "Fator de Capacidade",
      paybackPeriod: "Tempo de Retorno Estimado",
      co2Avoided: "Carbono Anual Evitado",
    },
    planner: {
      title: "Planejador Inteligente Terra — Centro de Decisões",
      subtitle: "Sintetiza agricultura, energia limpa e uso da terra em um plano de ação completo.",
      step1: "1. Selecionar Local",
      step2: "2. Objetivo Principal",
      step3: "3. Requisitos do Projeto",
      step4: "4. Análise Multi-Motores",
      step5: "5. Plano Completo",
      step6: "6. Simulação Visual Interativa",
      step7: "7. Indicadores de Desempenho",
      step8: "8. Salvar e Exportar",
      generatePlan: "Gerar Plano Diretor",
      saveProject: "Salvar na Área de Projetos",
      exportPdf: "Exportar PDF Executivo",
    },
    projects: {
      title: "Espaço de Projetos e Decisões",
      subtitle: "Gerencie, simule e monitore fazendas, usinas solares e recuperação ambiental.",
      newProject: "Criar Novo Projeto",
      status: "Status do Projeto",
      budget: "Orçamento Estimado",
      timeline: "Cronograma e Marcos",
      tasks: "Itens de Ação",
      createWizard: "Iniciar Assistente de Projeto",
    },
    modules: {
      environment: "Visão Ambiental Geral",
      energy: "Energia Renovável",
      agriculture: "Aptidão de Culturas",
      plantHealth: "Diagnóstico de Saúde Vegetal",
      irrigation: "Irrigação Inteligente FAO-56",
      water: "Recursos Hídricos e Seca",
      satellite: "Sensoriamento Remoto (NDVI)",
      climate: "Risco Climático (IPCC AR6)",
      land: "Análise de Solo e Topografia",
      digitalTwin: "Gêmeo Digital Ambiental",
      carbon: "Pegada de Carbono e Mitigação",
      waste: "Circularidade de Resíduos em Recursos",
      market: "Indicadores do Mercado Agrícola",
      sustainability: "Plano Diretor de Sustentabilidade",
    },
    dashboard: {
      commandHub: "Centro de Comando de Inteligência Ambiental",
      globalOverview: "Visão Geral Global",
      climateClassification: "Classificação Climática do Local",
      launchPlanner: "Abrir Planejador Inteligente",
      annualMeanTemp: "Temp. Média Anual",
      annualPrecipitation: "Precipitação Anual",
      solarIrradiance: "Irradiância Solar (GHI)",
      meanWindVelocity: "Velocidade Média do Vento",
      monthlyProfile: "Perfil Climatológico Mensal",
      monthlyProfileSub: "Sazonalidade da radiação solar (GHI) e temperatura média",
      envQualityScore: "Índice de Qualidade Ambiental",
      envQualitySub: "Índice multicritério de equilíbrio térmico e hidrológico",
      ecoResilience: "Ecorresiliência do Local",
      ecoResilienceSub: "Favorável para Solar FV e Irrigação de Precisão",
      elevation: "Elevação",
      soil: "Solo",
      modulesTitle: "Módulos de Inteligência e Diagnóstico",
      viewAllModules: "Ver Todos os 15 Módulos",
    },
  },
  hi: {
    appName: "टेरा इंटेलिजेंस एआई",
    tagline: "वैश्विक एआई-संचालित पर्यावरण बुद्धिमत्ता और स्थिरता मंच",
    nav: {
      dashboard: "डैशबोर्ड",
      map: "वैश्विक मानचित्र",
      modules: "खुफिया मॉड्यूल",
      crops: "फसल अन्वेषक",
      planner: "स्मार्ट योजनाकार",
      reports: "रिपोर्ट्स",
      aiAssistant: "टेरा एआई",
      projects: "परियोजनाएं",
      settings: "सेटिंग्स",
      signIn: "साइन इन",
      signOut: "साइन आउट",
    },
    common: {
      loading: "वैज्ञानिक डेटासेट लोड हो रहे हैं...",
      error: "एक त्रुटि उत्पन्न हुई",
      analyzeLocation: "स्थान का विश्लेषण करें",
      selectedLocation: "चयनित स्थान",
      coordinates: "भौगोलिक निर्देशांक",
      viewDetails: "विवरण देखें",
      downloadReport: "पीडीएफ रिपोर्ट डाउनलोड करें",
      save: "परिवर्तन सहेजें",
      cancel: "रद्द करें",
      runAnalysis: "सिमुलेशन चलाएं",
      status: "परिचालन स्थिति",
      dataQuality: "डेटा स्रोत और गुणवत्ता",
      simulatedLabel: "सिम्युलेटेड परिदृश्य",
      observedLabel: "अवलोकित डेटा",
    },
    auth: {
      createAccountTitle: "टेरा खाता बनाएं",
      createAccountSubtitle: "वैज्ञानिक पर्यावरण और कृषि स्थिरता मंच से जुड़ें",
      fullName: "पूरा नाम",
      username: "उपयोगकर्ता नाम",
      email: "ईमेल पता",
      password: "पासवर्ड",
      confirmPassword: "पासवर्ड की पुष्टि करें",
      primaryRole: "मुख्य विशेषज्ञता",
      hide: "छिपाएं",
      show: "दिखाएं",
      securityChecklist: "पासवर्ड सुरक्षा आवश्यकताएं:",
      registerButton: "पंजीकरण पूरा करें",
      registerSuccess: "खाता सफलतापूर्वक बन गया! कृपया साइन इन करें।",
      alreadyHaveAccount: "क्या आपके पास पहले से खाता है?",
      signInLink: "यहाँ साइन इन करें",
      signInTitle: "टेरा इंटेलिजेंस में साइन इन करें",
      signInSubtitle: "पर्यावरण डैशबोर्ड और सहेजी गई परियोजनाओं तक पहुंचें",
      emailOrUser: "ईमेल या उपयोगकर्ता नाम",
      loginSuccess: "सत्यापन सफल",
      dontHaveAccount: "खाता नहीं है?",
      registerLink: "यहाँ पंजीकरण करें",
      passwordMismatch: "पासवर्ड मेल नहीं खाते",
      passwordLengthError: "पासवर्ड कम से कम 8 वर्णों का होना चाहिए",
    },
    crops: {
      title: "वैश्विक फसल अन्वेषक और कृषि डेटाबेस",
      subtitle: "40 से अधिक वैश्विक फसलों के लिए पर्यावरण मानकों, तापमान सीमाओं और जल आवश्यकताओं की जांच करें।",
      searchPlaceholder: "फसल का नाम हिंदी या अंग्रेजी में खोजें (उदा. गेहूं, Wheat, चावल, धान)...",
      allCategory: "सभी श्रेणियां",
      category: "फसल श्रेणी",
      waterNeeds: "जल आवश्यकता",
      soilPh: "मिट्टी का पीएच दायरा",
      tempRange: "इष्टतम तापमान",
      growthDays: "विकास चक्र (दिन)",
      suitability: "उपयुक्तता स्कोर",
      suitable: "अत्यधिक उपयुक्त",
      potentiallySuitable: "आंशिक रूप से उपयुक्त",
      notSuitable: "अनुपयुक्त",
      whyExplanation: "वैज्ञानिक कृषि औचित्य",
      viewDetails: "कृषि प्रोफाइल देखें",
    },
    energy: {
      title: "नवीकरणीय ऊर्जा बुद्धिमत्ता",
      subtitle: "सौर पीवी ऊर्जा उत्पादन, पवन टरबाइन क्षमता और हाइब्रिड बीईएसएस बैटरी भंडारण मॉडलिंग।",
      landFootprint: "भूमि क्षेत्र",
      solarTitle: "सौर फोटोवोल्टिक प्रदर्शन",
      windTitle: "पवन संसाधन मूल्यांकन",
      hybridTitle: "हाइब्रिड माइक्रोग्रिड और भंडारण",
      annualYield: "वार्षिक ऊर्जा उत्पादन",
      capacityFactor: "क्षमता गुणक",
      paybackPeriod: "अनुमानित वापसी अवधि",
      co2Avoided: "वार्षिक बचा हुआ कार्बन",
    },
    planner: {
      title: "टेरा स्मार्ट योजनाकार — निर्णय केंद्र",
      subtitle: "कृषि, स्वच्छ ऊर्जा और भूमि उपयोग को एक व्यावहारिक कार्य योजना में संश्लेषित करता है।",
      step1: "1. स्थान चुनें",
      step2: "2. मुख्य लक्ष्य तय करें",
      step3: "3. परियोजना आवश्यकताएं",
      step4: "4. बहु-इंजन विश्लेषण",
      step5: "5. व्यापक योजना",
      step6: "6. दृश्य इंटरैक्टिव सिमुलेशन",
      step7: "7. प्रदर्शन डैशबोर्ड",
      step8: "8. सहेजें और निर्यात करें",
      generatePlan: "मास्टर प्लान बनाएं",
      saveProject: "परियोजनाओं में सहेजें",
      exportPdf: "कार्यकारी पीडीएफ निर्यात करें",
    },
    projects: {
      title: "परियोजनाएं और निर्णय कार्यक्षेत्र",
      subtitle: "कृषि विकास, सौर ऊर्जा संयंत्रों और पारिस्थितिकी बहाली की निगरानी करें।",
      newProject: "नई परियोजना बनाएं",
      status: "परियोजना स्थिति",
      budget: "अनुमानित बजट",
      timeline: "समयरेखा और मील के पत्थर",
      tasks: "कार्य सूची",
      createWizard: "परियोजना विज़ार्ड प्रारंभ करें",
    },
    modules: {
      environment: "पर्यावरण अवलोकन",
      energy: "नवीकरणीय ऊर्जा",
      agriculture: "फसल उपयुक्तता",
      plantHealth: "पौध स्वास्थ्य निदान",
      irrigation: "स्मार्ट एफएओ-56 सिंचाई",
      water: "जल संसाधन और सूखा",
      satellite: "उपग्रह रिमोट सेंसिंग (NDVI)",
      climate: "जलवायु जोखिम (IPCC)",
      land: "भूमि और स्थलाकृति विश्लेषण",
      digitalTwin: "पर्यावरण डिजिटल ट्विन",
      carbon: "कार्बन पदचिह्न और न्यूनीकरण",
      waste: "अपशिष्ट से संसाधन चक्र",
      market: "कृषि बाजार संकेतक",
      sustainability: "मास्टर स्थिरता योजना",
    },
  },
};

function isPlainObject(item: unknown): item is Record<string, any> {
  return Boolean(item) && typeof item === "object" && !Array.isArray(item);
}

function deepMerge(target: Record<string, any>, source: Record<string, any>): Record<string, any> {
  const output: Record<string, any> = { ...target };
  if (isPlainObject(target) && isPlainObject(source)) {
    for (const key of Object.keys(source)) {
      if (isPlainObject(source[key])) {
        output[key] = key in target ? deepMerge(target[key], source[key]) : source[key];
      } else {
        output[key] = source[key];
      }
    }
  }
  return output;
}

export function getTranslation(
  lang: string = "en"
): TranslationDictionary & ExtraTranslations & JudgeAndAuditTranslations & TelemetryAndVisionTranslations & OnboardingAndBrandTranslations & SimplifiedUxTranslations & RoleWorkspacesTranslations & ProjectBuilderTranslations & InnovationBundle {
  const baseMod = MODULE_TRANSLATIONS.en;
  const langMod = MODULE_TRANSLATIONS[lang] || baseMod;
  const baseShell = SHELL_AND_HOME_TRANSLATIONS.en;
  const langShell = SHELL_AND_HOME_TRANSLATIONS[lang] || baseShell;
  const basePages = PAGES_TRANSLATIONS.en;
  const langPages = PAGES_TRANSLATIONS[lang] || basePages;
  const baseExtra = EXTRA_TRANSLATIONS.en;
  const langExtra = EXTRA_TRANSLATIONS[lang] || baseExtra;
  const baseJudge = JUDGE_AND_AUDIT_TRANSLATIONS.en;
  const langJudge = JUDGE_AND_AUDIT_TRANSLATIONS[lang] || baseJudge;
  const baseTv = TELEMETRY_AND_VISION_TRANSLATIONS.en;
  const langTv = TELEMETRY_AND_VISION_TRANSLATIONS[lang] || baseTv;
  const baseOnb = ONBOARDING_AND_BRAND_TRANSLATIONS.en;
  const langOnb = ONBOARDING_AND_BRAND_TRANSLATIONS[lang] || baseOnb;
  const baseSim = SIMPLIFIED_UX_TRANSLATIONS.en;
  const langSim = SIMPLIFIED_UX_TRANSLATIONS[lang] || baseSim;
  const baseRw = ROLE_WORKSPACES_TRANSLATIONS.en;
  const langRw = ROLE_WORKSPACES_TRANSLATIONS[lang] || baseRw;
  const basePb = PROJECT_BUILDER_TRANSLATIONS.en;
  const langPb = PROJECT_BUILDER_TRANSLATIONS[lang] || basePb;
  const baseInn = INNOVATIONS_TRANSLATIONS.en;
  const langInn = INNOVATIONS_TRANSLATIONS[lang] || baseInn;
  const chosen = translations[lang];
  const merged = !chosen || lang === "en" ? translations.en : deepMerge(translations.en, chosen);
  return {
    ...merged,
    satelliteModule: langMod.satelliteModule || baseMod.satelliteModule,
    climateModule: langMod.climateModule || baseMod.climateModule,
    environmentModule: langMod.environmentModule || baseMod.environmentModule,
    agricultureModule: langMod.agricultureModule || baseMod.agricultureModule,
    irrigationModule: langMod.irrigationModule || baseMod.irrigationModule,
    digitalTwinModule: langMod.digitalTwinModule || baseMod.digitalTwinModule,
    carbonModule: langMod.carbonModule || baseMod.carbonModule,
    shell: langShell.shell || baseShell.shell,
    home: langShell.home || baseShell.home,
    aiChat: langShell.aiChat || baseShell.aiChat,
    mapPage: langPages.mapPage || basePages.mapPage,
    reportsPage: langPages.reportsPage || basePages.reportsPage,
    settingsPage: langPages.settingsPage || basePages.settingsPage,
    profilePage: langPages.profilePage || basePages.profilePage,
    studioPage: langPages.studioPage || basePages.studioPage,
    extraModules: langPages.extraModules || basePages.extraModules,
    dashboardExtra: langExtra.dashboardExtra || baseExtra.dashboardExtra,
    mapExtra: langExtra.mapExtra || baseExtra.mapExtra,
    authExtra: langExtra.authExtra || baseExtra.authExtra,
    plannerPage: langExtra.plannerPage || baseExtra.plannerPage,
    projectsPage: langExtra.projectsPage || baseExtra.projectsPage,
    cropsPage: langExtra.cropsPage || baseExtra.cropsPage,
    modulesExtra: langExtra.modulesExtra || baseExtra.modulesExtra,
    judgeDemo: langJudge.judgeDemo || baseJudge.judgeDemo,
    sidebarGroups: langJudge.sidebarGroups || baseJudge.sidebarGroups,
    auditStrings: langJudge.auditStrings || baseJudge.auditStrings,
    iotModule: langTv.iotModule || baseTv.iotModule,
    plantHealthUpgrade: langTv.plantHealthUpgrade || baseTv.plantHealthUpgrade,
    aiSummaryUpgrade: langTv.aiSummaryUpgrade || baseTv.aiSummaryUpgrade,
    authGate: langOnb.authGate || baseOnb.authGate,
    roleOnboarding: langOnb.roleOnboarding || baseOnb.roleOnboarding,
    heroPreview: langOnb.heroPreview || baseOnb.heroPreview,
    gps: langSim.gps || baseSim.gps,
    globe: langSim.globe || baseSim.globe,
    simpleSidebar: langSim.simpleSidebar || baseSim.simpleSidebar,
    simpleDash: langSim.simpleDash || baseSim.simpleDash,
    sidebarRole: langRw.sidebarRole || baseRw.sidebarRole,
    farmerWs: langRw.farmerWs || baseRw.farmerWs,
    investorWs: langRw.investorWs || baseRw.investorWs,
    plannerWs: langRw.plannerWs || baseRw.plannerWs,
    judgeWs: langRw.judgeWs || baseRw.judgeWs,
    projectBuilder: langPb.projectBuilder || basePb.projectBuilder,
    optimizer: langInn.optimizer || baseInn.optimizer,
    virtualSensor: langInn.virtualSensor || baseInn.virtualSensor,
  } as TranslationDictionary & ExtraTranslations & JudgeAndAuditTranslations & TelemetryAndVisionTranslations & OnboardingAndBrandTranslations & SimplifiedUxTranslations & RoleWorkspacesTranslations & ProjectBuilderTranslations & InnovationBundle;
}
