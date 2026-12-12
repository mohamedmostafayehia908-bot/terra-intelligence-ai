export interface LandingShowcaseStrings {
  meetAiBadge: string;
  meetAiTitle: string;
  meetAiDesc: string;
  meetAiCta: string;
  meetAiSamples: string[];
  journeyEyebrow: string;
  journeyTitle: string;
  steps: Array<{ num: string; title: string; desc: string }>;
  startJourneyCta: string;
}

export const LANDING_SHOWCASE_TRANSLATIONS: Record<string, { landingShowcase: LandingShowcaseStrings }> = {
  en: {
    landingShowcase: {
      meetAiBadge: 'Meet Terra AI — Your Smart Advisor',
      meetAiTitle: 'Ask Anything About Your Land, Crops, Water & Solar ROI',
      meetAiDesc:
        'Integrated across every workspace, Terra AI reads your live GPS coordinates, 316-crop limits, and Zero-Hardware soil moisture to give actionable guidance in 9 languages.',
      meetAiCta: 'Sign In & Chat with Terra AI',
      meetAiSamples: [
        'Which of the 316 crops fits my budget & salinity?',
        'How many liters of water does my farm need today?',
        'Generate an investor-ready climate impact summary.',
      ],
      journeyEyebrow: 'Be Part of the Terra Experience',
      journeyTitle: 'How It Works in 4 Simple Steps',
      steps: [
        { num: '01', title: 'Sign Up & Pick Your Role', desc: 'Create your account in 4 guided steps: Name, Email, Country, Language, and Role.' },
        { num: '02', title: 'Pin Your Land (GPS)', desc: 'Auto-detect your location to load NASA climate history and live Sentinel-2 satellite indices.' },
        { num: '03', title: 'Optimize & Monitor', desc: 'Run the 316-crop Reverse Optimizer and track moisture with our Zero-Hardware Virtual Sensor.' },
        { num: '04', title: 'Ask AI & Export PDF', desc: 'Chat with Terra AI and export bankable feasibility & carbon reports in 1 click.' },
      ],
      startJourneyCta: 'Create Account & Start Now',
    },
  },
  ar: {
    landingShowcase: {
      meetAiBadge: 'تعرّف على Terra AI — مساعدك الذكي',
      meetAiTitle: 'اسأل عن أي شيء يخص أرضك، المحاصيل، الري، والطاقة الشمسية',
      meetAiDesc:
        'مساعد ذكي مدمج داخل المنصة يقرأ إحداثيات أرضك وبيانات 316 محصولاً والحساس الافتراضي بدون هاردوير ليجيبك بخطوات عملية بـ 9 لغات.',
      meetAiCta: 'سجّل الدخول وتحدث مع Terra AI',
      meetAiSamples: [
        'ما أفضل محصول من الـ 316 يناسب ميزانيتي وملوحة أرضي؟',
        'كم لتر مياه تحتاجه مزرعتي اليوم؟',
        'لخّص لي الأثر المناخي والعائد المالي للمشروع.',
      ],
      journeyEyebrow: 'جرّب منصة Terra Intelligence بنفسك',
      journeyTitle: 'كيف تبدأ في 4 خطوات واضحة',
      steps: [
        { num: '01', title: 'أنشئ حسابك واختر دورك', desc: 'سجّل اسمك وإيميلك وبلدك ولغتك واختر دورك (مزارع، مستثمر، مخطط طاقة، أو مقيم).' },
        { num: '02', title: 'حدّد أرضك بالـ GPS', desc: 'بضغطة واحدة تجلب المنصة بيانات مناخ ناسا وصور الأقمار الصناعية الحقيقية.' },
        { num: '03', title: 'حسّن وراقب بدون هاردوير', desc: 'شغّل المُحسِّن العكسي لـ 316 محصولاً وتابع رطوبة التربة بالحساس الافتراضي.' },
        { num: '04', title: 'اسأل الذكاء الاصطناعي وصدّر PDF', desc: 'تحدث مع Terra AI واطبع تقرير جدوى متكامل جاهز للتمويل بنقرة واحدة.' },
      ],
      startJourneyCta: 'ابدأ الآن وأنشئ حسابك',
    },
  },
  fr: {
    landingShowcase: {
      meetAiBadge: 'Découvrez Terra AI — Votre Assistant Intelligent',
      meetAiTitle: 'Posez vos questions sur vos terres, cultures, irrigation et ROI solaire',
      meetAiDesc:
        'Intégré à chaque espace, Terra AI lit vos coordonnées GPS, 316 cultures et l’humidité virtuelle du sol pour vous guider en 9 langues.',
      meetAiCta: 'Se connecter et parler à Terra AI',
      meetAiSamples: [
        'Quelle culture parmi 316 convient à mon budget ?',
        'De combien de litres d’eau ma ferme a-t-elle besoin ?',
        'Générer un résumé d’impact climatique.',
      ],
      journeyEyebrow: 'Vivez l’expérience Terra',
      journeyTitle: 'Comment ça marche en 4 étapes simples',
      steps: [
        { num: '01', title: 'Inscription & Rôle', desc: 'Créez votre compte en 4 étapes : Nom, E-mail, Pays, Langue et Rôle.' },
        { num: '02', title: 'Localisation GPS', desc: 'Chargez automatiquement le climat NASA et les indices satellites Sentinel-2.' },
        { num: '03', title: 'Optimiser & Suivre', desc: 'Utilisez l’Optimiseur Inversé (316 cultures) et le Capteur Virtuel sans matériel.' },
        { num: '04', title: 'IA & Rapport PDF', desc: 'Interrogez Terra AI et exportez un rapport de faisabilité en 1 clic.' },
      ],
      startJourneyCta: 'Créer un compte maintenant',
    },
  },
  es: {
    landingShowcase: {
      meetAiBadge: 'Conoce a Terra AI — Tu Asistente Inteligente',
      meetAiTitle: 'Pregunta sobre tu tierra, cultivos, riego y rentabilidad solar',
      meetAiDesc:
        'Integrado en cada espacio, Terra AI lee tus coordenadas GPS, 316 cultivos y humedad virtual del suelo en 9 idiomas.',
      meetAiCta: 'Inicia sesión y chatea con Terra AI',
      meetAiSamples: [
        '¿Qué cultivo de los 316 se adapta a mi presupuesto?',
        '¿Cuántos litros de agua necesita mi finca hoy?',
        'Generar resumen de impacto climático.',
      ],
      journeyEyebrow: 'Sé parte de la experiencia Terra',
      journeyTitle: 'Cómo funciona en 4 pasos simples',
      steps: [
        { num: '01', title: 'Regístrate y elige rol', desc: 'Crea tu cuenta en 4 pasos: Nombre, Correo, País, Idioma y Rol.' },
        { num: '02', title: 'Ubica tu terreno (GPS)', desc: 'Carga automáticamente el clima de NASA e índices satelitales Sentinel-2.' },
        { num: '03', title: 'Optimiza y monitorea', desc: 'Ejecuta el Optimizador Inverso y el Sensor Virtual sin hardware.' },
        { num: '04', title: 'Consulta IA y PDF', desc: 'Habla con Terra AI y exporta informes financieros en 1 clic.' },
      ],
      startJourneyCta: 'Crear cuenta y empezar',
    },
  },
  de: {
    landingShowcase: {
      meetAiBadge: 'Entdecken Sie Terra AI — Ihr smarter Berater',
      meetAiTitle: 'Fragen Sie alles zu Boden, Kulturen, Bewässerung & Solar-ROI',
      meetAiDesc:
        'Terra AI liest Ihre GPS-Koordinaten, 316 Kulturen und die virtuelle Bodenfeuchte für präzise Empfehlungen in 9 Sprachen.',
      meetAiCta: 'Anmelden & mit Terra AI chatten',
      meetAiSamples: [
        'Welche der 316 Kulturen passt zu meinem Budget?',
        'Wie viel Wasser braucht mein Feld heute?',
        'Klima- und ROI-Zusammenfassung erstellen.',
      ],
      journeyEyebrow: 'Erleben Sie Terra Intelligence',
      journeyTitle: 'So funktioniert es in 4 Schritten',
      steps: [
        { num: '01', title: 'Registrieren & Rolle', desc: 'Konto in 4 Schritten erstellen: Name, E-Mail, Land, Sprache & Rolle.' },
        { num: '02', title: 'GPS-Standort wählen', desc: 'Lädt automatisch NASA-Klimadaten und Sentinel-2-Satellitenindizes.' },
        { num: '03', title: 'Optimieren & Prüfen', desc: '316-Kulturen-Optimierer und virtueller Sensor ohne Hardware nutzen.' },
        { num: '04', title: 'KI fragen & PDF', desc: 'Mit Terra AI chatten und Machbarkeitsberichte per Klick exportieren.' },
      ],
      startJourneyCta: 'Jetzt Konto erstellen',
    },
  },
  tr: {
    landingShowcase: {
      meetAiBadge: 'Terra AI ile Tanışın — Akıllı Danışmanınız',
      meetAiTitle: 'Araziniz, Ürünler, Sulama ve Güneş Enerjisi Hakkında Her Şeyi Sorun',
      meetAiDesc:
        'Terra AI, canlı GPS koordinatlarınızı, 316 ürünü ve donanımsız sanal toprak nemini okuyarak 9 dilde rehberlik sunar.',
      meetAiCta: 'Giriş Yap ve Terra AI ile Konuş',
      meetAiSamples: [
        '316 üründen hangisi bütçeme uygun?',
        'Tarlamın bugün kaç litre suya ihtiyacı var?',
        'Yatırımcıya hazır iklim etki özeti oluştur.',
      ],
      journeyEyebrow: 'Terra Deneyimine Katılın',
      journeyTitle: '4 Basit Adımda Nasıl Çalışır?',
      steps: [
        { num: '01', title: 'Kayıt Ol ve Rol Seç', desc: '4 adımda hesabını oluştur: Ad, E-posta, Ülke, Dil ve Rol.' },
        { num: '02', title: 'Arazini İşaretle (GPS)', desc: 'NASA iklim verilerini ve Sentinel-2 uydu analizlerini otomatik yükle.' },
        { num: '03', title: 'Optimize Et ve İzle', desc: '316 ürünlük Tersine Optimizasyonu ve Donanımsız Sanal Sensörü kullan.' },
        { num: '04', title: 'YZ’ye Sor ve PDF Al', desc: 'Terra AI ile konuş ve tek tıkla fizibilite raporu indir.' },
      ],
      startJourneyCta: 'Hemen Hesap Oluştur',
    },
  },
  pt: {
    landingShowcase: {
      meetAiBadge: 'Conheça a Terra AI — Seu Assistente Inteligente',
      meetAiTitle: 'Pergunte tudo sobre sua terra, culturas, irrigação e retorno solar',
      meetAiDesc:
        'A Terra AI lê suas coordenadas GPS, 316 culturas e a umidade virtual do solo para orientar suas decisões em 9 idiomas.',
      meetAiCta: 'Entrar e conversar com a Terra AI',
      meetAiSamples: [
        'Qual das 316 culturas cabe no meu orçamento?',
        'Quantos litros de água minha fazenda precisa hoje?',
        'Gerar resumo de impacto climático.',
      ],
      journeyEyebrow: 'Faça parte da experiência Terra',
      journeyTitle: 'Como funciona em 4 passos simples',
      steps: [
        { num: '01', title: 'Cadastro e Perfil', desc: 'Crie sua conta em 4 passos: Nome, E-mail, País, Idioma e Perfil.' },
        { num: '02', title: 'Localização GPS', desc: 'Carregue dados climáticos da NASA e índices de satélite Sentinel-2.' },
        { num: '03', title: 'Otimizar e Monitorar', desc: 'Use o Otimizador Inverso (316 culturas) e o Sensor Virtual sem hardware.' },
        { num: '04', title: 'IA e Relatório PDF', desc: 'Converse com a Terra AI e exporte relatórios completos em 1 clique.' },
      ],
      startJourneyCta: 'Criar conta agora',
    },
  },
  zh: {
    landingShowcase: {
      meetAiBadge: '认识 Terra AI — 您的智能农业气候顾问',
      meetAiTitle: '咨询关于土地、作物、灌溉与光伏收益的任何问题',
      meetAiDesc:
        'Terra AI 读取您的实时 GPS 坐标、316 种作物参数与零硬件虚拟土壤墒情，提供 9 种语言的精准建议。',
      meetAiCta: '登录并与 Terra AI 对话',
      meetAiSamples: [
        '316 种作物中哪种最适合我的预算与盐碱度？',
        '我的农场今天需要多少升灌溉水？',
        '生成面向投资者的气候影响摘要。',
      ],
      journeyEyebrow: '体验 Terra Intelligence 平台',
      journeyTitle: '4 步轻松开启智慧决策',
      steps: [
        { num: '01', title: '注册并选择角色', desc: '4 步引导创建账户：姓名、邮箱、国家、语言与角色。' },
        { num: '02', title: 'GPS 定位土地', desc: '自动加载 NASA 气候数据与 Sentinel-2 卫星遥感指数。' },
        { num: '03', title: '优化与零硬件监测', desc: '运行 316 种作物反向优化器与虚拟土壤传感器。' },
        { num: '04', title: '咨询 AI 与导出 PDF', desc: '与 Terra AI 对话并一键导出可行性研究报告。' },
      ],
      startJourneyCta: '立即创建账户并开始',
    },
  },
  ru: {
    landingShowcase: {
      meetAiBadge: 'Познакомьтесь с Terra AI — вашим умным советником',
      meetAiTitle: 'Спрашивайте о земле, культурах, поливе и солнечной энергии',
      meetAiDesc:
        'Terra AI анализирует ваши GPS-координаты, 316 культур и виртуальную влажность почвы, давая точные рекомендации на 9 языках.',
      meetAiCta: 'Войти и спросить Terra AI',
      meetAiSamples: [
        'Какая из 316 культур подходит под мой бюджет?',
        'Сколько литров воды нужно моей ферме сегодня?',
        'Сформировать отчёт о климатическом эффекте.',
      ],
      journeyEyebrow: 'Станьте частью опыта Terra',
      journeyTitle: 'Как это работает за 4 простых шага',
      steps: [
        { num: '01', title: 'Регистрация и роль', desc: 'Создайте аккаунт за 4 шага: имя, e-mail, страна, язык и роль.' },
        { num: '02', title: 'GPS-точка участка', desc: 'Автозагрузка климата NASA и спутниковых снимков Sentinel-2.' },
        { num: '03', title: 'Оптимизация и контроль', desc: 'Обратный оптимизатор 316 культур и виртуальный датчик без железа.' },
        { num: '04', title: 'ИИ-советник и PDF', desc: 'Общайтесь с Terra AI и выгружайте ТЭО в PDF в один клик.' },
      ],
      startJourneyCta: 'Создать аккаунт и начать',
    },
  },
};
