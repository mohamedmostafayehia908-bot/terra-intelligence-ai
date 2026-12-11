export interface ShellTranslations {
  planetaryPlatform: string;
  platformNav: string;
  coreEngines: string;
  livingEarth: string;
  projectStudio: string;
  noLocation: string;
  changeLocation: string;
  clickToChangeLocation: string;
  toggleTheme: string;
  terraAiGuide: string;
  closeAiGuide: string;
  versionTag: string;
}

export interface HomeTranslations {
  brandSubtitle: string;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  ctaStudio: string;
  ctaLivingEarth: string;
  ctaAiGuide: string;
  archEyebrow: string;
  archTitle: string;
  exp1Title: string;
  exp1Desc: string;
  exp1Cta: string;
  exp2Title: string;
  exp2Desc: string;
  exp2Cta: string;
  exp3Title: string;
  exp3Desc: string;
  exp3Cta: string;
  pathsTitle: string;
  path1Role: string;
  path1Goal: string;
  path2Role: string;
  path2Goal: string;
  path3Role: string;
  path3Goal: string;
}

export interface AiChatTranslations {
  subtitle: string;
  onlineLabel: string;
  offlineLabel: string;
  newConversation: string;
  generating: string;
  stop: string;
  suggestions: string;
  inputPlaceholder: string;
  selectedSiteFallback: string;
  stoppedMsg: string;
  noResponse: string;
  requestFailedToast: string;
  backendUnreachable: string;
  openStudio: string;
  exploreLivingEarth: string;
  greetingTemplate: string; // supports {location}, {lat}, {lon}
  quickPrompts: string[];
}

export interface ShellAndHomeBundle {
  shell: ShellTranslations;
  home: HomeTranslations;
  aiChat: AiChatTranslations;
}

export const SHELL_AND_HOME_TRANSLATIONS: Record<string, ShellAndHomeBundle> = {
  en: {
    shell: {
      planetaryPlatform: 'AI Planetary Platform',
      platformNav: 'Platform Navigation',
      coreEngines: 'Core Engines',
      livingEarth: 'Living Earth',
      projectStudio: 'Project Studio',
      noLocation: 'No location selected',
      changeLocation: 'Change',
      clickToChangeLocation: 'Click to change location on Global Map',
      toggleTheme: 'Toggle appearance theme',
      terraAiGuide: 'Terra AI Guide',
      closeAiGuide: 'Close Terra AI Guide',
      versionTag: 'Terra Intelligence v1.0',
    },
    home: {
      brandSubtitle: 'Planetary Environmental Intelligence',
      heroBadge: 'Powered by NASA POWER Climatology • FAO-56 • IPCC AR6 • Sentinel NDVI',
      heroTitle: 'The Climate-Smart Land Decision OS',
      heroSubtitle:
        'Turn any coordinates on Earth into a verified, climate-resilient agricultural & renewable energy plan in 60 seconds.',
      ctaStudio: 'Launch Project Studio',
      ctaLivingEarth: 'Explore Living Earth',
      ctaAiGuide: 'Ask Terra AI Guide',
      archEyebrow: 'Core Platform Architecture',
      archTitle: 'Three Signature Experiences',
      exp1Title: '1. Living Earth Observatory',
      exp1Desc:
        'Inspect live planetary layers—Solar GHI, Climate, Wind, Soil pH, Satellite NDVI, and Water Stress—anywhere on Earth.',
      exp1Cta: 'Explore Living Earth',
      exp2Title: '2. Terra Project Studio',
      exp2Desc:
        'Design bankable ag-solar & sustainability projects in 7 stages: CAPEX/OPEX financial models, business canvas, and scenario comparison.',
      exp2Cta: 'Launch Project Studio',
      exp3Title: '3. Terra AI Guide',
      exp3Desc:
        'Multilingual conversational companion tailored for farmers, engineers, and planners—translating complex science into clear actions.',
      exp3Cta: 'Ask Terra AI Guide',
      pathsTitle: 'Choose Your Guided Path',
      path1Role: 'Farmer & Landowner',
      path1Goal: 'Find the best crops for your soil and cut irrigation water by 45%',
      path2Role: 'Solar & Energy Engineer',
      path2Goal: 'Model PV yield, wind capacity factors, and hybrid microgrids',
      path3Role: 'Investor & Project Planner',
      path3Goal: 'Generate complete feasibility studies, ROI models, and roadmaps',
    },
    aiChat: {
      subtitle: 'Grounded in location physics & scientific datasets',
      onlineLabel: 'Online',
      offlineLabel: 'Offline Fallback (API Key Required)',
      newConversation: 'New conversation',
      generating: 'Terra AI is generating response...',
      stop: 'Stop',
      suggestions: 'Suggestions:',
      inputPlaceholder: 'Ask Terra AI anything about crops, solar energy, climate, or projects...',
      selectedSiteFallback: 'your selected site',
      stoppedMsg: 'Response generation stopped.',
      noResponse: 'No response received.',
      requestFailedToast: 'AI consultation request failed',
      backendUnreachable: 'Unable to reach Terra AI backend service. Please verify the backend server is running.',
      openStudio: 'Open Project Studio',
      exploreLivingEarth: 'Explore Living Earth',
      greetingTemplate:
        'Hello! I am **Terra AI Guide**, your environmental intelligence and project companion. I am grounded in the climatological observations for **{location}** (Latitude: {lat}, Longitude: {lon}). Ask me anything about solar energy, crop suitability, water saving, or designing a complete project!',
      quickPrompts: [
        'Analyze agricultural suitability & solar potential for this location',
        'Compare solar and wind energy yields here',
        'Explain the difference between NDVI and EVI',
        'Help me design a sustainable farm business model',
      ],
    },
  },
  ar: {
    shell: {
      planetaryPlatform: 'منصة الذكاء الكوكبي',
      platformNav: 'التنقل في المنصة',
      coreEngines: 'المحركات العلمية',
      livingEarth: 'الأرض الحية',
      projectStudio: 'استوديو المشاريع',
      noLocation: 'لم يتم تحديد موقع',
      changeLocation: 'تغيير',
      clickToChangeLocation: 'انقر لتغيير الموقع على الخريطة العالمية',
      toggleTheme: 'تبديل المظهر الداكن/الفاتح',
      terraAiGuide: 'مرشد تيرا الذكي',
      closeAiGuide: 'إغلاق مرشد تيرا الذكي',
      versionTag: 'تيرا إنتليجنس الإصدار 1.0',
    },
    home: {
      brandSubtitle: 'الذكاء البيئي والاستدامة الكوكبية',
      heroBadge: 'مدعوم ببيانات NASA POWER ومعادلات الفاو FAO-56 وتقارير المناخ IPCC AR6 و Sentinel NDVI',
      heroTitle: 'نظام القرار المناخي الذكي لإدارة الأراضي',
      heroSubtitle:
        'حوّل أي إحداثيات على كوكب الأرض إلى خطة زراعية وطاقة متجددة موثّقة ومقاومة للتغير المناخي في 60 ثانية.',
      ctaStudio: 'ابدأ تصميم مشروعك الآن',
      ctaLivingEarth: 'استكشف الأرض الحية',
      ctaAiGuide: 'اسأل مرشد تيرا',
      archEyebrow: 'التجارب الأساسية الثلاث',
      archTitle: 'كل ما تحتاجه من الفكرة حتى التنفيذ',
      exp1Title: '1. مرصد الأرض الحية (Living Earth)',
      exp1Desc:
        'استكشف طبقات المناخ، الإشعاع الشمسي، الرياح، حموضة التربة، الغطاء النباتي NDVI، والإجهاد المائي لأي نقطة على الكوكب.',
      exp1Cta: 'استكشف الخريطة التفاعلية',
      exp2Title: '2. استوديو المشاريع ودراسات الجدوى',
      exp2Desc:
        'صمم مشروعك الزراعي أو الشمسي في 7 خطوات: احسب التكلفة الاستثمارية والتشغيلية، العائد ROI، وقارن السيناريوهات.',
      exp2Cta: 'ابدأ تصميم مشروعك',
      exp3Title: '3. مرشد تيرا الذكي (AI Guide)',
      exp3Desc:
        'مساعد ذكي متعدد اللغات يفهم أسئلة المزارعين والمهندسين بالعربية واللهجة المصرية، ويرشدك خطوة بخطوة نحو أفضل قرار.',
      exp3Cta: 'تحدث مع مرشد تيرا',
      pathsTitle: 'اختر مسارك للبدء السريع',
      path1Role: 'مزارع أو صاحب أرض',
      path1Goal: 'اعرف أنسب محصول لأرضك ووفر 45% من مياه الري',
      path2Role: 'مهندس طاقة أو استدامة',
      path2Goal: 'احسب إنتاج الطاقة الشمسية والرياح ومعامل السعة بدقة NASA',
      path3Role: 'مستثمر أو مخطط مشاريع',
      path3Goal: 'أنشئ دراسة جدوى ونموذج عمل متكامل خلال دقائق',
    },
    aiChat: {
      subtitle: 'محادثة ذكية مرتبطة بالموقع الجغرافي والبيانات العلمية',
      onlineLabel: 'متصل',
      offlineLabel: 'وضع احتياطي (يتطلب مفتاح API)',
      newConversation: 'بدء محادثة جديدة',
      generating: 'مرشد تيرا يقوم بصياغة الإجابة...',
      stop: 'إيقاف',
      suggestions: 'مقترحات:',
      inputPlaceholder: 'اسأل مرشد تيرا عن الزراعة، الطاقة الشمسية، المياه، أو تصميم مشروع...',
      selectedSiteFallback: 'الموقع المختار',
      stoppedMsg: 'تم إيقاف توليد الإجابة.',
      noResponse: 'لم يتم استلام استجابة.',
      requestFailedToast: 'تعذر الاتصال بمساعد تيرا حالياً',
      backendUnreachable: 'عذراً، تعذر الاتصال بخادم الذكاء الاصطناعي حالياً. تأكد من تشغيل الخادم الخلفي.',
      openStudio: 'فتح استوديو المشاريع',
      exploreLivingEarth: 'استكشاف الأرض الحية',
      greetingTemplate:
        'أهلاً بك! أنا **مرشد تيرا الذكي**، مستشارك الشخصي في الزراعة والطاقة النظيفة ودراسات الجدوى.\nأنا أعمل حالياً بناءً على بيانات موقع **{location}** (خط عرض: {lat}، خط طول: {lon}).\nتقدر تسألني بالعربي أو باللهجة المصرية عن: أفضل محصول لأرضك، تكلفة الطاقة الشمسية، توفير مياه الري، أو تصميم مشروع متكامل!',
      quickPrompts: [
        'عندي 5 فدان وعايز ازرعهم واعمل طاقة شمسية، أبدأ إزاي؟',
        'إيه أفضل المحاصيل المناسبة للمناخ والتربة هنا؟',
        'احسب احتياج الري بالتنقيط لتوفير المياه',
        'ما هي جدوى محطة طاقة شمسية في هذا الموقع؟',
      ],
    },
  },
  fr: {
    shell: {
      planetaryPlatform: 'Plateforme IA Planétaire',
      platformNav: 'Navigation de la Plateforme',
      coreEngines: 'Moteurs Scientifiques',
      livingEarth: 'Terre Vivante',
      projectStudio: 'Studio de Projets',
      noLocation: 'Aucun lieu sélectionné',
      changeLocation: 'Changer',
      clickToChangeLocation: 'Cliquer pour changer de lieu sur la Carte Mondiale',
      toggleTheme: 'Basculer le thème clair/sombre',
      terraAiGuide: 'Guide Terra IA',
      closeAiGuide: 'Fermer le Guide Terra IA',
      versionTag: 'Terra Intelligence v1.0',
    },
    home: {
      brandSubtitle: 'Intelligence Environnementale Planétaire',
      heroBadge: 'Propulsé par NASA POWER • FAO-56 • IPCC AR6 • Sentinel NDVI',
      heroTitle: 'Le Système de Décision Climatique pour les Terres',
      heroSubtitle:
        'Transformez n’importe quelles coordonnées sur Terre en un plan agricole et d’énergie renouvelable vérifié et résilient au climat en 60 secondes.',
      ctaStudio: 'Lancer le Studio de Projets',
      ctaLivingEarth: 'Explorer Terre Vivante',
      ctaAiGuide: 'Demander au Guide Terra IA',
      archEyebrow: 'Architecture de la Plateforme',
      archTitle: 'Trois Expériences Clés',
      exp1Title: '1. Observatoire Terre Vivante',
      exp1Desc:
        'Inspectez les couches planétaires en direct — GHI solaire, climat, vent, pH du sol, NDVI satellite et stress hydrique — partout sur Terre.',
      exp1Cta: 'Explorer Terre Vivante',
      exp2Title: '2. Studio de Projets Terra',
      exp2Desc:
        'Concevez des projets agro-solaires rentables en 7 étapes : modèles CAPEX/OPEX, business canvas et comparaison de scénarios.',
      exp2Cta: 'Lancer le Studio de Projets',
      exp3Title: '3. Guide Terra IA',
      exp3Desc:
        'Compagnon conversationnel multilingue conçu pour les agriculteurs, ingénieurs et planificateurs pour transformer la science en actions.',
      exp3Cta: 'Parler au Guide Terra IA',
      pathsTitle: 'Choisissez Votre Parcours Guidé',
      path1Role: 'Agriculteur & Propriétaire',
      path1Goal: 'Trouvez les cultures adaptées à votre sol et économisez 45 % d’eau',
      path2Role: 'Ingénieur Solaire & Énergie',
      path2Goal: 'Modélisez le rendement PV, l’éolien et les micro-réseaux hybrides',
      path3Role: 'Investisseur & Planificateur',
      path3Goal: 'Générez des études de faisabilité, modèles ROI et feuilles de route',
    },
    aiChat: {
      subtitle: 'Basé sur la physique du site et les données scientifiques',
      onlineLabel: 'En ligne',
      offlineLabel: 'Mode hors ligne (Clé API requise)',
      newConversation: 'Nouvelle conversation',
      generating: 'Terra IA rédige la réponse...',
      stop: 'Arrêter',
      suggestions: 'Suggestions :',
      inputPlaceholder: 'Posez vos questions sur les cultures, le solaire, le climat ou vos projets...',
      selectedSiteFallback: 'votre site sélectionné',
      stoppedMsg: 'Génération de la réponse arrêtée.',
      noResponse: 'Aucune réponse reçue.',
      requestFailedToast: 'Échec de la requête IA',
      backendUnreachable: 'Impossible de joindre le serveur Terra IA. Vérifiez que le backend est actif.',
      openStudio: 'Ouvrir le Studio de Projets',
      exploreLivingEarth: 'Explorer Terre Vivante',
      greetingTemplate:
        'Bonjour ! Je suis le **Guide Terra IA**, votre compagnon en intelligence environnementale. Je suis connecté aux observations de **{location}** (Latitude : {lat}, Longitude : {lon}). Posez-moi vos questions sur le solaire, l’adéquation des cultures, l’irrigation ou la création d’un projet !',
      quickPrompts: [
        'Analyser le potentiel agricole et solaire pour ce lieu',
        'Comparer les rendements solaire et éolien ici',
        'Expliquer la différence entre NDVI et EVI',
        'M’aider à concevoir un modèle de ferme durable',
      ],
    },
  },
  es: {
    shell: {
      planetaryPlatform: 'Plataforma IA Planetaria',
      platformNav: 'Navegación de la Plataforma',
      coreEngines: 'Motores Científicos',
      livingEarth: 'Tierra Viva',
      projectStudio: 'Estudio de Proyectos',
      noLocation: 'Ninguna ubicación seleccionada',
      changeLocation: 'Cambiar',
      clickToChangeLocation: 'Clic para cambiar ubicación en el Mapa Global',
      toggleTheme: 'Cambiar tema claro/oscuro',
      terraAiGuide: 'Guía Terra IA',
      closeAiGuide: 'Cerrar Guía Terra IA',
      versionTag: 'Terra Intelligence v1.0',
    },
    home: {
      brandSubtitle: 'Inteligencia Ambiental Planetaria',
      heroBadge: 'Impulsado por NASA POWER • FAO-56 • IPCC AR6 • Sentinel NDVI',
      heroTitle: 'El Sistema Operativo de Decisiones Climáticas para la Tierra',
      heroSubtitle:
        'Convierte cualquier coordenada de la Tierra en un plan agrícola y de energía renovable verificado y resiliente al clima en 60 segundos.',
      ctaStudio: 'Abrir Estudio de Proyectos',
      ctaLivingEarth: 'Explorar Tierra Viva',
      ctaAiGuide: 'Preguntar a Guía Terra IA',
      archEyebrow: 'Arquitectura Central',
      archTitle: 'Tres Experiencias Principales',
      exp1Title: '1. Observatorio Tierra Viva',
      exp1Desc:
        'Inspecciona capas planetarias en vivo — irradiancia solar GHI, clima, viento, pH del suelo, NDVI satelital y estrés hídrico — en cualquier lugar.',
      exp1Cta: 'Explorar Tierra Viva',
      exp2Title: '2. Estudio de Proyectos Terra',
      exp2Desc:
        'Diseña proyectos agro-solares financiables en 7 etapas: modelos CAPEX/OPEX, lienzo de negocio y comparación de escenarios.',
      exp2Cta: 'Abrir Estudio de Proyectos',
      exp3Title: '3. Guía Terra IA',
      exp3Desc:
        'Asistente conversacional multilingüe para agricultores, ingenieros y planificadores que traduce la ciencia en decisiones claras.',
      exp3Cta: 'Hablar con Guía Terra IA',
      pathsTitle: 'Elige Tu Ruta Guiada',
      path1Role: 'Agricultor y Propietario',
      path1Goal: 'Encuentra los mejores cultivos para tu suelo y ahorra 45% de agua',
      path2Role: 'Ingeniero Solar y Energético',
      path2Goal: 'Modela generación fotovoltaica, eólica y microrredes híbridas',
      path3Role: 'Inversor y Planificador',
      path3Goal: 'Genera estudios de viabilidad, modelos ROI y hojas de ruta',
    },
    aiChat: {
      subtitle: 'Basado en física local y conjuntos de datos científicos',
      onlineLabel: 'En línea',
      offlineLabel: 'Modo sin conexión (Requiere clave API)',
      newConversation: 'Nueva conversación',
      generating: 'Terra IA está generando respuesta...',
      stop: 'Detener',
      suggestions: 'Sugerencias:',
      inputPlaceholder: 'Pregunta a Terra IA sobre cultivos, energía solar, clima o proyectos...',
      selectedSiteFallback: 'tu sitio seleccionado',
      stoppedMsg: 'Generación de respuesta detenida.',
      noResponse: 'No se recibió respuesta.',
      requestFailedToast: 'Error en la consulta de IA',
      backendUnreachable: 'No se puede conectar con el servidor de Terra IA. Verifica que el backend esté activo.',
      openStudio: 'Abrir Estudio de Proyectos',
      exploreLivingEarth: 'Explorar Tierra Viva',
      greetingTemplate:
        '¡Hola! Soy **Guía Terra IA**, tu asistente de inteligencia ambiental y proyectos. Estoy conectado a los datos climáticos de **{location}** (Latitud: {lat}, Longitud: {lon}). ¡Pregúntame sobre energía solar, cultivos, ahorro de agua o diseño de proyectos!',
      quickPrompts: [
        'Analizar aptitud agrícola y potencial solar aquí',
        'Comparar rendimientos solares y eólicos en este punto',
        'Explicar la diferencia entre NDVI y EVI',
        'Ayudarme a diseñar un modelo de negocio agrícola sostenible',
      ],
    },
  },
  de: {
    shell: {
      planetaryPlatform: 'Planetare KI-Plattform',
      platformNav: 'Plattform-Navigation',
      coreEngines: 'Wissenschaftliche Module',
      livingEarth: 'Lebende Erde',
      projectStudio: 'Projekt-Studio',
      noLocation: 'Kein Standort gewählt',
      changeLocation: 'Ändern',
      clickToChangeLocation: 'Klicken, um Standort auf der Weltkarte zu ändern',
      toggleTheme: 'Erscheinungsbild wechseln',
      terraAiGuide: 'Terra KI-Berater',
      closeAiGuide: 'Terra KI-Berater schließen',
      versionTag: 'Terra Intelligence v1.0',
    },
    home: {
      brandSubtitle: 'Planetare Umweltintelligenz',
      heroBadge: 'Basierend auf NASA POWER • FAO-56 • IPCC AR6 • Sentinel NDVI',
      heroTitle: 'Das klimasmarte Entscheidungs-OS für Landflächen',
      heroSubtitle:
        'Verwandeln Sie beliebige Koordinaten auf der Erde in 60 Sekunden in einen verifizierten, klimaresilienten Agrar- und Erneuerbare-Energien-Plan.',
      ctaStudio: 'Projekt-Studio starten',
      ctaLivingEarth: 'Lebende Erde erkunden',
      ctaAiGuide: 'Terra KI-Berater fragen',
      archEyebrow: 'Kernarchitektur der Plattform',
      archTitle: 'Drei zentrale Erlebnisse',
      exp1Title: '1. Observatorium Lebende Erde',
      exp1Desc:
        'Untersuchen Sie globale Datenschichten – Solar-GHI, Klima, Wind, Boden-pH, Satelliten-NDVI und Wasserstress – an jedem Ort der Erde.',
      exp1Cta: 'Lebende Erde erkunden',
      exp2Title: '2. Terra Projekt-Studio',
      exp2Desc:
        'Entwerfen Sie bankfähige Agrar-Solar-Projekte in 7 Schritten: CAPEX/OPEX-Modelle, Business Canvas und Szenariovergleich.',
      exp2Cta: 'Projekt-Studio starten',
      exp3Title: '3. Terra KI-Berater',
      exp3Desc:
        'Mehrsprachiger Gesprächspartner für Landwirte, Ingenieure und Planer, der komplexe Wissenschaft in klare Schritte übersetzt.',
      exp3Cta: 'Terra KI-Berater fragen',
      pathsTitle: 'Wählen Sie Ihren geführten Pfad',
      path1Role: 'Landwirt & Grundbesitzer',
      path1Goal: 'Finden Sie optimale Kulturen und sparen Sie bis zu 45 % Bewässerungswasser',
      path2Role: 'Solar- & Energieingenieur',
      path2Goal: 'Modellieren Sie PV-Erträge, Windkapazität und hybride Mikronetze',
      path3Role: 'Investor & Projektplaner',
      path3Goal: 'Erstellen Sie Machbarkeitsstudien, ROI-Modelle und Projektfahrpläne',
    },
    aiChat: {
      subtitle: 'Fundiert durch Standortphysik und wissenschaftliche Datensätze',
      onlineLabel: 'Online',
      offlineLabel: 'Offline-Modus (API-Schlüssel erforderlich)',
      newConversation: 'Neues Gespräch',
      generating: 'Terra KI erstellt Antwort...',
      stop: 'Stopp',
      suggestions: 'Vorschläge:',
      inputPlaceholder: 'Fragen Sie Terra KI zu Kulturen, Solarenergie, Klima oder Projekten...',
      selectedSiteFallback: 'Ihr gewählter Standort',
      stoppedMsg: 'Antwortgenerierung gestoppt.',
      noResponse: 'Keine Antwort erhalten.',
      requestFailedToast: 'KI-Anfrage fehlgeschlagen',
      backendUnreachable: 'Terra KI-Backend nicht erreichbar. Bitte prüfen Sie, ob der Server läuft.',
      openStudio: 'Projekt-Studio öffnen',
      exploreLivingEarth: 'Lebende Erde erkunden',
      greetingTemplate:
        'Hallo! Ich bin der **Terra KI-Berater**, Ihr Begleiter für Umweltintelligenz und Projektplanung. Ich nutze Klimadaten für **{location}** (Breite: {lat}, Länge: {lon}). Fragen Sie mich zu Solarenergie, Anbaueignung, Wassereinsparung oder Projektplanung!',
      quickPrompts: [
        'Agrareignung & Solarpotenzial für diesen Standort analysieren',
        'Solar- und Windenergieerträge hier vergleichen',
        'Unterschied zwischen NDVI und EVI erklären',
        'Nachhaltiges Farm-Geschäftsmodell entwerfen',
      ],
    },
  },
  tr: {
    shell: {
      planetaryPlatform: 'Yapay Zeka Gezegen Platformu',
      platformNav: 'Platform Gezintisi',
      coreEngines: 'Bilimsel Motorlar',
      livingEarth: 'Canlı Dünya',
      projectStudio: 'Proje Stüdyosu',
      noLocation: 'Konum seçilmedi',
      changeLocation: 'Değiştir',
      clickToChangeLocation: 'Küresel Haritada konumu değiştirmek için tıklayın',
      toggleTheme: 'Görünüm temasını değiştir',
      terraAiGuide: 'Terra Yapay Zeka Rehberi',
      closeAiGuide: 'Terra Yapay Zeka Rehberini Kapat',
      versionTag: 'Terra Intelligence v1.0',
    },
    home: {
      brandSubtitle: 'Gezegensel Çevre Zekası',
      heroBadge: 'NASA POWER Klimatolojisi • FAO-56 • IPCC AR6 • Sentinel NDVI ile Güçlendirildi',
      heroTitle: 'İklim Akıllı Arazi Karar İşletim Sistemi',
      heroSubtitle:
        'Dünya üzerindeki herhangi bir koordinatı 60 saniyede doğrulanmış, iklime dayanıklı bir tarım ve yenilenebilir enerji planına dönüştürün.',
      ctaStudio: 'Proje Stüdyosunu Başlat',
      ctaLivingEarth: 'Canlı Dünyayı Keşfet',
      ctaAiGuide: 'Terra Rehbere Sor',
      archEyebrow: 'Temel Platform Mimarisi',
      archTitle: 'Üç Temel Deneyim',
      exp1Title: '1. Canlı Dünya Gözlemevi',
      exp1Desc:
        'Dünyanın herhangi bir yerinde canlı katmanları inceleyin — Güneş GHI, İklim, Rüzgar, Toprak pH, Uydu NDVI ve Su Stresi.',
      exp1Cta: 'Canlı Dünyayı Keşfet',
      exp2Title: '2. Terra Proje Stüdyosu',
      exp2Desc:
        '7 aşamada tarım-güneş ve sürdürülebilirlik projeleri tasarlayın: CAPEX/OPEX finansal modelleri, iş kanvası ve senaryo karşılaştırması.',
      exp2Cta: 'Proje Stüdyosunu Başlat',
      exp3Title: '3. Terra Yapay Zeka Rehberi',
      exp3Desc:
        'Çiftçiler, mühendisler ve planlamacılar için karmaşık bilimi net eylemlere dönüştüren çok dilli sohbet rehberi.',
      exp3Cta: 'Terra Rehbere Sor',
      pathsTitle: 'Rehberli Yolunuzu Seçin',
      path1Role: 'Çiftçi ve Arazi Sahibi',
      path1Goal: 'Toprağınız için en uygun ürünleri bulun ve sulama suyunda %45 tasarruf edin',
      path2Role: 'Güneş ve Enerji Mühendisi',
      path2Goal: 'PV verimi, rüzgar kapasite faktörleri ve hibrit mikro şebekeleri modelleyin',
      path3Role: 'Yatırımcı ve Proje Planlayıcı',
      path3Goal: 'Eksiksiz fizibilite çalışmaları, ROI modelleri ve yol haritaları oluşturun',
    },
    aiChat: {
      subtitle: 'Konum fiziği ve bilimsel veri setlerine dayalıdır',
      onlineLabel: 'Çevrimiçi',
      offlineLabel: 'Çevrimdışı Yedek Mod (API Anahtarı Gerekli)',
      newConversation: 'Yeni sohbet',
      generating: 'Terra Yapay Zeka yanıt oluşturuyor...',
      stop: 'Durdur',
      suggestions: 'Öneriler:',
      inputPlaceholder: 'Ürünler, güneş enerjisi, iklim veya projeler hakkında Terra AI’a sorun...',
      selectedSiteFallback: 'seçilen konumunuz',
      stoppedMsg: 'Yanıt oluşturma durduruldu.',
      noResponse: 'Yanıt alınamadı.',
      requestFailedToast: 'Yapay zeka danışma isteği başarısız oldu',
      backendUnreachable: 'Terra AI sunucusuna ulaşılamıyor. Lütfen arka uç sunucusunun çalıştığını doğrulayın.',
      openStudio: 'Proje Stüdyosunu Aç',
      exploreLivingEarth: 'Canlı Dünyayı Keşfet',
      greetingTemplate:
        'Merhaba! Ben **Terra Yapay Zeka Rehberi**, çevre zekası ve proje danışmanınızım. **{location}** (Enlem: {lat}, Boylam: {lon}) iklim gözlemlerine bağlıyım. Güneş enerjisi, ürün uygunluğu, su tasarrufu veya proje tasarımı hakkında her şeyi sorabilirsiniz!',
      quickPrompts: [
        'Bu konum için tarımsal uygunluk ve güneş potansiyelini analiz et',
        'Buradaki güneş ve rüzgar enerjisi verimlerini karşılaştır',
        'NDVI ile EVI arasındaki farkı açıkla',
        'Sürdürülebilir bir çiftlik iş modeli tasarlamama yardım et',
      ],
    },
  },
  pt: {
    shell: {
      planetaryPlatform: 'Plataforma IA Planetária',
      platformNav: 'Navegação da Plataforma',
      coreEngines: 'Motores Científicos',
      livingEarth: 'Terra Viva',
      projectStudio: 'Estúdio de Projetos',
      noLocation: 'Nenhum local selecionado',
      changeLocation: 'Alterar',
      clickToChangeLocation: 'Clique para alterar o local no Mapa Global',
      toggleTheme: 'Alternar tema claro/escuro',
      terraAiGuide: 'Guia Terra IA',
      closeAiGuide: 'Fechar Guia Terra IA',
      versionTag: 'Terra Intelligence v1.0',
    },
    home: {
      brandSubtitle: 'Inteligência Ambiental Planetária',
      heroBadge: 'Impulsionado por NASA POWER • FAO-56 • IPCC AR6 • Sentinel NDVI',
      heroTitle: 'O Sistema Operacional de Decisão Climática para Terras',
      heroSubtitle:
        'Transforme qualquer coordenada da Terra em um plano agrícola e de energia renovável verificado e resiliente ao clima em 60 segundos.',
      ctaStudio: 'Abrir Estúdio de Projetos',
      ctaLivingEarth: 'Explorar Terra Viva',
      ctaAiGuide: 'Perguntar ao Guia Terra IA',
      archEyebrow: 'Arquitetura Central',
      archTitle: 'Três Experiências Essenciais',
      exp1Title: '1. Observatório Terra Viva',
      exp1Desc:
        'Inspecione camadas planetárias ao vivo — irradiância solar GHI, clima, vento, pH do solo, NDVI por satélite e estresse hídrico — em qualquer lugar.',
      exp1Cta: 'Explorar Terra Viva',
      exp2Title: '2. Estúdio de Projetos Terra',
      exp2Desc:
        'Projete empreendimentos agro-solares viáveis em 7 etapas: modelos financeiros CAPEX/OPEX, canvas de negócios e comparação de cenários.',
      exp2Cta: 'Abrir Estúdio de Projetos',
      exp3Title: '3. Guia Terra IA',
      exp3Desc:
        'Companheiro conversacional multilíngue para agricultores, engenheiros e planejadores, traduzindo ciência complexa em ações claras.',
      exp3Cta: 'Falar com Guia Terra IA',
      pathsTitle: 'Escolha Seu Caminho Guiado',
      path1Role: 'Agricultor e Proprietário',
      path1Goal: 'Encontre as melhores culturas para seu solo e reduza a água em 45%',
      path2Role: 'Engenheiro Solar e de Energia',
      path2Goal: 'Modele geração fotovoltaica, fatores eólicos e microrredes híbridas',
      path3Role: 'Investidor e Planejador',
      path3Goal: 'Gere estudos de viabilidade completos, modelos de ROI e roteiros',
    },
    aiChat: {
      subtitle: 'Baseado na física local e conjuntos de dados científicos',
      onlineLabel: 'Online',
      offlineLabel: 'Modo Offline (Chave API necessária)',
      newConversation: 'Nova conversa',
      generating: 'Terra IA está gerando a resposta...',
      stop: 'Parar',
      suggestions: 'Sugestões:',
      inputPlaceholder: 'Pergunte à Terra IA sobre culturas, energia solar, clima ou projetos...',
      selectedSiteFallback: 'seu local selecionado',
      stoppedMsg: 'Geração de resposta interrompida.',
      noResponse: 'Nenhuma resposta recebida.',
      requestFailedToast: 'Falha na solicitação de consulta IA',
      backendUnreachable: 'Não foi possível conectar ao servidor Terra IA. Verifique se o backend está em execução.',
      openStudio: 'Abrir Estúdio de Projetos',
      exploreLivingEarth: 'Explorar Terra Viva',
      greetingTemplate:
        'Olá! Eu sou o **Guia Terra IA**, seu assistente de inteligência ambiental e projetos. Estou conectado às observações climáticas de **{location}** (Latitude: {lat}, Longitude: {lon}). Pergunte sobre energia solar, aptidão agrícola, economia de água ou criação de projetos!',
      quickPrompts: [
        'Analisar aptidão agrícola e potencial solar para este local',
        'Comparar rendimentos de energia solar e eólica aqui',
        'Explicar a diferença entre NDVI e EVI',
        'Ajudar a criar um modelo de negócio agrícola sustentável',
      ],
    },
  },
  zh: {
    shell: {
      planetaryPlatform: '行星级 AI 智能平台',
      platformNav: '平台导航',
      coreEngines: '科学计算引擎',
      livingEarth: '活力地球',
      projectStudio: '项目工作室',
      noLocation: '未选择位置',
      changeLocation: '更改',
      clickToChangeLocation: '点击在全球地图上更改位置',
      toggleTheme: '切换明暗主题',
      terraAiGuide: 'Terra AI 顾问',
      closeAiGuide: '关闭 Terra AI 顾问',
      versionTag: 'Terra Intelligence v1.0',
    },
    home: {
      brandSubtitle: '行星环境智能与可持续发展',
      heroBadge: '基于 NASA POWER 气象 • FAO-56 • IPCC AR6 • Sentinel NDVI',
      heroTitle: '气候智能型土地决策操作系统',
      heroSubtitle:
        '在 60 秒内将地球上的任意坐标转化为经科学验证、具有气候韧性的农业与可再生能源规划方案。',
      ctaStudio: '启动项目工作室',
      ctaLivingEarth: '探索活力地球',
      ctaAiGuide: '咨询 Terra AI 顾问',
      archEyebrow: '核心平台架构',
      archTitle: '三大核心体验',
      exp1Title: '1. 活力地球观测台',
      exp1Desc:
        '实时查看全球任一地点的太阳总辐射 (GHI)、气候、风速、土壤 pH、卫星 NDVI 与水资源胁迫图层。',
      exp1Cta: '探索活力地球',
      exp2Title: '2. Terra 项目工作室',
      exp2Desc:
        '通过 7 个步骤设计可融资的农光互补与可持续发展项目：CAPEX/OPEX 财务模型、商业画布与多情景对比。',
      exp2Cta: '启动项目工作室',
      exp3Title: '3. Terra AI 智能顾问',
      exp3Desc:
        '专为农户、工程师与规划师打造的多语言对话助手，将复杂科学转化为清晰可执行的决策。',
      exp3Cta: '咨询 Terra AI 顾问',
      pathsTitle: '选择您的快速引导路径',
      path1Role: '农户与土地所有者',
      path1Goal: '匹配最适宜土壤的作物品种并节省高达 45% 的灌溉用水',
      path2Role: '光伏与能源工程师',
      path2Goal: '精确模拟光伏发电量、风电容量系数与混合微电网',
      path3Role: '投资者与项目规划师',
      path3Goal: '在数分钟内生成完整的可行性研究、ROI 模型与实施路线图',
    },
    aiChat: {
      subtitle: '基于地理位置物理参数与真实科学数据集',
      onlineLabel: '在线',
      offlineLabel: '离线备用模式（需要配置 API 密钥）',
      newConversation: '新建对话',
      generating: 'Terra AI 正在生成回复...',
      stop: '停止',
      suggestions: '推荐问题：',
      inputPlaceholder: '向 Terra AI 咨询作物、光伏发电、气候风险或项目规划...',
      selectedSiteFallback: '您选择的地点',
      stoppedMsg: '已停止生成回复。',
      noResponse: '未收到回复内容。',
      requestFailedToast: 'AI 咨询请求失败',
      backendUnreachable: '无法连接到 Terra AI 后端服务，请确认后端服务器正在运行。',
      openStudio: '打开项目工作室',
      exploreLivingEarth: '探索活力地球',
      greetingTemplate:
        '您好！我是 **Terra AI 智能顾问**，您的环境智能与项目规划助手。我已关联 **{location}**（纬度：{lat}，经度：{lon}）的气候观测数据。欢迎咨询光伏发电、作物适宜性、节水灌溉或项目方案设计！',
      quickPrompts: [
        '分析该地点的农业适宜性与光伏发电潜力',
        '对比此处的太阳能与风能发电收益',
        '解释 NDVI 与 EVI 植被指数的区别',
        '帮我设计一个可持续农场商业模式',
      ],
    },
  },
  ru: {
      "shell": {
          "planetaryPlatform": "Планетарная ИИ-платформа",
          "platformNav": "Навигация по платформе",
          "coreEngines": "Ядро системы",
          "livingEarth": "Живая Земля",
          "projectStudio": "Проектная студия",
          "noLocation": "Локация не выбрана",
          "changeLocation": "Изменить",
          "clickToChangeLocation": "Нажмите, чтобы изменить локацию на глобальной карте",
          "toggleTheme": "Переключить тему оформления",
          "terraAiGuide": "ИИ-помощник Terra",
          "closeAiGuide": "Закрыть ИИ-помощник Terra",
          "versionTag": "Terra Intelligence v1.0"
      },
      "home": {
          "brandSubtitle": "Планетарный экологический интеллект",
          "heroBadge": "На базе NASA POWER Climatology • FAO-56 • IPCC AR6 • Sentinel NDVI",
          "heroTitle": "Операционная система климатически устойчивых решений для земли",
          "heroSubtitle": "Превратите любые координаты на Земле в проверенный план устойчивого сельского хозяйства и возобновляемой энергетики за 60 секунд.",
          "ctaStudio": "Запустить Проектную студию",
          "ctaLivingEarth": "Исследовать Живую Землю",
          "ctaAiGuide": "Спросить ИИ-помощника Terra",
          "archEyebrow": "Архитектура платформы",
          "archTitle": "Три ключевых инструмента",
          "exp1Title": "1. Обсерватория «Живая Земля»",
          "exp1Desc": "Анализируйте интерактивные планетарные слои: солнечную радиацию (GHI), климат, ветер, pH почвы, спутниковый индекс NDVI и водный стресс в любой точке мира.",
          "exp1Cta": "Исследовать Живую Землю",
          "exp2Title": "2. Проектная студия Terra",
          "exp2Desc": "Проектируйте банковские агроэнергетические и экологические проекты в 7 этапов: финансовые модели CAPEX/OPEX, бизнес-модель и сравнение сценариев.",
          "exp2Cta": "Запустить Проектную студию",
          "exp3Title": "3. ИИ-помощник Terra",
          "exp3Desc": "Многоязычный интерактивный ассистент для аграриев, инженеров и планировщиков, переводящий сложные научные данные в четкие действия.",
          "exp3Cta": "Спросить ИИ-помощника Terra",
          "pathsTitle": "Выберите сценарий использования",
          "path1Role": "Фермер и землевладелец",
          "path1Goal": "Подберите лучшие культуры для вашей почвы и сократите полив на 45%",
          "path2Role": "Инженер-энергетик",
          "path2Goal": "Моделируйте выработку СЭС, коэффициенты использования мощности ветрогенераторов и гибридные микросети",
          "path3Role": "Инвестор и планировщик проектов",
          "path3Goal": "Генерируйте полные ТЭО, модели ROI и дорожные карты"
      },
      "aiChat": {
          "subtitle": "Основано на физических законах и научных базах данных",
          "onlineLabel": "В сети",
          "offlineLabel": "Автономный режим (требуется API-ключ)",
          "newConversation": "Новый диалог",
          "generating": "Terra AI генерирует ответ...",
          "stop": "Остановить",
          "suggestions": "Подсказки:",
          "inputPlaceholder": "Спросите Terra AI о культурах, солнечной энергетике, климате или проектах...",
          "selectedSiteFallback": "выбранный участок",
          "stoppedMsg": "Генерация ответа остановлена.",
          "noResponse": "Ответ не получен.",
          "requestFailedToast": "Ошибка запроса к консультанту ИИ",
          "backendUnreachable": "Не удалось связаться с серверной службой Terra AI. Пожалуйста, убедитесь, что бэкенд-сервер запущен.",
          "openStudio": "Открыть Project Studio",
          "exploreLivingEarth": "Исследовать Живую Землю",
          "greetingTemplate": "Здравствуйте! Я **Terra AI Guide**, ваш помощник по экологической аналитике и реализации проектов. Я опираюсь на климатологические наблюдения для точки **{location}** (Широта: {lat}, Долгота: {lon}). Задайте мне любой вопрос о солнечной энергетике, пригодности культур, водосбережении или проектировании комплексного проекта!",
          "quickPrompts": [
              "Проанализировать пригодность для сельского хозяйства и потенциал солнечной энергетики для этого места",
              "Сравнить выработку солнечной и ветровой энергии в этой точке",
              "Объяснить разницу между NDVI и EVI",
              "Помочь разработать бизнес-модель устойчивого фермерского хозяйства"
          ]
      }
  },
};
