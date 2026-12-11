export interface OnboardingAndBrandTranslations {
  authGate: {
    badge: string;
    title: string;
    subtitle: string;
    signInBtn: string;
    createAccountBtn: string;
    orDivider: string;
    continueGuestBtn: string;
    guestNote: string;
    guestLabel: string;
  };
  roleOnboarding: {
    badge: string;
    title: string;
    subtitle: string;
    switchRoleLabel: string;
    recommendedBadge: string;
    roles: {
      investor: { title: string; desc: string; badge: string };
      farmer: { title: string; desc: string; badge: string };
      planner: { title: string; desc: string; badge: string };
      judge: { title: string; desc: string; badge: string };
    };
  };
  heroPreview: {
    liveTelemetryLabel: string;
    siteLabel: string;
    moistureLabel: string;
    solarLabel: string;
    roiLabel: string;
    co2Label: string;
    activeStatus: string;
  };
}

export const ONBOARDING_AND_BRAND_TRANSLATIONS: Record<string, OnboardingAndBrandTranslations> = {
  en: {
    authGate: {
      badge: 'Workspace Access Gate',
      title: 'Welcome to Terra Intelligence',
      subtitle: 'Sign in to sync your land projects & reports, or explore the full Climate-Tech OS as a guest.',
      signInBtn: 'Sign In to Account',
      createAccountBtn: 'Create Free Account',
      orDivider: 'or explore immediately',
      continueGuestBtn: 'Continue as Guest',
      guestNote: 'Full access to all 15 scientific modules & live simulators. Progress saved locally.',
      guestLabel: 'Guest Mode',
    },
    roleOnboarding: {
      badge: 'Personalized Decision OS',
      title: 'How will you use Terra Intelligence?',
      subtitle: 'Select your primary role so we tailor your Dashboard KPIs and recommended workflow.',
      switchRoleLabel: 'Switch Role',
      recommendedBadge: 'Tailored For You',
      roles: {
        investor: {
          title: 'Investor / Land Developer',
          desc: 'Focuses on ROI, CAPEX/OPEX models, bankable feasibility & climate risk.',
          badge: 'ROI & Feasibility',
        },
        farmer: {
          title: 'Farm Owner / Agronomist',
          desc: 'Focuses on Smart Irrigation, Soil Health, Crop Suitability & Live IoT Telemetry.',
          badge: 'Field & Irrigation',
        },
        planner: {
          title: 'Renewable Energy & Sustainability Planner',
          desc: 'Focuses on Solar/Wind yield, Carbon Credits & Digital Twin scenarios.',
          badge: 'Energy & Carbon',
        },
        judge: {
          title: 'Competition Judge / Evaluator',
          desc: 'Launches the guided 3-step Interactive Live Tour on a real desert reclamation site.',
          badge: 'Interactive Tour',
        },
      },
    },
    heroPreview: {
      liveTelemetryLabel: 'Live Planetary & Field Node',
      siteLabel: 'Toshka Reclamation • 22.62°N, 31.65°E',
      moistureLabel: 'Root-Zone Moisture',
      solarLabel: 'Solar GHI Yield',
      roiLabel: 'Projected Net ROI',
      co2Label: 'CO₂ Abatement',
      activeStatus: 'AI Engine Operational',
    },
  },
  ar: {
    authGate: {
      badge: 'بوابة الدخول إلى المنصة',
      title: 'مرحباً بك في تيرا إنتليجنس',
      subtitle: 'سجّل الدخول لمزامنة مشاريعك وتقاريرك، أو استكشف نظام القرار المناخي الكامل كضيف.',
      signInBtn: 'تسجيل الدخول',
      createAccountBtn: 'إنشاء حساب جديد',
      orDivider: 'أو ابدأ الاستكشاف فوراً',
      continueGuestBtn: 'المتابعة كضيف',
      guestNote: 'وصول كامل لجميع الوحدات العلمية الـ 15 والمحاكيات الحية مع حفظ محلي للبيانات.',
      guestLabel: 'وضع الضيف',
    },
    roleOnboarding: {
      badge: 'تخصيص نظام القرار',
      title: 'كيف ستستخدم منصة تيرا إنتليجنس؟',
      subtitle: 'اختر دورك الأساسي لنخصّص لك مؤشرات لوحة التحكم ومسار العمل الأنسب لاحتياجاتك.',
      switchRoleLabel: 'تغيير الدور',
      recommendedBadge: 'مخصّص لدورك',
      roles: {
        investor: {
          title: 'مستثمر / مطوّر أراضٍ',
          desc: 'يركز على العائد ROI، التكاليف الرأسمالية والتشغيلية، ودراسات الجدوى والمخاطر.',
          badge: 'العائد والجدوى',
        },
        farmer: {
          title: 'صاحب مزرعة / مهندس زراعي',
          desc: 'يركز على الري الذكي، صحة التربة والنبات، المحاصيل، وحساسات الحقل الحية.',
          badge: 'الحقل والري',
        },
        planner: {
          title: 'مخطط طاقة متجددة واستدامة',
          desc: 'يركز على الطاقة الشمسية والرياح، أرصدة الكربون، ومحاكاة التوأم الرقمي.',
          badge: 'الطاقة والكربون',
        },
        judge: {
          title: 'عضو لجنة تحكيم / مُقيّم',
          desc: 'يبدأ الجولة التفاعلية الحية من 3 خطوات على موقع استصلاح صحراوي حقيقي.',
          badge: 'جولة تفاعلية',
        },
      },
    },
    heroPreview: {
      liveTelemetryLabel: 'عقدة القياس الكوكبية والحقلية الحية',
      siteLabel: 'استصلاح توشكى • 22.62° شمالاً، 31.65° شرقاً',
      moistureLabel: 'رطوبة منطقة الجذور',
      solarLabel: 'الإشعاع الشمسي GHI',
      roiLabel: 'صافي العائد المتوقع ROI',
      co2Label: 'خفض الانبعاثات CO₂',
      activeStatus: 'محرك الذكاء يعمل',
    },
  },
  fr: {
    authGate: {
      badge: 'Portail d’Accès',
      title: 'Bienvenue sur Terra Intelligence',
      subtitle: 'Connectez-vous pour synchroniser vos projets ou explorez le système complet en tant qu’invité.',
      signInBtn: 'Se Connecter',
      createAccountBtn: 'Créer un Compte',
      orDivider: 'ou explorer immédiatement',
      continueGuestBtn: 'Continuer en tant qu’Invité',
      guestNote: 'Accès complet aux 15 modules scientifiques et simulateurs en direct.',
      guestLabel: 'Mode Invité',
    },
    roleOnboarding: {
      badge: 'Système Personnalisé',
      title: 'Comment utiliserez-vous Terra Intelligence ?',
      subtitle: 'Sélectionnez votre rôle pour adapter votre tableau de bord et vos indicateurs clés.',
      switchRoleLabel: 'Changer de Rôle',
      recommendedBadge: 'Adapté pour Vous',
      roles: {
        investor: {
          title: 'Investisseur / Promoteur Foncier',
          desc: 'Axé sur le ROI, modèles CAPEX/OPEX, faisabilité bancable et risques.',
          badge: 'ROI & Faisabilité',
        },
        farmer: {
          title: 'Agriculteur / Agronome',
          desc: 'Axé sur l’irrigation intelligente, santé des sols, cultures et télémétrie IoT.',
          badge: 'Terrain & Irrigation',
        },
        planner: {
          title: 'Planificateur Énergie & Durabilité',
          desc: 'Axé sur le solaire/éolien, crédits carbone et jumeau numérique.',
          badge: 'Énergie & Carbone',
        },
        judge: {
          title: 'Jury / Évaluateur',
          desc: 'Lance la Visite Interactive en Direct en 3 étapes sur un site réel.',
          badge: 'Visite en Direct',
        },
      },
    },
    heroPreview: {
      liveTelemetryLabel: 'Nœud Planétaire & Terrain en Direct',
      siteLabel: 'Toshka • 22,62°N, 31,65°E',
      moistureLabel: 'Humidité Racinaire',
      solarLabel: 'Rendement Solaire GHI',
      roiLabel: 'ROI Net Projeté',
      co2Label: 'Réduction CO₂',
      activeStatus: 'Moteur IA Actif',
    },
  },
  es: {
    authGate: {
      badge: 'Puerta de Acceso',
      title: 'Bienvenido a Terra Intelligence',
      subtitle: 'Inicia sesión para sincronizar tus proyectos o explora toda la plataforma como invitado.',
      signInBtn: 'Iniciar Sesión',
      createAccountBtn: 'Crear Cuenta Gratis',
      orDivider: 'o explorar inmediatamente',
      continueGuestBtn: 'Continuar como Invitado',
      guestNote: 'Acceso completo a los 15 módulos científicos y simuladores en vivo.',
      guestLabel: 'Modo Invitado',
    },
    roleOnboarding: {
      badge: 'OS Personalizado',
      title: '¿Cómo utilizarás Terra Intelligence?',
      subtitle: 'Selecciona tu rol principal para adaptar tus KPIs y flujo de trabajo.',
      switchRoleLabel: 'Cambiar Rol',
      recommendedBadge: 'Adaptado a Ti',
      roles: {
        investor: {
          title: 'Inversor / Desarrollador de Tierras',
          desc: 'Enfocado en ROI, CAPEX/OPEX, viabilidad financiera y riesgo climático.',
          badge: 'ROI y Viabilidad',
        },
        farmer: {
          title: 'Agricultor / Agrónomo',
          desc: 'Enfocado en riego inteligente, salud del suelo, cultivos y telemetría IoT.',
          badge: 'Campo y Riego',
        },
        planner: {
          title: 'Planificador de Energía y Sostenibilidad',
          desc: 'Enfocado en energía solar/eólica, créditos de carbono y gemelo digital.',
          badge: 'Energía y Carbono',
        },
        judge: {
          title: 'Jurado / Evaluador',
          desc: 'Inicia el Recorrido Interactivo en Vivo de 3 pasos en un sitio real.',
          badge: 'Recorrido en Vivo',
        },
      },
    },
    heroPreview: {
      liveTelemetryLabel: 'Nodo Planetario y de Campo en Vivo',
      siteLabel: 'Toshka • 22.62°N, 31.65°E',
      moistureLabel: 'Humedad Radicular',
      solarLabel: 'Irradiancia Solar GHI',
      roiLabel: 'ROI Neto Proyectado',
      co2Label: 'Reducción de CO₂',
      activeStatus: 'Motor IA Operativo',
    },
  },
  de: {
    authGate: {
      badge: 'Zugangsportal',
      title: 'Willkommen bei Terra Intelligence',
      subtitle: 'Melden Sie sich an, um Projekte zu synchronisieren, oder erkunden Sie alles als Gast.',
      signInBtn: 'Anmelden',
      createAccountBtn: 'Kostenlos Registrieren',
      orDivider: 'oder direkt starten',
      continueGuestBtn: 'Als Gast fortfahren',
      guestNote: 'Voller Zugriff auf alle 15 wissenschaftlichen Module & Live-Simulatoren.',
      guestLabel: 'Gastmodus',
    },
    roleOnboarding: {
      badge: 'Personalisiertes OS',
      title: 'Wie möchten Sie Terra Intelligence nutzen?',
      subtitle: 'Wählen Sie Ihre Rolle, damit wir Dashboard-KPIs und Workflows passend hervorheben.',
      switchRoleLabel: 'Rolle wechseln',
      recommendedBadge: 'Für Sie angepasst',
      roles: {
        investor: {
          title: 'Investor / Projektentwickler',
          desc: 'Fokus auf ROI, CAPEX/OPEX-Modelle, Machbarkeit & Klimarisiko.',
          badge: 'ROI & Machbarkeit',
        },
        farmer: {
          title: 'Landwirt / Agronom',
          desc: 'Fokus auf smarte Bewässerung, Bodengesundheit, Kulturen & IoT-Telemetrie.',
          badge: 'Feld & Bewässerung',
        },
        planner: {
          title: 'Energie- & Nachhaltigkeitsplaner',
          desc: 'Fokus auf Solar/Wind, CO₂-Zertifikate & Digitalen Zwilling.',
          badge: 'Energie & CO₂',
        },
        judge: {
          title: 'Jury / Gutachter',
          desc: 'Startet die geführte 3-Schritte Interaktive Live-Tour an einem realen Standort.',
          badge: 'Live-Tour',
        },
      },
    },
    heroPreview: {
      liveTelemetryLabel: 'Live-Planeten- & Feldknoten',
      siteLabel: 'Toshka • 22.62°N, 31.65°O',
      moistureLabel: 'Wurzelzonenfeuchte',
      solarLabel: 'Solar-GHI-Ertrag',
      roiLabel: 'Prognostizierter Netto-ROI',
      co2Label: 'CO₂-Einsparung',
      activeStatus: 'KI-Engine Aktiv',
    },
  },
  tr: {
    authGate: {
      badge: 'Çalışma Alanı Kapısı',
      title: 'Terra Intelligence’a Hoş Geldiniz',
      subtitle: 'Projelerinizi senkronize etmek için giriş yapın veya misafir olarak tüm platformu keşfedin.',
      signInBtn: 'Hesaba Giriş Yap',
      createAccountBtn: 'Ücretsiz Hesap Oluştur',
      orDivider: 'veya hemen keşfet',
      continueGuestBtn: 'Misafir Olarak Devam Et',
      guestNote: 'Tüm 15 bilimsel modüle ve canlı simülatörlere tam erişim.',
      guestLabel: 'Misafir Modu',
    },
    roleOnboarding: {
      badge: 'Kişiselleştirilmiş Karar OS',
      title: 'Terra Intelligence’ı nasıl kullanacaksınız?',
      subtitle: 'Panel göstergelerini ve önerilen iş akışını size özel uyarlamak için rolünüzü seçin.',
      switchRoleLabel: 'Rolü Değiştir',
      recommendedBadge: 'Size Özel',
      roles: {
        investor: {
          title: 'Yatırımcı / Arazi Geliştirici',
          desc: 'ROI, CAPEX/OPEX modelleri, fizibilite ve iklim riskine odaklanır.',
          badge: 'ROI ve Fizibilite',
        },
        farmer: {
          title: 'Çiftlik Sahibi / Ziraat Mühendisi',
          desc: 'Akıllı sulama, toprak sağlığı, ürünler ve canlı IoT telemetrisine odaklanır.',
          badge: 'Saha ve Sulama',
        },
        planner: {
          title: 'Yenilenebilir Enerji ve Sürdürülebilirlik Planlayıcı',
          desc: 'Güneş/Rüzgar, karbon kredileri ve Dijital İkiz senaryolarına odaklanır.',
          badge: 'Enerji ve Karbon',
        },
        judge: {
          title: 'Jüri / Değerlendirici',
          desc: 'Gerçek bir çöl ıslahı sahasında 3 adımlı Etkileşimli Canlı Turu başlatır.',
          badge: 'Canlı Tur',
        },
      },
    },
    heroPreview: {
      liveTelemetryLabel: 'Canlı Gezegen ve Saha Düğümü',
      siteLabel: 'Toshka • 22.62°K, 31.65°D',
      moistureLabel: 'Kök Bölgesi Nemi',
      solarLabel: 'Güneş GHI Verimi',
      roiLabel: 'Tahmini Net ROI',
      co2Label: 'CO₂ Azaltımı',
      activeStatus: 'YZ Motoru Aktif',
    },
  },
  pt: {
    authGate: {
      badge: 'Portal de Acesso',
      title: 'Bem-vindo ao Terra Intelligence',
      subtitle: 'Entre para sincronizar seus projetos ou explore toda a plataforma como convidado.',
      signInBtn: 'Entrar na Conta',
      createAccountBtn: 'Criar Conta Gratuita',
      orDivider: 'ou explorar agora',
      continueGuestBtn: 'Continuar como Convidado',
      guestNote: 'Acesso completo a todos os 15 módulos científicos e simuladores ao vivo.',
      guestLabel: 'Modo Convidado',
    },
    roleOnboarding: {
      badge: 'OS Personalizado',
      title: 'Como você usará o Terra Intelligence?',
      subtitle: 'Selecione seu papel principal para adaptarmos os KPIs do painel e o fluxo de trabalho.',
      switchRoleLabel: 'Trocar Papel',
      recommendedBadge: 'Sob Medida',
      roles: {
        investor: {
          title: 'Investidor / Desenvolvedor de Terras',
          desc: 'Foco em ROI, CAPEX/OPEX, viabilidade financeira e risco climático.',
          badge: 'ROI e Viabilidade',
        },
        farmer: {
          title: 'Produtor Rural / Agrônomo',
          desc: 'Foco em irrigação inteligente, saúde do solo, culturas e telemetria IoT.',
          badge: 'Campo e Irrigação',
        },
        planner: {
          title: 'Planejador de Energia e Sustentabilidade',
          desc: 'Foco em solar/eólica, créditos de carbono e Gêmeo Digital.',
          badge: 'Energia e Carbono',
        },
        judge: {
          title: 'Jurado / Avaliador',
          desc: 'Inicia o Tour Interativo ao Vivo em 3 etapas em uma área real.',
          badge: 'Tour ao Vivo',
        },
      },
    },
    heroPreview: {
      liveTelemetryLabel: 'Nó Planetário e de Campo ao Vivo',
      siteLabel: 'Toshka • 22.62°N, 31.65°L',
      moistureLabel: 'Umidade Radicular',
      solarLabel: 'Rendimento Solar GHI',
      roiLabel: 'ROI Líquido Projetado',
      co2Label: 'Redução de CO₂',
      activeStatus: 'Motor IA Operacional',
    },
  },
  zh: {
    authGate: {
      badge: '工作区访问入口',
      title: '欢迎使用 Terra Intelligence',
      subtitle: '登录以同步您的土地项目与报告，或以访客身份立即体验完整气候智能平台。',
      signInBtn: '登录账号',
      createAccountBtn: '免费注册账号',
      orDivider: '或立即体验',
      continueGuestBtn: '以访客身份继续',
      guestNote: '完整访问全部 15 个科学模块与实时传感器模拟器，数据本地保存。',
      guestLabel: '访客模式',
    },
    roleOnboarding: {
      badge: '个性化决策系统',
      title: '您将如何使用 Terra Intelligence？',
      subtitle: '选择您的主要角色，我们将为您定制仪表盘核心指标与推荐工作流。',
      switchRoleLabel: '切换角色',
      recommendedBadge: '为您定制',
      roles: {
        investor: {
          title: '投资人 / 土地开发商',
          desc: '聚焦投资回报率 ROI、CAPEX/OPEX 模型、可行性研究与气候风险。',
          badge: 'ROI 与可行性',
        },
        farmer: {
          title: '农场主 / 农艺师',
          desc: '聚焦智能灌溉、土壤健康、作物适配与实时 IoT 田间遥测。',
          badge: '田间与灌溉',
        },
        planner: {
          title: '可再生能源与可持续发展规划师',
          desc: '聚焦光伏/风电发电量、碳信用额与数字孪生多情景模拟。',
          badge: '能源与碳汇',
        },
        judge: {
          title: '竞赛评审 / 评估专家',
          desc: '在真实沙漠垦殖案例上启动 3 步交互式实时导览。',
          badge: '实时导览',
        },
      },
    },
    heroPreview: {
      liveTelemetryLabel: '行星与田间实时传感节点',
      siteLabel: '埃及托什卡 • 22.62°N, 31.65°E',
      moistureLabel: '根区土壤湿度',
      solarLabel: '太阳总辐射 GHI',
      roiLabel: '预计净投资回报率',
      co2Label: '年减碳量 CO₂',
      activeStatus: 'AI 引擎运行中',
    },
  },
  ru: {
      "authGate": {
          "badge": "Шлюз доступа к рабочему пространству",
          "title": "Добро пожаловать в Terra Intelligence",
          "subtitle": "Войдите, чтобы синхронизировать ваши проекты и отчеты по земле, либо изучите полноценную Климат-Тех ОС в качестве гостя.",
          "signInBtn": "Войти в аккаунт",
          "createAccountBtn": "Создать бесплатный аккаунт",
          "orDivider": "или изучить прямо сейчас",
          "continueGuestBtn": "Продолжить как гость",
          "guestNote": "Полный доступ ко всем 15 научным модулям и симуляторам в реальном времени. Прогресс сохраняется локально.",
          "guestLabel": "Гостевой режим"
      },
      "roleOnboarding": {
          "badge": "Персонализированная ОС для принятия решений",
          "title": "Как вы планируете использовать Terra Intelligence?",
          "subtitle": "Выберите вашу основную роль, чтобы мы настроили ключевые показатели (KPI) дашборда и рекомендуемые рабочие процессы.",
          "switchRoleLabel": "Изменить роль",
          "recommendedBadge": "Создано специально для вас",
          "roles": {
              "investor": {
                  "title": "Инвестор / Девелопер земель",
                  "desc": "Фокус на ROI, моделях CAPEX/OPEX, банковской обоснованности и климатических рисках.",
                  "badge": "ROI и рентабельность"
              },
              "farmer": {
                  "title": "Владелец фермы / Агроном",
                  "desc": "Фокус на умном орошении, здоровье почв, пригодности культур и телеметрии IoT в реальном времени.",
                  "badge": "Поле и орошение"
              },
              "planner": {
                  "title": "Планировщик возобновляемой энергетики и устойчивого развития",
                  "desc": "Фокус на выработке солнечной/ветровой энергии, углеродных единицах и сценариях цифровых двойников.",
                  "badge": "Энергетика и углерод"
              },
              "judge": {
                  "title": "Судья / Эксперт конкурса",
                  "desc": "Запуск интерактивного тура из 3 шагов по реальному участку рекультивации пустыни.",
                  "badge": "Интерактивный тур"
              }
          }
      },
      "heroPreview": {
          "liveTelemetryLabel": "Планетарный и полевой узел в реальном времени",
          "siteLabel": "Рекультивация Тошка • 22.62°N, 31.65°E",
          "moistureLabel": "Влажность в корнеобитаемом слое",
          "solarLabel": "Солнечная генерация GHI",
          "roiLabel": "Прогнозируемый чистый ROI",
          "co2Label": "Сокращение выбросов CO₂",
          "activeStatus": "ИИ-модуль активен"
      }
  },
};
