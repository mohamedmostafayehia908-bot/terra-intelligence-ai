export interface SimplifiedUxTranslations {
  gps: {
    btnLabel: string;
    locating: string;
    successToast: string;
    deniedError: string;
    unavailableError: string;
  };
  globe: {
    title: string;
    dragHint: string;
  };
  simpleSidebar: {
    aiToolsTitle: string;
    myLandTitle: string;
    farmingWaterTitle: string;
    reportsClimateTitle: string;
    items: {
      aiAdvisor: { label: string; desc: string };
      leafScanner: { label: string; desc: string };
      digitalTwin: { label: string; desc: string };
      soilSensors: { label: string; desc: string };
      projectGen: { label: string; desc: string };
      pickLand: { label: string; desc: string };
      satelliteView: { label: string; desc: string };
      landProfile: { label: string; desc: string };
      wateringSchedule: { label: string; desc: string };
      bestCrops: { label: string; desc: string };
      waterSupply: { label: string; desc: string };
      soilCropMatch: { label: string; desc: string };
      solarEnergy: { label: string; desc: string };
      weatherRisks: { label: string; desc: string };
      carbonValue: { label: string; desc: string };
      savedProjects: { label: string; desc: string };
      pdfReport: { label: string; desc: string };
    };
  };
  simpleDash: {
    topActionsTitle: string;
    exploreMoreTitle: string;
    roleSteps: {
      farmer: Array<{ title: string; desc: string; href: string }>;
      investor: Array<{ title: string; desc: string; href: string }>;
      planner: Array<{ title: string; desc: string; href: string }>;
      judge: Array<{ title: string; desc: string; href: string }>;
    };
  };
}

export const SIMPLIFIED_UX_TRANSLATIONS: Record<string, SimplifiedUxTranslations> = {
  en: {
    gps: {
      btnLabel: 'Use My Current Location',
      locating: 'Detecting GPS...',
      successToast: 'Map centered on your current GPS location',
      deniedError: 'Location permission was denied. You can click anywhere on the map instead.',
      unavailableError: 'GPS location is unavailable on this browser.',
    },
    globe: {
      title: 'Interactive 3D Earth',
      dragHint: 'Drag to spin • Real-time global nodes',
    },
    simpleSidebar: {
      aiToolsTitle: 'AI Tools & Smart Assistants',
      myLandTitle: 'My Land & Map',
      farmingWaterTitle: 'Farming & Water',
      reportsClimateTitle: 'Reports & Climate',
      items: {
        aiAdvisor: { label: 'Terra AI Advisor', desc: 'Ask anything about your land' },
        leafScanner: { label: 'Leaf Disease Scanner', desc: 'Detect plant diseases from a photo' },
        digitalTwin: { label: 'Digital Twin Simulator', desc: 'Test "What-If" farm scenarios' },
        soilSensors: { label: 'Live Soil & Sensor AI', desc: 'Predictive irrigation & soil alerts' },
        projectGen: { label: 'Smart Project Generator', desc: 'Auto-build full farm & solar plans' },
        pickLand: { label: 'Pick My Land on Map', desc: 'Pick your land & check soil/weather' },
        satelliteView: { label: 'Satellite Farm View', desc: 'Check crop greenness from space' },
        landProfile: { label: 'Land & Soil Profile', desc: 'Analyze parcel size & boundaries' },
        wateringSchedule: { label: 'Water & Irrigation Plan', desc: 'Know exact daily watering needs' },
        bestCrops: { label: 'Best Crops for My Soil', desc: 'Find profitable crops for your land' },
        waterSupply: { label: 'Water Supply & Stress', desc: 'Check rainfall & water availability' },
        soilCropMatch: { label: 'Soil & Crop Match', desc: 'Match soil pH & climate to crops' },
        solarEnergy: { label: 'Solar & Clean Energy', desc: 'Calculate solar power & savings' },
        weatherRisks: { label: 'Weather & Drought Risks', desc: 'Spot heatwaves & drought early' },
        carbonValue: { label: 'Carbon & Waste Value', desc: 'Turn waste & carbon into income' },
        savedProjects: { label: 'My Saved Projects', desc: 'Track your farm & solar plans' },
        pdfReport: { label: 'Download PDF Report', desc: 'Export investor-ready PDF plans' },
      },
    },
    simpleDash: {
      topActionsTitle: 'Your Top 3 Next Steps',
      exploreMoreTitle: 'Explore More Tools',
      roleSteps: {
        farmer: [
          { title: '1. Check Today’s Watering', desc: 'See exact liters per hectare to save up to 45% water.', href: '/modules/irrigation' },
          { title: '2. Scan a Sick Leaf', desc: 'Spot fungal blight or nutrient stress in seconds.', href: '/modules/plant-health' },
          { title: '3. Check Live Soil Moisture', desc: 'Monitor moisture, salt (EC), and auto-valve status.', href: '/modules/iot-telemetry' },
        ],
        investor: [
          { title: '1. Calculate Cost & Profit', desc: 'Build a complete CAPEX, OPEX & ROI feasibility plan.', href: '/studio' },
          { title: '2. Compare Farm Scenarios', desc: 'Test conservative vs. high-tech returns before investing.', href: '/modules/digital-twin' },
          { title: '3. Export Investor PDF', desc: 'Download a verified report with climate & financial KPIs.', href: '/reports' },
        ],
        planner: [
          { title: '1. Size Solar & Wind Power', desc: 'Calculate clean kWh generation and payback years.', href: '/modules/energy' },
          { title: '2. Estimate Carbon Credits', desc: 'Measure CO₂ reductions and potential carbon revenue.', href: '/modules/carbon' },
          { title: '3. Build Sustainability Plan', desc: 'Unify water, energy, and crops into one roadmap.', href: '/planner' },
        ],
        judge: [
          { title: '1. Inspect Site & Satellite', desc: 'Verify real NASA climate, soil & Sentinel-2 NDVI.', href: '/map' },
          { title: '2. Run AI & Digital Twin', desc: 'Compare scenarios & auto-build a bankable blueprint.', href: '/studio' },
          { title: '3. Review Impact & Live Sensors', desc: 'Check CO₂ savings, ROI & predictive IoT irrigation.', href: '/modules/iot-telemetry' },
        ],
      },
    },
  },
  ar: {
    gps: {
      btnLabel: 'تحديد موقعي تلقائياً',
      locating: 'جارٍ تحديد الموقع...',
      successToast: 'تم توجيه الخريطة إلى موقعك الحالي بنجاح',
      deniedError: 'تم رفض إذن الموقع. يمكنك الضغط على أي نقطة في الخريطة يدوياً.',
      unavailableError: 'تحديد الموقع الجغرافي غير متاح في هذا المتصفح.',
    },
    globe: {
      title: 'كرة أرضية ثلاثية الأبعاد تفاعلية',
      dragHint: 'اسحب لتدوير الأرض • نقاط مراقبة حية',
    },
    simpleSidebar: {
      aiToolsTitle: 'أدوات الذكاء الاصطناعي',
      myLandTitle: 'أرضي والخريطة',
      farmingWaterTitle: 'الزراعة والمياه',
      reportsClimateTitle: 'التقارير والمناخ',
      items: {
        aiAdvisor: { label: 'مستشار تيرا الذكي', desc: 'اسأل عن أي شيء يخص أرضك' },
        leafScanner: { label: 'فاحص أمراض النبات بالصور', desc: 'اكتشف أمراض الأوراق من صورة' },
        digitalTwin: { label: 'محاكي التوأم الرقمي', desc: 'جرّب سيناريوهات مزرعتك مسبقاً' },
        soilSensors: { label: 'حساسات التربة والري التنبؤي', desc: 'تنبيهات الرطوبة والملوحة الحية' },
        projectGen: { label: 'مولّد خطط المشاريع الذكي', desc: 'صمّم خطة مزرعة وطاقة شمسية فوراً' },
        pickLand: { label: 'حدد أرضك على الخريطة', desc: 'اختر موقعك واعرف التربة والطقس' },
        satelliteView: { label: 'مراقبة المزرعة بالأقمار', desc: 'تابع اخضرار المحاصيل من الفضاء' },
        landProfile: { label: 'تحليل حدود ومساحة الأرض', desc: 'افحص حدود ومساحة قطعة الأرض' },
        wateringSchedule: { label: 'جدول الري وتوفير المياه', desc: 'اعرف كمية المياه اليومية بدقة' },
        bestCrops: { label: 'أفضل المحاصيل لأرضك', desc: 'اختر المحصول الأكثر ربحاً وملاءمة' },
        waterSupply: { label: 'موارد المياه والإجهاد المائي', desc: 'تحقق من الأمطار وتوفر المياه' },
        soilCropMatch: { label: 'توافق التربة والمحاصيل', desc: 'طابق حموضة التربة والمناخ مع المحصول' },
        solarEnergy: { label: 'الطاقة الشمسية والنظيفة', desc: 'احسب إنتاج الكهرباء والتوفير المالي' },
        weatherRisks: { label: 'مخاطر الطقس والجفاف', desc: 'تنبيه مبكر لموجات الحر والجفاف' },
        carbonValue: { label: 'أرباح الكربون والمخلفات', desc: 'حوّل المخلفات والكربون إلى دخل' },
        savedProjects: { label: 'مشاريعي المحفوظة', desc: 'تابع خططك الزراعية والشمسية' },
        pdfReport: { label: 'تحميل تقرير PDF جاهز', desc: 'صدّر دراسة جدوى جاهزة للمستثمرين' },
      },
    },
    simpleDash: {
      topActionsTitle: 'أهم 3 خطوات للبدء الآن',
      exploreMoreTitle: 'استكشف المزيد من الأدوات',
      roleSteps: {
        farmer: [
          { title: '1. اعرف احتياج الري اليوم', desc: 'احسب الكمية الدقيقة باللتر لتوفير حتى 45% من المياه.', href: '/modules/irrigation' },
          { title: '2. افحص ورقة نبات مريضة', desc: 'اكتشف الأمراض الفطرية أو نقص العناصر في ثوانٍ.', href: '/modules/plant-health' },
          { title: '3. راقب رطوبة وملوحة التربة', desc: 'تابع الحساسات الحية وحالة صمام الري التلقائي.', href: '/modules/iot-telemetry' },
        ],
        investor: [
          { title: '1. احسب التكلفة والأرباح', desc: 'أنشئ خطة مالية كاملة للتكاليف والعائد ROI.', href: '/studio' },
          { title: '2. قارن سيناريوهات المشروع', desc: 'اختبر العوائد قبل الاستثمار عبر التوأم الرقمي.', href: '/modules/digital-twin' },
          { title: '3. حمّل تقرير PDF للمستثمرين', desc: 'صدّر تقريراً موثقاً بمؤشرات المناخ والجدوى.', href: '/reports' },
        ],
        planner: [
          { title: '1. احسب الطاقة الشمسية والرياح', desc: 'قدّر إنتاج الكهرباء النظيفة وفترة استرداد التكلفة.', href: '/modules/energy' },
          { title: '2. احسب أرصدة الكربون', desc: 'قس خفض الانبعاثات والعائد المالي المحتمل.', href: '/modules/carbon' },
          { title: '3. ابنِ خطة الاستدامة', desc: 'ادمج المياه والطاقة والمحاصيل في خارطة طريق واحدة.', href: '/planner' },
        ],
        judge: [
          { title: '1. افحص الموقع والأقمار الصناعية', desc: 'تحقق من بيانات ناسا الحية ومؤشر Sentinel-2 NDVI.', href: '/map' },
          { title: '2. شغّل الذكاء والتوأم الرقمي', desc: 'قارن السيناريوهات وأنشئ مخططاً استثمارياً متكاملاً.', href: '/studio' },
          { title: '3. راجع الأثر وحساسات الحقل', desc: 'اطلع على خفض الكربون والعائد والري التنبؤي.', href: '/modules/iot-telemetry' },
        ],
      },
    },
  },
  fr: {
    gps: {
      btnLabel: 'Utiliser Ma Position Actuelle',
      locating: 'Localisation GPS...',
      successToast: 'Carte centrée sur votre position GPS actuelle',
      deniedError: 'Permission de localisation refusée. Cliquez directement sur la carte.',
      unavailableError: 'La géolocalisation GPS n’est pas disponible sur ce navigateur.',
    },
    globe: {
      title: 'Terre 3D Interactive',
      dragHint: 'Glisser pour pivoter • Nœuds mondiaux en direct',
    },
    simpleSidebar: {
      aiToolsTitle: 'Outils IA & Assistants',
      myLandTitle: 'Ma Terre & Carte',
      farmingWaterTitle: 'Agriculture & Eau',
      reportsClimateTitle: 'Rapports & Climat',
      items: {
        aiAdvisor: { label: 'Conseiller Terra IA', desc: 'Posez toute question sur votre terre' },
        leafScanner: { label: 'Scanner Maladies (IA)', desc: 'Détecter les maladies sur photo' },
        digitalTwin: { label: 'Simulateur Jumeau Numérique', desc: 'Tester des scénarios agricoles' },
        soilSensors: { label: 'Capteurs Sol & IA', desc: 'Irrigation prédictive et alertes' },
        projectGen: { label: 'Générateur de Projets IA', desc: 'Créer un plan ferme & solaire' },
        pickLand: { label: 'Choisir Ma Terre', desc: 'Sélectionner le lieu & voir la météo' },
        satelliteView: { label: 'Vue Satellite Ferme', desc: 'Suivre la vigueur depuis l’espace' },
        landProfile: { label: 'Profil Parcelle & Sol', desc: 'Analyser surface et limites' },
        wateringSchedule: { label: 'Plan d’Arrosage', desc: 'Connaître les besoins en eau' },
        bestCrops: { label: 'Meilleures Cultures', desc: 'Trouver les cultures rentables' },
        waterSupply: { label: 'Ressources en Eau', desc: 'Vérifier pluie et stress hydrique' },
        soilCropMatch: { label: 'Sol & Cultures', desc: 'Adapter pH et climat aux cultures' },
        solarEnergy: { label: 'Énergie Solaire & Propre', desc: 'Calculer production et économies' },
        weatherRisks: { label: 'Risques Météo & Sécheresse', desc: 'Anticiper canicules et sécheresses' },
        carbonValue: { label: 'Valeur Carbone & Déchets', desc: 'Valoriser résidus et crédits CO₂' },
        savedProjects: { label: 'Mes Projets Sauvegardés', desc: 'Suivre vos plans agricoles' },
        pdfReport: { label: 'Télécharger Rapport PDF', desc: 'Exporter des études prêtes à investir' },
      },
    },
    simpleDash: {
      topActionsTitle: 'Vos 3 Prochaines Étapes',
      exploreMoreTitle: 'Explorer Plus d’Outils',
      roleSteps: {
        farmer: [
          { title: '1. Vérifier l’Arrosage du Jour', desc: 'Économisez jusqu’à 45 % d’eau grâce aux litres exacts.', href: '/modules/irrigation' },
          { title: '2. Scanner une Feuille Malade', desc: 'Identifiez champignons ou carences en quelques secondes.', href: '/modules/plant-health' },
          { title: '3. Contrôler l’Humidité du Sol', desc: 'Suivez humidité, salinité et vanne automatique.', href: '/modules/iot-telemetry' },
        ],
        investor: [
          { title: '1. Calculer Coûts & Profits', desc: 'Générez un plan CAPEX, OPEX et ROI complet.', href: '/studio' },
          { title: '2. Comparer les Scénarios', desc: 'Testez les rendements avant d’investir.', href: '/modules/digital-twin' },
          { title: '3. Exporter le PDF Investisseur', desc: 'Téléchargez un rapport vérifié climat & finance.', href: '/reports' },
        ],
        planner: [
          { title: '1. Dimensionner Solaire & Éolien', desc: 'Estimez les kWh propres et le retour sur investissement.', href: '/modules/energy' },
          { title: '2. Estimer Crédits Carbone', desc: 'Mesurez les réductions de CO₂ et revenus.', href: '/modules/carbon' },
          { title: '3. Plan de Durabilité', desc: 'Unifiez eau, énergie et cultures.', href: '/planner' },
        ],
        judge: [
          { title: '1. Inspecter Site & Satellite', desc: 'Vérifiez NASA climat, sol et NDVI Sentinel-2.', href: '/map' },
          { title: '2. Lancer IA & Jumeau Numérique', desc: 'Comparez les scénarios et créez un plan bancable.', href: '/studio' },
          { title: '3. Impact & Capteurs en Direct', desc: 'Consultez CO₂ évité, ROI et irrigation prédictive.', href: '/modules/iot-telemetry' },
        ],
      },
    },
  },
  es: {
    gps: {
      btnLabel: 'Usar Mi Ubicación Actual',
      locating: 'Detectando GPS...',
      successToast: 'Mapa centrado en tu ubicación GPS actual',
      deniedError: 'Permiso de ubicación denegado. Puedes hacer clic en el mapa.',
      unavailableError: 'La ubicación GPS no está disponible en este navegador.',
    },
    globe: {
      title: 'Tierra 3D Interactiva',
      dragHint: 'Arrastra para girar • Nodos globales en vivo',
    },
    simpleSidebar: {
      aiToolsTitle: 'Herramientas IA y Asistentes',
      myLandTitle: 'Mi Tierra y Mapa',
      farmingWaterTitle: 'Cultivos y Agua',
      reportsClimateTitle: 'Informes y Clima',
      items: {
        aiAdvisor: { label: 'Asesor Terra IA', desc: 'Pregunta lo que necesites sobre tu tierra' },
        leafScanner: { label: 'Escáner de Hojas (IA)', desc: 'Detecta enfermedades con una foto' },
        digitalTwin: { label: 'Simulador Gemelo Digital', desc: 'Prueba escenarios de tu granja' },
        soilSensors: { label: 'Sensores de Suelo IA', desc: 'Riego predictivo y alertas en vivo' },
        projectGen: { label: 'Generador de Proyectos IA', desc: 'Crea planes agrícolas y solares' },
        pickLand: { label: 'Elegir Mi Tierra', desc: 'Marca tu terreno y mira clima/suelo' },
        satelliteView: { label: 'Vista Satelital', desc: 'Mide el verdor desde el espacio' },
        landProfile: { label: 'Perfil de Parcela', desc: 'Analiza tamaño y límites' },
        wateringSchedule: { label: 'Plan de Riego', desc: 'Conoce los litros diarios exactos' },
        bestCrops: { label: 'Mejores Cultivos', desc: 'Encuentra cultivos rentables' },
        waterSupply: { label: 'Suministro de Agua', desc: 'Revisa lluvia y estrés hídrico' },
        soilCropMatch: { label: 'Suelo y Cultivos', desc: 'Ajusta pH y clima a tus cultivos' },
        solarEnergy: { label: 'Energía Solar y Limpia', desc: 'Calcula generación y ahorro' },
        weatherRisks: { label: 'Riesgos Climáticos', desc: 'Detecta sequías y olas de calor' },
        carbonValue: { label: 'Valor de Carbono', desc: 'Convierte residuos y CO₂ en ingresos' },
        savedProjects: { label: 'Mis Proyectos', desc: 'Sigue tus planes agrícolas' },
        pdfReport: { label: 'Descargar Informe PDF', desc: 'Exporta estudios listos para invertir' },
      },
    },
    simpleDash: {
      topActionsTitle: 'Tus 3 Próximos Pasos',
      exploreMoreTitle: 'Explorar Más Herramientas',
      roleSteps: {
        farmer: [
          { title: '1. Revisar Riego de Hoy', desc: 'Ahorra hasta 45% de agua con litros exactos.', href: '/modules/irrigation' },
          { title: '2. Escanear una Hoja', desc: 'Detecta hongos o falta de nutrientes al instante.', href: '/modules/plant-health' },
          { title: '3. Ver Humedad del Suelo', desc: 'Controla humedad, salinidad y válvula automática.', href: '/modules/iot-telemetry' },
        ],
        investor: [
          { title: '1. Calcular Costos y ROI', desc: 'Crea un plan financiero CAPEX, OPEX y ROI.', href: '/studio' },
          { title: '2. Comparar Escenarios', desc: 'Evalúa retornos antes de invertir.', href: '/modules/digital-twin' },
          { title: '3. Exportar PDF Ejecutivo', desc: 'Descarga informe verificado de clima y finanzas.', href: '/reports' },
        ],
        planner: [
          { title: '1. Dimensionar Energía Solar', desc: 'Calcula kWh limpios y años de retorno.', href: '/modules/energy' },
          { title: '2. Estimar Créditos de Carbono', desc: 'Mide reducción de CO₂ e ingresos.', href: '/modules/carbon' },
          { title: '3. Plan de Sostenibilidad', desc: 'Integra agua, energía y cultivos.', href: '/planner' },
        ],
        judge: [
          { title: '1. Inspeccionar Sitio y Satélite', desc: 'Verifica clima NASA, suelo y NDVI Sentinel-2.', href: '/map' },
          { title: '2. Ejecutar IA y Gemelo Digital', desc: 'Compara escenarios y genera plan financiable.', href: '/studio' },
          { title: '3. Revisar Impacto y Sensores', desc: 'Revisa ahorro de CO₂, ROI y riego predictivo.', href: '/modules/iot-telemetry' },
        ],
      },
    },
  },
  de: {
    gps: {
      btnLabel: 'Meinen Standort verwenden',
      locating: 'GPS wird ermittelt...',
      successToast: 'Karte auf Ihren aktuellen GPS-Standort zentriert',
      deniedError: 'Standortberechtigung verweigert. Klicken Sie stattdessen auf die Karte.',
      unavailableError: 'GPS-Ortung wird in diesem Browser nicht unterstützt.',
    },
    globe: {
      title: 'Interaktive 3D-Erde',
      dragHint: 'Ziehen zum Drehen • Live-Knoten weltweit',
    },
    simpleSidebar: {
      aiToolsTitle: 'KI-Tools & Assistenten',
      myLandTitle: 'Mein Land & Karte',
      farmingWaterTitle: 'Anbau & Wasser',
      reportsClimateTitle: 'Berichte & Klima',
      items: {
        aiAdvisor: { label: 'Terra KI-Berater', desc: 'Fragen Sie alles zu Ihrem Land' },
        leafScanner: { label: 'Blattkrankheits-Scanner', desc: 'Krankheiten per Foto erkennen' },
        digitalTwin: { label: 'Digitaler Zwilling', desc: 'Was-wäre-wenn-Szenarien testen' },
        soilSensors: { label: 'Live-Bodensensor-KI', desc: 'Prädiktive Bewässerung & Alarme' },
        projectGen: { label: 'Smarter Projektgenerator', desc: 'Farm- & Solarpläne erstellen' },
        pickLand: { label: 'Land auf Karte wählen', desc: 'Standort wählen & Wetter prüfen' },
        satelliteView: { label: 'Satellitenansicht', desc: 'Pflanzengesundheit aus dem All' },
        landProfile: { label: 'Flächen- & Bodenprofil', desc: 'Fläche & Grenzen analysieren' },
        wateringSchedule: { label: 'Bewässerungsplan', desc: 'Exakten Tagesbedarf berechnen' },
        bestCrops: { label: 'Beste Kulturen', desc: 'Rentable Kulturen finden' },
        waterSupply: { label: 'Wasserversorgung', desc: 'Regen & Wasserstress prüfen' },
        soilCropMatch: { label: 'Boden & Kultur-Match', desc: 'pH-Wert & Klima abgleichen' },
        solarEnergy: { label: 'Solar & Saubere Energie', desc: 'Solarertrag & Ersparnis berechnen' },
        weatherRisks: { label: 'Wetter- & Dürrerisiken', desc: 'Hitzewellen früh erkennen' },
        carbonValue: { label: 'CO₂- & Reststoffwert', desc: 'Abfälle & CO₂ zu Einnahmen machen' },
        savedProjects: { label: 'Meine Projekte', desc: 'Gespeicherte Pläne verwalten' },
        pdfReport: { label: 'PDF-Bericht laden', desc: 'Investorenreife PDFs exportieren' },
      },
    },
    simpleDash: {
      topActionsTitle: 'Ihre 3 nächsten Schritte',
      exploreMoreTitle: 'Weitere Tools entdecken',
      roleSteps: {
        farmer: [
          { title: '1. Heutige Bewässerung prüfen', desc: 'Sparen Sie bis zu 45 % Wasser mit exakten Litern.', href: '/modules/irrigation' },
          { title: '2. Krankes Blatt scannen', desc: 'Erkennen Sie Pilzbefall oder Mängel in Sekunden.', href: '/modules/plant-health' },
          { title: '3. Bodenfeuchte prüfen', desc: 'Feuchte, Salz (EC) & Ventilstatus überwachen.', href: '/modules/iot-telemetry' },
        ],
        investor: [
          { title: '1. Kosten & Gewinn berechnen', desc: 'Erstellen Sie einen CAPEX-, OPEX- & ROI-Plan.', href: '/studio' },
          { title: '2. Szenarien vergleichen', desc: 'Renditen vor Investition vergleichen.', href: '/modules/digital-twin' },
          { title: '3. Investoren-PDF exportieren', desc: 'Verifizierten Klima- & Finanzbericht laden.', href: '/reports' },
        ],
        planner: [
          { title: '1. Solar & Wind dimensionieren', desc: 'Saubere kWh & Amortisation berechnen.', href: '/modules/energy' },
          { title: '2. CO₂-Zertifikate schätzen', desc: 'Emissionseinsparung & Erlöse messen.', href: '/modules/carbon' },
          { title: '3. Nachhaltigkeitsplan bauen', desc: 'Wasser, Energie & Anbau vereinen.', href: '/planner' },
        ],
        judge: [
          { title: '1. Standort & Satellit prüfen', desc: 'NASA-Klima, Boden & Sentinel-2 NDVI ansehen.', href: '/map' },
          { title: '2. KI & Digitalen Zwilling starten', desc: 'Szenarien vergleichen & Businessplan bauen.', href: '/studio' },
          { title: '3. Impact & Sensoren prüfen', desc: 'CO₂-Ersparnis, ROI & IoT-Bewässerung ansehen.', href: '/modules/iot-telemetry' },
        ],
      },
    },
  },
  tr: {
    gps: {
      btnLabel: 'Mevcut Konumumu Kullan',
      locating: 'GPS algılanıyor...',
      successToast: 'Harita mevcut GPS konumunuza odaklandı',
      deniedError: 'Konum izni reddedildi. Haritada istediğiniz yere tıklayabilirsiniz.',
      unavailableError: 'Bu tarayıcıda GPS konum özelliği kullanılamıyor.',
    },
    globe: {
      title: 'Etkileşimli 3D Dünya',
      dragHint: 'Döndürmek için sürükleyin • Canlı küresel noktalar',
    },
    simpleSidebar: {
      aiToolsTitle: 'Yapay Zeka Araçları',
      myLandTitle: 'Arazim ve Harita',
      farmingWaterTitle: 'Tarım ve Su',
      reportsClimateTitle: 'Raporlar ve İklim',
      items: {
        aiAdvisor: { label: 'Terra YZ Danışmanı', desc: 'Araziniz hakkında her şeyi sorun' },
        leafScanner: { label: 'Yaprak Hastalık Tarayıcı', desc: 'Fotoğraftan bitki hastalığı tespit edin' },
        digitalTwin: { label: 'Dijital İkiz Simülatörü', desc: 'Farklı çiftlik senaryolarını test edin' },
        soilSensors: { label: 'Canlı Toprak ve Sensör YZ', desc: 'Öngörülü sulama ve toprak uyarıları' },
        projectGen: { label: 'Akıllı Proje Üretici', desc: 'Otomatik çiftlik ve güneş planı kurun' },
        pickLand: { label: 'Haritadan Arazimi Seç', desc: 'Konum seçin, toprak ve havayı görün' },
        satelliteView: { label: 'Uydu Çiftlik Görünümü', desc: 'Uzaydan bitki canlılığını ölçün' },
        landProfile: { label: 'Arazi ve Toprak Profili', desc: 'Parsel alanı ve sınırları inceleyin' },
        wateringSchedule: { label: 'Su ve Sulama Planı', desc: 'Günlük kesin su ihtiyacını bilin' },
        bestCrops: { label: 'Toprağıma En Uygun Ürünler', desc: 'Kârlı ve uyumlu ürünleri bulun' },
        waterSupply: { label: 'Su Kaynakları ve Stres', desc: 'Yağış ve su durumunu kontrol edin' },
        soilCropMatch: { label: 'Toprak ve Ürün Uyumu', desc: 'Toprak pH ve iklimini eşleştirin' },
        solarEnergy: { label: 'Güneş ve Temiz Enerji', desc: 'Güneş elektriği ve tasarrufu hesaplayın' },
        weatherRisks: { label: 'Hava ve Kuraklık Riski', desc: 'Sıcak dalgası ve kuraklığı erken görün' },
        carbonValue: { label: 'Karbon ve Atık Değeri', desc: 'Atık ve karbonu gelire dönüştürün' },
        savedProjects: { label: 'Kayıtlı Projelerim', desc: 'Çiftlik ve güneş planlarınızı takip edin' },
        pdfReport: { label: 'PDF Rapor İndir', desc: 'Yatırımcıya hazır PDF dışa aktarın' },
      },
    },
    simpleDash: {
      topActionsTitle: 'İlk 3 Adımınız',
      exploreMoreTitle: 'Diğer Araçları Keşfedin',
      roleSteps: {
        farmer: [
          { title: '1. Bugünkü Sulamayı Kontrol Et', desc: 'Kesin litre hesabıyla %45’e kadar su tasarrufu yapın.', href: '/modules/irrigation' },
          { title: '2. Hasta Yaprağı Tara', desc: 'Mantar veya besin eksikliğini saniyeler içinde bulun.', href: '/modules/plant-health' },
          { title: '3. Canlı Toprak Nemine Bak', desc: 'Nem, tuzluluk (EC) ve otomatik vanayı izleyin.', href: '/modules/iot-telemetry' },
        ],
        investor: [
          { title: '1. Maliyet ve Kâr Hesapla', desc: 'Eksiksiz CAPEX, OPEX ve ROI fizibilitesi oluşturun.', href: '/studio' },
          { title: '2. Senaryoları Karşılaştır', desc: 'Yatırım öncesi getirileri test edin.', href: '/modules/digital-twin' },
          { title: '3. Yatırımcı PDF’i İndir', desc: 'İklim ve finans göstergeli raporu alın.', href: '/reports' },
        ],
        planner: [
          { title: '1. Güneş ve Rüzgar Boyutlandır', desc: 'Temiz kWh üretimi ve geri ödeme süresini hesaplayın.', href: '/modules/energy' },
          { title: '2. Karbon Kredisi Tahmini', desc: 'CO₂ azaltımını ve olası geliri ölçün.', href: '/modules/carbon' },
          { title: '3. Sürdürülebilirlik Planı', desc: 'Su, enerji ve tarımı tek planda birleştirin.', href: '/planner' },
        ],
        judge: [
          { title: '1. Saha ve Uyduyu İncele', desc: 'Gerçek NASA iklimi, toprak ve Sentinel-2 NDVI görün.', href: '/map' },
          { title: '2. YZ ve Dijital İkizi Çalıştır', desc: 'Senaryoları karşılaştırın ve finansal plan üretin.', href: '/studio' },
          { title: '3. Etki ve Canlı Sensörler', desc: 'CO₂ tasarrufu, ROI ve öngörülü sulamayı inceleyin.', href: '/modules/iot-telemetry' },
        ],
      },
    },
  },
  pt: {
    gps: {
      btnLabel: 'Usar Minha Localização Atual',
      locating: 'Detectando GPS...',
      successToast: 'Mapa centralizado na sua localização GPS atual',
      deniedError: 'Permissão de localização negada. Clique diretamente no mapa.',
      unavailableError: 'Geolocalização GPS indisponível neste navegador.',
    },
    globe: {
      title: 'Terra 3D Interativa',
      dragHint: 'Arraste para girar • Nós globais ao vivo',
    },
    simpleSidebar: {
      aiToolsTitle: 'Ferramentas de IA e Assistentes',
      myLandTitle: 'Minha Terra e Mapa',
      farmingWaterTitle: 'Cultivo e Água',
      reportsClimateTitle: 'Relatórios e Clima',
      items: {
        aiAdvisor: { label: 'Consultor Terra IA', desc: 'Pergunte qualquer coisa sobre sua terra' },
        leafScanner: { label: 'Scanner de Folhas (IA)', desc: 'Detecte doenças por foto' },
        digitalTwin: { label: 'Simulador Gêmeo Digital', desc: 'Teste cenários para sua fazenda' },
        soilSensors: { label: 'Sensores de Solo IA', desc: 'Irrigação preditiva e alertas' },
        projectGen: { label: 'Gerador de Projetos IA', desc: 'Crie planos agrícolas e solares' },
        pickLand: { label: 'Escolher Minha Terra', desc: 'Marque seu terreno e veja o clima' },
        satelliteView: { label: 'Visão de Satélite', desc: 'Veja o vigor verde do espaço' },
        landProfile: { label: 'Perfil do Terreno', desc: 'Analise área e limites' },
        wateringSchedule: { label: 'Plano de Irrigação', desc: 'Saiba os litros diários exatos' },
        bestCrops: { label: 'Melhores Culturas', desc: 'Encontre culturas lucrativas' },
        waterSupply: { label: 'Recursos Hídricos', desc: 'Verifique chuva e estresse hídrico' },
        soilCropMatch: { label: 'Solo e Culturas', desc: 'Combine pH e clima com culturas' },
        solarEnergy: { label: 'Energia Solar e Limpa', desc: 'Calcule geração e economia' },
        weatherRisks: { label: 'Riscos Climáticos', desc: 'Antecipe secas e ondas de calor' },
        carbonValue: { label: 'Valor de Carbono', desc: 'Transforme resíduos e CO₂ em renda' },
        savedProjects: { label: 'Meus Projetos', desc: 'Acompanhe seus planos salvos' },
        pdfReport: { label: 'Baixar Relatório PDF', desc: 'Exporte estudos prontos para investir' },
      },
    },
    simpleDash: {
      topActionsTitle: 'Seus 3 Próximos Passos',
      exploreMoreTitle: 'Explorar Mais Ferramentas',
      roleSteps: {
        farmer: [
          { title: '1. Ver Irrigação de Hoje', desc: 'Economize até 45% de água com litros exatos.', href: '/modules/irrigation' },
          { title: '2. Escanear Folha Doente', desc: 'Detecte fungos ou falta de nutrientes em segundos.', href: '/modules/plant-health' },
          { title: '3. Ver Umidade do Solo', desc: 'Monitore umidade, salinidade e válvula automática.', href: '/modules/iot-telemetry' },
        ],
        investor: [
          { title: '1. Calcular Custo e Lucro', desc: 'Monte um plano completo de CAPEX, OPEX e ROI.', href: '/studio' },
          { title: '2. Comparar Cenários', desc: 'Teste retornos antes de investir.', href: '/modules/digital-twin' },
          { title: '3. Exportar PDF Executivo', desc: 'Baixe relatório verificado de clima e finanças.', href: '/reports' },
        ],
        planner: [
          { title: '1. Dimensionar Energia Solar', desc: 'Calcule kWh limpos e anos de retorno.', href: '/modules/energy' },
          { title: '2. Estimar Créditos de Carbono', desc: 'Meça redução de CO₂ e receita potencial.', href: '/modules/carbon' },
          { title: '3. Plano de Sustentabilidade', desc: 'Integre água, energia e culturas.', href: '/planner' },
        ],
        judge: [
          { title: '1. Inspecionar Local e Satélite', desc: 'Verifique clima NASA, solo e NDVI Sentinel-2.', href: '/map' },
          { title: '2. Rodar IA e Gêmeo Digital', desc: 'Compare cenários e gere plano financiável.', href: '/studio' },
          { title: '3. Impacto e Sensores ao Vivo', desc: 'Veja economia de CO₂, ROI e irrigação preditiva.', href: '/modules/iot-telemetry' },
        ],
      },
    },
  },
  zh: {
    gps: {
      btnLabel: '使用我的当前位置',
      locating: '正在获取 GPS...',
      successToast: '地图已定位到您的当前位置',
      deniedError: '位置权限被拒绝，您可以直接在地图上点击选择地点。',
      unavailableError: '当前浏览器不支持 GPS 定位功能。',
    },
    globe: {
      title: '交互式 3D 地球',
      dragHint: '拖拽旋转地球 • 全球实时监测节点',
    },
    simpleSidebar: {
      aiToolsTitle: 'AI 工具与智能助手',
      myLandTitle: '我的土地与地图',
      farmingWaterTitle: '种植与灌溉',
      reportsClimateTitle: '报告与气候',
      items: {
        aiAdvisor: { label: 'Terra AI 智能顾问', desc: '随时提问任何土地与种植问题' },
        leafScanner: { label: '叶片病害扫描 (AI)', desc: '拍照识别作物病害与缺素' },
        digitalTwin: { label: '数字孪生模拟器', desc: '提前测试多种农场方案' },
        soilSensors: { label: '土壤传感器与 AI', desc: '预测性灌溉与盐分预警' },
        projectGen: { label: '智能方案生成器', desc: '一键生成农场与光伏可行性方案' },
        pickLand: { label: '在地图上选地', desc: '标记地块并查看土壤与天气' },
        satelliteView: { label: '卫星农田视图', desc: '从太空监测作物长势绿度' },
        landProfile: { label: '地块与土壤档案', desc: '分析土地面积与边界条件' },
        wateringSchedule: { label: '精准灌溉计划', desc: '掌握每日精确需水量' },
        bestCrops: { label: '最适合的作物', desc: '为您的土壤挑选高收益作物' },
        waterSupply: { label: '水资源与缺水评估', desc: '查看降雨量与水资源压力' },
        soilCropMatch: { label: '土壤与作物匹配', desc: '根据酸碱度和气候匹配作物' },
        solarEnergy: { label: '太阳能与清洁能源', desc: '测算光伏发电量与节电收益' },
        weatherRisks: { label: '天气与干旱风险', desc: '提前发现热浪与干旱威胁' },
        carbonValue: { label: '碳汇与废弃物收益', desc: '将秸秆与减碳转化为收入' },
        savedProjects: { label: '我保存的项目', desc: '跟踪您的农场与光伏计划' },
        pdfReport: { label: '下载 PDF 报告', desc: '导出投资人级专业方案报告' },
      },
    },
    simpleDash: {
      topActionsTitle: '您的前 3 步操作建议',
      exploreMoreTitle: '探索更多实用工具',
      roleSteps: {
        farmer: [
          { title: '1. 查看今日需水量', desc: '精确计算每公顷升数，节水高达 45%。', href: '/modules/irrigation' },
          { title: '2. 扫描病害叶片', desc: '几秒内识别真菌病害或养分胁迫。', href: '/modules/plant-health' },
          { title: '3. 查看实时土壤湿度', desc: '监测湿度、盐度 (EC) 与自动阀门状态。', href: '/modules/iot-telemetry' },
        ],
        investor: [
          { title: '1. 测算成本与收益', desc: '生成完整的 CAPEX、OPEX 与 ROI 方案。', href: '/studio' },
          { title: '2. 对比不同农场方案', desc: '投资前先通过数字孪生评估回报。', href: '/modules/digital-twin' },
          { title: '3. 导出投资人 PDF', desc: '下载包含气候与财务指标的核验报告。', href: '/reports' },
        ],
        planner: [
          { title: '1. 测算光伏与风电规模', desc: '计算清洁发电量与投资回收年限。', href: '/modules/energy' },
          { title: '2. 评估碳信用收益', desc: '量化年减碳量与潜在碳汇收入。', href: '/modules/carbon' },
          { title: '3. 制定可持续发展规划', desc: '将水、能源与作物整合为统一路线图。', href: '/planner' },
        ],
        judge: [
          { title: '1. 查看现场与卫星实景', desc: '核验真实 NASA 气候、土壤与 Sentinel-2 NDVI。', href: '/map' },
          { title: '2. 运行 AI 与数字孪生', desc: '对比多情景方案并生成可融资蓝图。', href: '/studio' },
          { title: '3. 核验减碳与实时传感', desc: '查看 CO₂ 减排、ROI 与预测性 IoT 灌溉。', href: '/modules/iot-telemetry' },
        ],
      },
    },
  },
  ru: {
      "gps": {
          "btnLabel": "Использовать мое текущее местоположение",
          "locating": "Определение GPS...",
          "successToast": "Карта отцентрирована по вашему текущему GPS-положению",
          "deniedError": "Доступ к геолокации был отклонен. Вместо этого вы можете кликнуть в любом месте на карте.",
          "unavailableError": "GPS-геолокация недоступна в этом браузере."
      },
      "globe": {
          "title": "Интерактивная 3D-модель Земли",
          "dragHint": "Перетащите для вращения • Глобальные ноды в реальном времени"
      },
      "simpleSidebar": {
          "aiToolsTitle": "ИИ-инструменты и умные помощники",
          "myLandTitle": "Моя земля и карта",
          "farmingWaterTitle": "Земледелие и вода",
          "reportsClimateTitle": "Отчеты и климат",
          "items": {
              "aiAdvisor": {
                  "label": "ИИ-советник Terra",
                  "desc": "Задайте любой вопрос о вашем участке"
              },
              "leafScanner": {
                  "label": "Сканер болезней листьев",
                  "desc": "Определение болезней растений по фотографии"
              },
              "digitalTwin": {
                  "label": "Симулятор цифрового двойника",
                  "desc": "Тестирование сценариев «Что, если» для фермы"
              },
              "soilSensors": {
                  "label": "ИИ мониторинга почвы и датчиков в реальном времени",
                  "desc": "Прогнозирование полива и оповещения о состоянии почвы"
              },
              "projectGen": {
                  "label": "Умный генератор проектов",
                  "desc": "Автоматическое создание планов фермы и солнечной генерации"
              },
              "pickLand": {
                  "label": "Выбрать мой участок на карте",
                  "desc": "Выберите участок и проверьте почву/погоду"
              },
              "satelliteView": {
                  "label": "Спутниковый вид фермы",
                  "desc": "Проверка вегетации культур из космоса"
              },
              "landProfile": {
                  "label": "Профиль земли и почвы",
                  "desc": "Анализ площади и границ участка"
              },
              "wateringSchedule": {
                  "label": "План водоснабжения и полива",
                  "desc": "Точный расчет суточной потребности в поливе"
              },
              "bestCrops": {
                  "label": "Лучшие культуры для моей почвы",
                  "desc": "Подбор рентабельных культур для вашего участка"
              },
              "waterSupply": {
                  "label": "Водные ресурсы и водный стресс",
                  "desc": "Проверка осадков и доступности воды"
              },
              "soilCropMatch": {
                  "label": "Совместимость почвы и культур",
                  "desc": "Соответствие pH почвы и климата требованиям культур"
              },
              "solarEnergy": {
                  "label": "Солнечная и чистая энергия",
                  "desc": "Расчет солнечной генерации и экономии"
              },
              "weatherRisks": {
                  "label": "Погодные и засушливые риски",
                  "desc": "Раннее обнаружение волн тепла и засухи"
              },
              "carbonValue": {
                  "label": "Углерод и ценность отходов",
                  "desc": "Превращение отходов и углерода в доход"
              },
              "savedProjects": {
                  "label": "Мои сохраненные проекты",
                  "desc": "Отслеживание планов фермы и солнечной генерации"
              },
              "pdfReport": {
                  "label": "Скачать PDF-отчет",
                  "desc": "Экспорт готовых для инвесторов PDF-планов"
              }
          }
      },
      "simpleDash": {
          "topActionsTitle": "Your Top 3 Next Steps",
          "exploreMoreTitle": "Explore More Tools",
          "roleSteps": {
              "farmer": [
                  {
                      "title": "1. Check Today’s Watering",
                      "desc": "See exact liters per hectare to save up to 45% water.",
                      "href": "/modules/irrigation"
                  },
                  {
                      "title": "2. Scan a Sick Leaf",
                      "desc": "Spot fungal blight or nutrient stress in seconds.",
                      "href": "/modules/plant-health"
                  },
                  {
                      "title": "3. Check Live Soil Moisture",
                      "desc": "Monitor moisture, salt (EC), and auto-valve status.",
                      "href": "/modules/iot-telemetry"
                  }
              ],
              "investor": [
                  {
                      "title": "1. Calculate Cost & Profit",
                      "desc": "Build a complete CAPEX, OPEX & ROI feasibility plan.",
                      "href": "/studio"
                  },
                  {
                      "title": "2. Compare Farm Scenarios",
                      "desc": "Test conservative vs. high-tech returns before investing.",
                      "href": "/modules/digital-twin"
                  },
                  {
                      "title": "3. Export Investor PDF",
                      "desc": "Download a verified report with climate & financial KPIs.",
                      "href": "/reports"
                  }
              ],
              "planner": [
                  {
                      "title": "1. Size Solar & Wind Power",
                      "desc": "Calculate clean kWh generation and payback years.",
                      "href": "/modules/energy"
                  },
                  {
                      "title": "2. Estimate Carbon Credits",
                      "desc": "Measure CO₂ reductions and potential carbon revenue.",
                      "href": "/modules/carbon"
                  },
                  {
                      "title": "3. Build Sustainability Plan",
                      "desc": "Unify water, energy, and crops into one roadmap.",
                      "href": "/planner"
                  }
              ],
              "judge": [
                  {
                      "title": "1. Inspect Site & Satellite",
                      "desc": "Verify real NASA climate, soil & Sentinel-2 NDVI.",
                      "href": "/map"
                  },
                  {
                      "title": "2. Run AI & Digital Twin",
                      "desc": "Compare scenarios & auto-build a bankable blueprint.",
                      "href": "/studio"
                  },
                  {
                      "title": "3. Review Impact & Live Sensors",
                      "desc": "Check CO₂ savings, ROI & predictive IoT irrigation.",
                      "href": "/modules/iot-telemetry"
                  }
              ]
          }
      }
  },
};
