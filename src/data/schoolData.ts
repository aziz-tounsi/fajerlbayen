export type Lang = 'fr' | 'ar';

export interface StatCardItem {
  id: string;
  value: { fr: string; ar: string };
  description: { fr: string; ar: string };
  theme: 'slate' | 'white' | 'obsidian';
}

export interface SchoolPoleItem {
  id: string;
  title: { fr: string; ar: string };
  subtitle: { fr: string; ar: string };
  badgeLabel: { fr: string; ar: string };
  accentPrimary: string;
  accentSecondary: string;
  image: string;
  imagePosition?: string;
  description: { fr: string; ar: string };
  highlights: { fr: string[]; ar: string[] };
}

export interface NewsCommunicateItem {
  id: string;
  date: { fr: string; ar: string };
  isoDate: string;
  category: { fr: string; ar: string };
  title: { fr: string; ar: string };
  summary: { fr: string; ar: string };
  fullText: { fr: string; ar: string };
  location: { fr: string; ar: string };
  image: string;
  imagePosition?: string;
  fbUrl: string;
}

export const SCHOOL_META = {
  nameFr: 'École Primaire Privée Fajr AlBayan',
  shortNameFr: 'Fajr AlBayan',
  nameAr: 'المدرسة الابتدائية الخاصة فجر البيان',
  shortNameAr: 'فجر البيان',
  addressFr: 'Rue Ibn Al Jazar, 3100 Kairouan, Tunisie',
  addressAr: 'نهج ابن الجزار، 3100 القيروان، تونس',
  governorateFr: 'Gouvernorat de Kairouan · ولاية القيروان',
  governorateAr: 'ولاية القيروان، تونس',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61590379124929',
  facebookMessengerUrl: 'https://m.me/61590379124929',
  facebookPhotosUrl: 'https://www.facebook.com/profile.php?id=61590379124929&sk=photos',
  facebookEventsUrl: 'https://www.facebook.com/profile.php?id=61590379124929&sk=events',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Rue+Ibn+Al+Jazar+3100+Kairouan+Tunisie',
  followersCount: '1,4 K',
  followersCountAr: '1.4 ألف',
  email:
    import.meta.env.VITE_SCHOOL_EMAIL || 'fajr.al.bayan.2026@gmail.com',
  web3FormsKey: import.meta.env.VITE_WEB3FORMS_KEY || '',
  phone: '+216 92 811 528',
  phoneHref: 'tel:+21692811528',
  phoneDisplay: '92 811 528',
};

export const UI_COPY = {
  fr: {
    skipToMain: 'Aller au contenu principal',
    openNav: 'Ouvrir la navigation',
    closeMenu: 'Fermer le menu',
    switchLangLabel: 'العربية',
    searchLabel: 'Recherche',
    searchPlaceholder: 'Rechercher sur Fajr AlBayan...',
    nav: {
      about: 'Qui sommes-nous',
      pedagogy: 'Pédagogie',
      experience: "Vivez l'expérience",
      events: 'Événements',
    },
    dropdowns: {
      aboutCallout: 'Découvrez ce qui rend notre école unique à Kairouan',
      aboutCta: 'Qui sommes-nous',
      aboutLinks: [
        { id: 'vision', label: 'Vision Fajr AlBayan' },
        { id: 'story', label: "L'excellence au service de nos enfants" },
        { id: 'team', label: 'Corps enseignant & encadrement' },
        { id: 'news', label: 'Actualités & Communiqués' },
      ],
      pedagogyCallout:
        'Enseignement primaire tunisien complet : de la 1re à la 6e année (et année préparatoire)',
      pedagogyCta: 'Nos 6 niveaux',
      pedagogyLinks: [
        { id: 'annee-1', label: '1re & 2e année — Bases' },
        { id: 'annee-3', label: '3e & 4e année — Sciences & Langues' },
        { id: 'annee-5', label: '5e année — Consolidation' },
        { id: 'annee-6', label: '6e année — Préparation Sixième' },
      ],
    },
    hero: {
      eyebrow:
        'ÉCOLE PRIMAIRE PRIVÉE FAJR ALBAYAN · المدرسة الابتدائية الخاصة فجر البيان · KAIROUAN',
      line1: 'Bâtir ensemble',
      line2: 'l’école de demain',
      subtag:
        "L'excellence au service de nos enfants — Rue Ibn Al Jazar, 3100 Kairouan",
    },
    excellence: {
      line1: 'L’excellence',
      line2: 'Fajr AlBayan',
      cta: 'Qui sommes-nous',
    },
    polesSection: {
      title: 'Découvrez nos 6 niveaux',
    },
    newsSection: {
      title: 'Derniers communiqués',
      prev: 'Précédent',
      next: 'Suivant',
      readMore: 'Découvrir',
    },
    bannerSection: {
      title: 'Vivez l’expérience Fajr AlBayan',
      subtitle:
        'À travers nos espaces lumineux à Kairouan, découvrez notre projet éducatif tunisien et suivez nos élèves dans leur quotidien.',
      cta: "L'expérience Fajr AlBayan",
    },
    triptychSection: {
      titlePrefix: 'Venez bâtir l’avenir éducatif ',
      titleEm: 'avec nous',
      cta: 'Inscriptions & Carrières',
    },
    footer: {
      contactTitle: 'Nous contacter',
      aboutColTitle: 'À propos de Fajr AlBayan',
      familyColTitle: 'Partenaires & Vie scolaire',
      careersTitle: 'Rejoindre notre école',
      careersBtn: 'Inscriptions & Carrières',
      experienceTitle: 'Vivez Fajr AlBayan',
      experienceBtn: "L'expérience Fajr AlBayan",
      copyright:
        '©2026 École Primaire Privée Fajr AlBayan · المدرسة الابتدائية الخاصة فجر البيان',
      legalLinks: ['Règlement intérieur', 'Charte d’excellence', 'Confidentialité'],
      reduceAnimations: 'Réduire les animations',
      restoreAnimations: 'Activer les animations',
      credit: 'Rue Ibn Al Jazar · 3100 Kairouan, Tunisie',
      aboutLinks: [
        'Qui sommes-nous',
        'Vision pédagogique',
        'Pôle Langues (AFK & MEDEX)',
        'Corps enseignant',
        'Événements & Communiqués',
        'Nous joindre',
      ],
      partnerLinks: [
        {
          label: 'Alliance Française Kairouan',
          url: 'https://www.facebook.com/events/1177920331288805/',
        },
        {
          label: 'Centre de langues MEDEX',
          url: 'https://www.facebook.com/events/1177920331288805/',
        },
        {
          label: 'MR Sécurité · Campus sûr',
          url: 'https://www.facebook.com/profile.php?id=100083422806731',
        },
        {
          label: 'Page Facebook (1,4 K abonnés)',
          url: 'https://www.facebook.com/profile.php?id=61590379124929',
        },
      ],
    },
  },
  ar: {
    skipToMain: 'انتقل إلى المحتوى الرئيسي',
    openNav: 'فتح القائمة',
    closeMenu: 'إغلاق القائمة',
    switchLangLabel: 'Français',
    searchLabel: 'بحث',
    searchPlaceholder: 'ابحث في فجر البيان...',
    nav: {
      about: 'من نحن',
      pedagogy: 'البيداغوجيا',
      experience: 'عيشوا التجربة',
      events: 'الفعاليات',
    },
    dropdowns: {
      aboutCallout: 'اكتشفوا ما يميّز مدرستنا الخاصة في القيروان',
      aboutCta: 'من نحن',
      aboutLinks: [
        { id: 'vision', label: 'رؤية فجر البيان' },
        { id: 'story', label: 'التميّز في خدمة أبنائنا' },
        { id: 'team', label: 'الإطار التربوي والمعلّمون' },
        { id: 'news', label: 'المستجدات والبلاغات' },
      ],
      pedagogyCallout:
        'تعليم ابتدائي تونسي متكامل من السنة الأولى إلى السنة السادسة (مع السنة التحضيرية)',
      pedagogyCta: 'مستوياتنا الستة',
      pedagogyLinks: [
        { id: 'annee-1', label: 'السنة الأولى والثانية ابتدائي' },
        { id: 'annee-3', label: 'السنة الثالثة والرابعة ابتدائي' },
        { id: 'annee-5', label: 'السنة الخامسة ابتدائي' },
        { id: 'annee-6', label: 'السنة السادسة ابتدائي — السيزيام' },
      ],
    },
    hero: {
      eyebrow:
        'المدرسة الابتدائية الخاصة فجر البيان · ÉCOLE PRIMAIRE PRIVÉE FAJR ALBAYAN · القيروان',
      line1: 'نبني معاً',
      line2: 'مدرسة الغد',
      subtag: 'التميّز في خدمة أبنائنا — نهج ابن الجزار، 3100 القيروان',
    },
    excellence: {
      line1: 'تميّز',
      line2: 'فجر البيان',
      cta: 'من نحن',
    },
    polesSection: {
      title: 'اكتشفوا مستوياتنا الستة',
    },
    newsSection: {
      title: 'آخر المستجدات',
      prev: 'السابق',
      next: 'التالي',
      readMore: 'اقرأ المزيد',
    },
    bannerSection: {
      title: 'عيشوا تجربة فجر البيان',
      subtitle:
        'من خلال فضاءاتنا المشرقة في قلب القيروان، تعرّفوا على مشروعنا التربوي التونسي وتابعوا تلاميذنا في يومياتهم المدرسية.',
      cta: 'تجربة فجر البيان',
    },
    triptychSection: {
      titlePrefix: 'ساهموا في بناء المستقبل التربوي ',
      titleEm: 'معنا',
      cta: 'التسجيل والانضمام',
    },
    footer: {
      contactTitle: 'اتصلوا بنا',
      aboutColTitle: 'حول فجر البيان',
      familyColTitle: 'شركاؤنا والحياة المدرسية',
      careersTitle: 'انضموا إلى أسرتنا',
      careersBtn: 'التسجيل والانتداب',
      experienceTitle: 'عيشوا فجر البيان',
      experienceBtn: 'تجربة فجر البيان',
      copyright:
        '©2026 المدرسة الابتدائية الخاصة فجر البيان · École Primaire Privée Fajr AlBayan',
      legalLinks: ['النظام الداخلي', 'ميثاق التميّز', 'السرية وحماية المعطيات'],
      reduceAnimations: 'تقليل الحركات',
      restoreAnimations: 'تفعيل الحركات',
      credit: 'نهج ابن الجزار · 3100 القيروان، تونس',
      aboutLinks: [
        'من نحن',
        'الرؤية البيداغوجية',
        'قطب اللغات (AFK و MEDEX)',
        'الإطار التربوي',
        'الفعاليات والمستجدات',
        'اتصلوا بنا',
      ],
      partnerLinks: [
        {
          label: 'المعهد الفرنسي بالقيروان',
          url: 'https://www.facebook.com/events/1177920331288805/',
        },
        {
          label: 'مركز MEDEX للغات',
          url: 'https://www.facebook.com/events/1177920331288805/',
        },
        {
          label: 'MR Sécurité · حماية الفضاء المدرسي',
          url: 'https://www.facebook.com/profile.php?id=100083422806731',
        },
        {
          label: 'صفحة فيسبوك (1.4 ألف متابع)',
          url: 'https://www.facebook.com/profile.php?id=61590379124929',
        },
      ],
    },
  },
};

export const STAT_CARDS: StatCardItem[] = [
  {
    id: 'levels',
    value: { fr: '6 + 1', ar: '6 + 1' },
    description: {
      fr: 'années de l’enseignement de base (1re à 6e) et année préparatoire',
      ar: 'سنوات التعليم الأساسي (من الأولى إلى السادسة) والسنة التحضيرية',
    },
    theme: 'slate',
  },
  {
    id: 'community',
    value: { fr: '1,4 K', ar: '1.4 ألف' },
    description: {
      fr: 'abonnés et parents engagés dans notre communauté à Kairouan',
      ar: 'متابع ووليّ تلميذ في أسرة فجر البيان بالقيروان',
    },
    theme: 'white',
  },
  {
    id: 'languages',
    value: { fr: '3', ar: '3' },
    description: {
      fr: 'langues enseignées avec rigueur : Arabe, Français et Anglais',
      ar: 'لغات تُدرَّس بإتقان: العربية والفرنسية والإنجليزية',
    },
    theme: 'obsidian',
  },
  {
    id: 'partners',
    value: { fr: '2', ar: '2' },
    description: {
      fr: 'partenariats linguistiques : Alliance Française Kairouan & MEDEX',
      ar: 'شراكات لغوية: المعهد الفرنسي بالقيروان ومركز MEDEX',
    },
    theme: 'white',
  },
  {
    id: 'preparatoire',
    value: { fr: '1', ar: '1' },
    description: {
      fr: 'année préparatoire (5 ans) avant la 1re année primaire',
      ar: 'سنة تحضيرية (5 سنوات) للتهيئة قبل السنة الأولى ابتدائي',
    },
    theme: 'slate',
  },
  {
    id: 'campus',
    value: { fr: '3100', ar: '3100' },
    description: {
      fr: 'campus situé Rue Ibn Al Jazar au cœur de Kairouan',
      ar: 'مقرّنا بنهج ابن الجزار في قلب مدينة القيروان',
    },
    theme: 'white',
  },
  {
    id: 'security',
    value: { fr: '100 %', ar: '100%' },
    description: {
      fr: 'environnement sécurisé avec accompagnement attentif de chaque élève',
      ar: 'فضاء مدرسي آمن مع إحاطة تربوية مستمرة بكل تلميذ',
    },
    theme: 'obsidian',
  },
  {
    id: 'promise',
    value: { fr: '1', ar: '1' },
    description: {
      fr: 'devise : l’excellence au service de nos enfants',
      ar: 'شعار واحد: التميّز في خدمة أبنائنا',
    },
    theme: 'white',
  },
];

export const SCHOOL_POLES: SchoolPoleItem[] = [
  {
    id: 'annee-1',
    title: {
      fr: '1re année',
      ar: 'السنة الأولى\nابتدائي',
    },
    subtitle: {
      fr: 'Lecture, Écriture & Calcul',
      ar: 'القراءة والكتابة والحساب',
    },
    badgeLabel: { fr: '1re', ar: '1' },
    accentPrimary: '#ee663c',
    accentSecondary: '#ff9661',
    image: '/images/news-languages.jpg',
    imagePosition: 'center center',
    description: {
      fr: 'Première étape de l’école primaire : apprentissage serein de la lecture arabe, écriture soignée, calcul de base et éveil ludique au français.',
      ar: 'الانطلاقة الأساسية في التعليم الابتدائي: تعلّم القراءة والكتابة باللغة العربية، مبادئ الحساب، والتعرّف الأوّلي على اللغة الفرنسية.',
    },
    highlights: {
      fr: [
        'Lecture et écriture arabes',
        'Bases des mathématiques',
        'Éveil oral au français',
      ],
      ar: [
        'القراءة والكتابة باللغة العربية',
        'مبادئ الرياضيات والحساب',
        'تواصل شفوي أوّلي بالفرنسية',
      ],
    },
  },
  {
    id: 'annee-2',
    title: {
      fr: '2e année',
      ar: 'السنة الثانية\nابتدائي',
    },
    subtitle: {
      fr: 'Consolidation & Éveil',
      ar: 'الترسيخ والإيقاظ العلمي',
    },
    badgeLabel: { fr: '2e', ar: '2' },
    accentPrimary: '#5f2371',
    accentSecondary: '#b999c2',
    image: '/images/triptych-classroom.jpg',
    imagePosition: 'center 35%',
    description: {
      fr: 'Maîtrise de la lecture fluide, enrichissement du vocabulaire arabe, calcul mental, éveil scientifique et premiers échanges structurés en français.',
      ar: 'ترسيخ طلاقة القراءة وإثراء الرصيد اللغوي العربي، الحساب الذهني، الإيقاظ العلمي، والخطوات الأولى المنظّمة في اللغة الفرنسية.',
    },
    highlights: {
      fr: [
        'Lecture expressive & compréhension',
        'Calcul mental & logique',
        'Éducation islamique & civique',
      ],
      ar: [
        'القراءة السليمة والفهم',
        'الحساب الذهني والمنطق',
        'التربية الإسلامية والمدنية',
      ],
    },
  },
  {
    id: 'annee-3',
    title: {
      fr: '3e année',
      ar: 'السنة الثالثة\nابتدائي',
    },
    subtitle: {
      fr: 'Français & Sciences',
      ar: 'الفرنسية والإيقاظ العلمي',
    },
    badgeLabel: { fr: '3e', ar: '3' },
    accentPrimary: '#2696c8',
    accentSecondary: '#6cc5e1',
    image: '/images/triptych-collab.jpg',
    imagePosition: 'center center',
    description: {
      fr: 'Introduction officielle structurée du français (lecture et écriture), production écrite en arabe, mathématiques et expériences d’éveil scientifique.',
      ar: 'تعزيز اللغة الفرنسية (قراءة وكتابة)، الإنتاج الكتابي بالعربية، الرياضيات، والتجارب التطبيقية في الإيقاظ العلمي.',
    },
    highlights: {
      fr: [
        'Lecture & écriture en français',
        'Production écrite arabe',
        'Ateliers d’éveil scientifique',
      ],
      ar: [
        'القراءة والكتابة بالفرنسية',
        'الإنتاج الكتابي باللغة العربية',
        'أنشطة الإيقاظ العلمي',
      ],
    },
  },
  {
    id: 'annee-4',
    title: {
      fr: '4e année',
      ar: 'السنة الرابعة\nابتدائي',
    },
    subtitle: {
      fr: 'Langues & Découverte',
      ar: 'اللغات والاكتشاف',
    },
    badgeLabel: { fr: '4e', ar: '4' },
    accentPrimary: '#036f47',
    accentSecondary: '#029b5d',
    image: '/images/triptych-reading.jpg',
    imagePosition: 'center 30%',
    description: {
      fr: 'Approfondissement du français et de l’arabe, introduction de l’anglais, découverte du patrimoine en histoire-géographie et raisonnement mathématique.',
      ar: 'تعميق العربية والفرنسية، انطلاق تعلّم اللغة الإنجليزية، التاريخ والجغرافيا، وتطوير منهجية حل المسائل الرياضية.',
    },
    highlights: {
      fr: [
        'Début structuré de l’anglais',
        'Raisonnement & problèmes mathématiques',
        'Histoire-géographie & arts',
      ],
      ar: [
        'بداية تعلّم اللغة الإنجليزية',
        'حل المسائل والمنطق الرياضي',
        'التاريخ والجغرافيا والفنون',
      ],
    },
  },
  {
    id: 'annee-5',
    title: {
      fr: '5e année',
      ar: 'السنة الخامسة\nابتدائي',
    },
    subtitle: {
      fr: 'Rigueur & Autonomie',
      ar: 'التعمّق والاستقلالية',
    },
    badgeLabel: { fr: '5e', ar: '5' },
    accentPrimary: '#0055b2',
    accentSecondary: '#2396ff',
    image: '/images/hero-students.jpg',
    imagePosition: 'center 25%',
    description: {
      fr: 'Consolidation de toutes les matières fondamentales en arabe, français, anglais, mathématiques et éveil scientifique avec accompagnement Alliance Française & MEDEX.',
      ar: 'تقوية جميع المواد الأساسية في العربية والفرنسية والإنجليزية والرياضيات والإيقاظ العلمي بالتعاون مع المعهد الفرنسي بالقيروان ومركز MEDEX.',
    },
    highlights: {
      fr: [
        'Rédaction avancée arabe & français',
        'Mathématiques & sciences approfondies',
        'Partenariats AFK & MEDEX',
      ],
      ar: [
        'تعميق الإنتاج الكتابي بالعربية والفرنسية',
        'تطوير الرياضيات والإيقاظ العلمي',
        'دعم لغوي عبر AFK و MEDEX',
      ],
    },
  },
  {
    id: 'annee-6',
    title: {
      fr: '6e année',
      ar: 'السنة السادسة\nابتدائي',
    },
    subtitle: {
      fr: 'Préparation Sixième',
      ar: 'التأهيل لمناظرة السيزيام',
    },
    badgeLabel: { fr: '6e', ar: '6' },
    accentPrimary: '#c41538',
    accentSecondary: '#dda00c',
    image: '/images/campus-banner.jpg',
    imagePosition: '70% 50%',
    description: {
      fr: 'Préparation méthodique et intensive au concours national de fin d’études primaires (Sixième — collèges pilotes) dans un cadre encadré et sécurisé.',
      ar: 'إعداد منهجي متكامل للنجاح والتفوّق في مناظرة الدخول إلى المدارس الإعدادية النموذجية (السيزيام) في فضاء مؤطّر وآمن.',
    },
    highlights: {
      fr: [
        'Concours blancs & suivi individuel',
        'Excellence en maths, sciences & langues',
        'Méthodologie & confiance aux examens',
      ],
      ar: [
        'امتحانات تجريبية ومرافقة فردية',
        'تفوّق في الرياضيات والعلوم واللغات',
        'منهجية الإجابة والثقة في المناظرة',
      ],
    },
  },
];

export const NEWS_ITEMS: NewsCommunicateItem[] = [
  {
    id: 'afk-medex-dec',
    date: { fr: '7 décembre 2026', ar: '7 ديسمبر 2026' },
    isoDate: '2026-12-07',
    category: { fr: 'Partenariat Linguistique', ar: 'شراكة لغوية' },
    title: {
      fr: 'Alliance Française Kairouan • École Fajr AlBayan • Centre MEDEX',
      ar: 'المعهد الفرنسي بالقيروان • المدرسة الابتدائية الخاصة فجر البيان • MEDEX',
    },
    summary: {
      fr: 'Une collaboration éducative majeure à la Rue Ibn Al Jazar pour renforcer la maîtrise du français et de l’anglais dès le primaire.',
      ar: 'شراكة تربوية كبرى بمقر المدرسة بنهج ابن الجزار لتعزيز إتقان اللغتين الفرنسية والإنجليزية منذ المرحلة الابتدائية.',
    },
    fullText: {
      fr: 'Le lundi 7 décembre 2026, l’École Primaire Privée Fajr AlBayan a réuni l’Alliance Française Kairouan et le centre de langues MEDEX autour d’une journée dédiée à l’excellence linguistique. Au programme : ateliers interactifs, lecture expressive et parcours progressif trilingue pour offrir à chaque élève une ouverture internationale ancrée dans notre identité tunisienne.',
      ar: 'احتضنت المدرسة الابتدائية الخاصة فجر البيان يوم الاثنين 7 ديسمبر 2026 لقاءً تربوياً متميزاً جمع المعهد الفرنسي بالقيروان ومركز MEDEX للغات، لتقديم ورشات لغوية وتفاعلية ترتقي بمستوى التلاميذ في الفرنسية والإنجليزية مع ترسيخ لغتنا العربية.',
    },
    location: {
      fr: 'Rue Ibn Al Jazar, 3100 Kairouan, Tunisie · القيروان',
      ar: 'نهج ابن الجزار، 3100 القيروان، تونس',
    },
    image: '/images/news-languages.jpg',
    imagePosition: 'center center',
    fbUrl: 'https://www.facebook.com/events/1177920331288805/',
  },
  {
    id: 'excellence-sep',
    date: { fr: '8 septembre 2026', ar: '8 سبتمبر 2026' },
    isoDate: '2026-09-08',
    category: { fr: 'Rentrée Scolaire', ar: 'العودة المدرسية' },
    title: {
      fr: 'FAJR ALBAYAN — L’excellence au service de nos enfants.',
      ar: 'فجر البيان — التميّز في خدمة أبنائنا.',
    },
    summary: {
      fr: 'Lancement de l’année scolaire sous le signe de la rigueur pédagogique, de l’épanouissement et de la confiance des familles.',
      ar: 'انطلاق السنة الدراسية الجديدة تحت شعار الجودة البيداغوجية، تفتّح التلميذ، وثقة الأولياء.',
    },
    fullText: {
      fr: 'À l’occasion du mardi 8 septembre 2026, toute l’équipe pédagogique de Fajr AlBayan a accueilli les parents et élèves de Kairouan pour présenter le projet d’établissement : des classes lumineuses à effectif maîtrisé, un suivi personnalisé dès l’année préparatoire et l’excellence dans toutes les matières du programme officiel.',
      ar: 'بمناسبة الثلاثاء 8 سبتمبر 2026، استقبل الإطار التربوي لمدرسة فجر البيان الأولياء والتلاميذ بالقيروان لتقديم مشروع المؤسسة القائم على أقسام مشرقة بعدد تلاميذ مدروس، ومرافقة فردية منذ السنة التحضيرية.',
    },
    location: {
      fr: 'Rue Ibn Al Jazar, 3100 Kairouan, Tunisie · القيروان',
      ar: 'نهج ابن الجزار، 3100 القيروان، تونس',
    },
    image: '/images/triptych-classroom.jpg',
    imagePosition: 'center 30%',
    fbUrl: 'https://www.facebook.com/events/1072060235688515/',
  },
  {
    id: 'localisation-jun27',
    date: { fr: '27 juin 2026', ar: '27 جوان 2026' },
    isoDate: '2026-06-27',
    category: { fr: 'Campus Kairouan', ar: 'مقرّ المدرسة' },
    title: {
      fr: 'Localisation : notre campus vous accueille Rue Ibn Al Jazar à Kairouan',
      ar: 'موقع المدرسة: نرحّب بكم في نهج ابن الجزار، 3100 القيروان',
    },
    summary: {
      fr: 'Découvrez l’accessibilité de notre établissement au cœur du gouvernorat de Kairouan et ses espaces pensés pour le primaire.',
      ar: 'تعرّفوا على موقعنا الاستراتيجي في قلب ولاية القيروان وفضاءاتنا المصمّمة لراحة التلاميذ.',
    },
    fullText: {
      fr: 'Située Rue Ibn Al Jazar, 3100 Kairouan, l’École Primaire Privée Fajr AlBayan offre un accès fluide aux parents et un cadre serein sécurisé avec MR Sécurité. Une visite sur place permet aux familles de découvrir nos salles de classe, la cour artistique et nos espaces d’éveil.',
      ar: 'تقع المدرسة الابتدائية الخاصة فجر البيان بنهج ابن الجزار، 3100 القيروان، في موقع يسهل الوصول إليه مع توفير بيئة آمنة ومريحة بالتعاون مع MR Sécurité، حيث يمكن للأولياء زيارة الأقسام والساحة المدرسية.',
    },
    location: {
      fr: 'Rue Ibn Al Jazar, 3100 Kairouan, Tunisie · القيروان',
      ar: 'نهج ابن الجزار، 3100 القيروان، تونس',
    },
    image: '/images/campus-banner.jpg',
    imagePosition: '68% 45%',
    fbUrl: 'https://www.facebook.com/events/28257738500481842/',
  },
  {
    id: 'lieu-jun26',
    date: { fr: '26 juin 2026', ar: '26 جوان 2026' },
    isoDate: '2026-06-26',
    category: { fr: 'Portes Ouvertes', ar: 'أبواب مفتوحة' },
    title: {
      fr: 'LIEU — Un cadre chaleureux alliant lumière, art mural et pédagogie active',
      ar: 'المكان — فضاء دافئ يجمع بين الإشراق والفن التربوي والبيداغوجيا النشيطة',
    },
    summary: {
      fr: 'Un environnement inspirant à Kairouan où chaque mur, chaque atelier et chaque bibliothèque invite à la curiosité.',
      ar: 'بيئة مدرسية ملهمة في القيروان تجعل من كل ركن وفضاء دعوة للاكتشاف وحبّ المعرفة.',
    },
    fullText: {
      fr: 'Pensé autour du bien-être de l’élève, notre établissement allie architecture claire, bibliothèque bilingue arabe-français et espaces d’expression artistique où la devise « العلم نور » prend vie au quotidien.',
      ar: 'صُمّمت فضاءات فجر البيان لراحة التلميذ، حيث تلتقي القاعات المضيئة والمكتبة الثنائية اللغة مع جداريات الخط العربي والألوان المبهجة التي تجسّد شعارنا: العلم نور.',
    },
    location: {
      fr: 'Rue Ibn Al Jazar, 3100 Kairouan, Tunisie · القيروان',
      ar: 'نهج ابن الجزار، 3100 القيروان، تونس',
    },
    image: '/images/triptych-collab.jpg',
    imagePosition: '50% 50%',
    fbUrl: 'https://www.facebook.com/events/1004158368909233/',
  },
  {
    id: 'communaute-14k',
    date: { fr: '15 novembre 2026', ar: '15 نوفمبر 2026' },
    isoDate: '2026-11-15',
    category: { fr: 'Vie Communautaire', ar: 'حياة المدرسة' },
    title: {
      fr: 'Plus de 1,4 K familles et partenaires réunis autour de la réussite à Kairouan',
      ar: 'أكثر من 1.4 ألف متابع ووليّ تلميذ يشاركوننا مسيرة التميّز بالقيروان',
    },
    summary: {
      fr: 'Merci aux parents, enseignants et partenaires comme MR Sécurité pour la confiance accordée à Fajr AlBayan.',
      ar: 'شكراً للأولياء والإطار التربوي وشركائنا على ثقتهم المتواصلة في مدرسة فجر البيان.',
    },
    fullText: {
      fr: 'Avec une communauté grandissante de plus de 1 400 abonnés à Kairouan et dans tout le gouvernorat, Fajr AlBayan partage chaque semaine les moments forts de ses élèves, ses journées culturelles et ses ateliers de lecture.',
      ar: 'مع أسرة مدرسية متنامية تتجاوز 1400 متابع من القيروان وكافة المعتمديات، نشارككم أسبوعياً أجمل لحظات التلاميذ في المطالعة والإبداع والأنشطة الثقافية.',
    },
    location: {
      fr: 'Kairouan, Gouvernorat de Kairouan · ولاية القيروان',
      ar: 'ولاية القيروان، تونس',
    },
    image: '/images/hero-students.jpg',
    imagePosition: '50% 35%',
    fbUrl: 'https://www.facebook.com/profile.php?id=61590379124929',
  },
];
