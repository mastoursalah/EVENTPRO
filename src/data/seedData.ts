import {
  AgencySettings,
  BookingRecord,
  ContactMessage,
  GalleryItem,
  PackageItem,
  ServiceItem,
  TeamMember,
  TestimonialItem,
  UserAccount,
} from '../types/eventpro';

export const GENERATED_IMAGES = {
  heroGala: '/src/assets/images/hero_luxury_gala_1796308703412.jpg',
  wedding: '/src/assets/images/service_royal_wedding_1796308703340.jpg',
  corporate: '/src/assets/images/service_corporate_conference_1796308703190.jpg',
  engagement: '/src/assets/images/service_engagement_ceremony_1796308704477.jpg',
  privateSoiree: '/src/assets/images/service_private_soiree_1796308705191.jpg',
  productLaunch: '/src/assets/images/service_product_launch_1796308706183.jpg',
  beforeGala: '/src/assets/images/before_gala_hall_1796310758508.jpg',
  beforeWedding: '/src/assets/images/before_wedding_courtyard_1796310759457.jpg',
  beforeTerrace: '/src/assets/images/before_terrace_venue_1796310759390.jpg',
};

export const INITIAL_SERVICES: ServiceItem[] = [
  {
    id: 'srv-mariages',
    slug: 'mariages',
    title: {
      fr: 'Mariages',
      ar: 'حفلات الزفاف',
      en: 'Weddings',
    },
    shortDescription: {
      fr: 'Conception complète, scénographie florale et coordination intégrale du jour J à Casablanca et au Maroc.',
      ar: 'تصميم متكامل، تنسيق الزهور وإدارة شاملة ليوم الزفاف في الدار البيضاء والمغرب.',
      en: 'Full wedding design, bespoke floral scenography, and seamless day-of coordination across Morocco.',
    },
    detailedDescription: {
      fr: 'Nous orchestrons votre mariage dans les plus beaux lieux de Casablanca et du Royaume : palais, villas privées, hôtels d’exception ou domaines en bord d’océan, en alliant traditions marocaines et esthétique contemporaine.',
      ar: 'ننظم حفل زفافكم في أرقى الفضاءات بالدار البيضاء والمملكة، مع المزج المتقن بين الأصالة المغربية واللمسة المعاصرة.',
      en: 'We orchestrate your wedding in Casablanca’s premier palaces, private villas, and coastal estates, blending Moroccan heritage with timeless contemporary elegance.',
    },
    options: {
      fr: [
        'Direction artistique & planification de A à Z',
        'Scénographie florale et mise en lumière',
        'Coordination traiteur, orchestre et negafa',
        'Gestion des invités et protocole VIP',
      ],
      ar: [
        'التخطيط الكامل والإشراف الفني',
        'تزيين بالزهور وإضاءة معمارية',
        'تنسيق الممون والفرق الموسيقية',
        'استقبال الضيوف وبروتوكول كبار الشخصيات',
      ],
      en: [
        'End-to-end artistic direction & planning',
        'Architectural floral & lighting scenography',
        'Catering, orchestra & traditional coordination',
        'Guest concierge & VIP protocol management',
      ],
    },
    planningSupport: {
      fr: 'Un chef de projet dédié vous accompagne sur chaque étape : repérage des lieux, rétroplanning, gestion budgétaire et répétition générale.',
      ar: 'مدير مشروع مخصص يرافقكم في كل مرحلة من اختيار القاعة إلى يوم الحفل.',
      en: 'A dedicated senior producer guides venue scouting, budgeting, timelines, and full rehearsals.',
    },
    decorationPossibilities: {
      fr: 'Arches florales blanches, chandeliers en laiton doré, verrerie cristal, tables impériales et drapés sur mesure.',
      ar: 'أقواس زهور طبيعية، شمعدانات ذهبية، موائد فاخرة وتصاميم قماشية خاصة.',
      en: 'White orchid arches, brushed brass candelabra, crystal stemware, and bespoke linen drapery.',
    },
    startingPriceMad: 15000,
    imageUrl: GENERATED_IMAGES.wedding,
    galleryCategory: 'Mariages',
  },
  {
    id: 'srv-fiancailles',
    slug: 'fiancailles',
    title: {
      fr: 'Fiançailles',
      ar: 'حفلات الخطوبة',
      en: 'Engagement Parties',
    },
    shortDescription: {
      fr: 'Célébrations intimes et raffinées avec décoration personnalisée et accueil chaleureux de vos proches.',
      ar: 'احتفالات خطوبة أنيقة ودافئة بديكور مخصص وتنظيم متقن لعائلتكم وضيوفكم.',
      en: 'Intimate, refined engagement celebrations with bespoke styling and seamless family hospitality.',
    },
    detailedDescription: {
      fr: 'Des fiançailles élégantes en terrasse, en salon privé ou en jardin, pensées pour sublimer l’annonce de votre union dans une atmosphère lumineuse et harmonieuse.',
      ar: 'حفلات خطوبة راقية في الحدائق أو الصالونات الخاصة بتفاصيل ضيافة مدروسة بعناية.',
      en: 'Sophisticated terrace, garden, or private salon engagements crafted to celebrate your milestone in warm, luminous harmony.',
    },
    options: {
      fr: [
        'Décoration florale et coin photo sur mesure',
        'Mise en scène de la remise des alliances',
        'Coordination pâtisserie fine et service à table',
        'Sonorisation acoustique d’ambiance',
      ],
      ar: [
        'تزيين بالزهور وركن تصوير خاص',
        'تنسيق لحظة تقديم الخواتم',
        'تنسيق الحلويات الفاخرة وخدمة الموائد',
        'موسيقى هادئة وإضاءة مسائية',
      ],
      en: [
        'Custom floral styling & portrait backdrop',
        'Ceremonial ring presentation staging',
        'Artisanal patisserie & table service coordination',
        'Acoustic live ensemble & ambient lighting',
      ],
    },
    planningSupport: {
      fr: 'Accompagnement complet du concept visuel à la coordination discrète le soir de la réception.',
      ar: 'مواكبة شاملة من التصميم الأولي إلى التنسيق الدقيق خلال السهرة.',
      en: 'Complete creative direction and discreet coordination throughout the evening.',
    },
    decorationPossibilities: {
      fr: 'Lanternes dorées, compositions de roses et pivoines, vaisselle bordée d’or champagne et bougies effilées.',
      ar: 'فوانيس ذهبية، باقات ورد طبيعي، وأوانٍ أنيقة بلمسات ذهبية.',
      en: 'Golden lanterns, garden rose centerpieces, champagne-rimmed porcelain, and taper candles.',
    },
    startingPriceMad: 7000,
    imageUrl: GENERATED_IMAGES.engagement,
    galleryCategory: 'Fiançailles',
  },
  {
    id: 'srv-anniversaires',
    slug: 'anniversaires',
    title: {
      fr: 'Anniversaires',
      ar: 'أعياد الميلاد',
      en: 'Birthdays',
    },
    shortDescription: {
      fr: 'Fêtes d’anniversaire sur mesure pour adultes et enfants avec thématiques créatives et scénographie soignée.',
      ar: 'حفلات أعياد ميلاد للكبار والصغار بثيمات إبداعية وديكور مصمم حسب الطلب.',
      en: 'Tailored milestone and children’s birthday celebrations with bespoke themes and curated styling.',
    },
    detailedDescription: {
      fr: 'Qu’il s’agisse d’un anniversaire adulte chic en rooftop à Anfa ou d’une célébration familiale créative pour enfants, nous imaginons un univers cohérent et festif.',
      ar: 'سواء كان احتفالاً راقياً للكبار أو حفلاً عائلياً مبهجاً للأطفال، نصمم عالماً متكاملاً يناسب تطلعاتكم.',
      en: 'From chic rooftop milestone dinners in Anfa to imaginative family celebrations, we design cohesive, unforgettable birthday experiences.',
    },
    options: {
      fr: [
        'Création de thème graphique et signalétique',
        'Gâteau sculptural et bar à desserts',
        'Animations artistiques, DJ ou ateliers enfants',
        'Photographie et capsule vidéo souvenir',
      ],
      ar: [
        'تصميم ثيم خاص وبطاقات دعوة',
        'كعكة فنية وركن حلويات متكامل',
        'تنشيط فني، دي جي أو ورشات للأطفال',
        'تصوير فوتوغرافي وفيديو تذكاري',
      ],
      en: [
        'Custom visual theme & printed stationery',
        'Sculptural cake & curated dessert bar',
        'Live performers, DJ, or children’s workshops',
        'Editorial photography & highlight film',
      ],
    },
    planningSupport: {
      fr: 'Organisation clé en main incluant sélection du lieu, gestion des prestataires et accueil des convives.',
      ar: 'تنظيم جاهز يشمل اختيار المكان وإدارة الموردين واستقبال الضيوف.',
      en: 'Turnkey planning covering venue sourcing, vendor curation, and guest hospitality.',
    },
    decorationPossibilities: {
      fr: 'Installations florales ou ballons organiques haut de gamme, néon calligraphié, nappage lin et tables dressées.',
      ar: 'تنسيقات زهور أو بالونات فاخرة، إضاءة دافئة وموائد منسقة بأناقة.',
      en: 'Sculptural florals or elevated organic installations, warm lighting, and bespoke table settings.',
    },
    startingPriceMad: 3000,
    imageUrl: GENERATED_IMAGES.privateSoiree,
    galleryCategory: 'Anniversaires',
  },
  {
    id: 'srv-entreprise',
    slug: 'evenements-entreprise',
    title: {
      fr: 'Événements d’entreprise',
      ar: 'فعاليات الشركات',
      en: 'Corporate Events',
    },
    shortDescription: {
      fr: 'Réceptions corporate, dîners de fin d’année, team buildings et soirées de networking à haute valeur d’image.',
      ar: 'حفلات الشركات، عشاء نهاية السنة، وبرامج بناء الفريق والتواصل المهني.',
      en: 'Corporate receptions, executive dinners, team gatherings, and high-impact networking events.',
    },
    detailedDescription: {
      fr: 'Valorisez votre marque employeur et vos relations partenaires à Casablanca grâce à des événements d’entreprise irréprochables sur le fond comme sur la forme.',
      ar: 'عززوا صورة مؤسستكم وعلاقاتكم المهنية في الدار البيضاء عبر فعاليات منظمة بأعلى معايير الدقة.',
      en: 'Elevate your corporate brand and stakeholder relationships in Casablanca with impeccably produced business receptions.',
    },
    options: {
      fr: [
        'Dîners d’affaires et réceptions annuelles',
        'Identité visuelle et habillage aux couleurs de la marque',
        'Gestion des invitations, badges et émargement',
        'Coordination traiteur corporate et accueil hôtesse',
      ],
      ar: [
        'حفلات عشاء الأعمال واللقاءات السنوية',
        'تزيين الفضاء بالهوية البصرية للشركة',
        'إدارة الدعوات والتسجيل والاستقبال',
        'تنسيق الضيافة المهنية وخدمات الاستقبال',
      ],
      en: [
        'Executive dinners & annual company galas',
        'Branded spatial design & stage dressing',
        'RSVP management, badging & check-in desk',
        'Corporate catering & hospitality staffing',
      ],
    },
    planningSupport: {
      fr: 'Interlocuteur unique pour les directions générales, RH et communication avec suivi budgétaire rigoureux.',
      ar: 'مخاطب واحد لإدارات الموارد البشرية والتواصل مع تتبع دقيق للميزانية.',
      en: 'Single-point executive production for HR, communications, and leadership teams.',
    },
    decorationPossibilities: {
      fr: 'Scénographie sobre noir et or, murs de marque rétroéclairés, mobilier lounge contemporain.',
      ar: 'ديكور احترافي بألوان أنيقة، منصات عرض مضيئة وأثاث استقبال عصري.',
      en: 'Refined architectural styling, backlit brand walls, and contemporary lounge seating.',
    },
    startingPriceMad: 7000,
    imageUrl: GENERATED_IMAGES.corporate,
    galleryCategory: 'Événements professionnels',
  },
  {
    id: 'srv-conferences',
    slug: 'conferences-seminaires',
    title: {
      fr: 'Conférences et séminaires',
      ar: 'المؤتمرات والندوات',
      en: 'Conferences & Seminars',
    },
    shortDescription: {
      fr: 'Logistique de congrès, régie audiovisuelle, traduction simultanée et gestion fluide des intervenants.',
      ar: 'تنظيم المؤتمرات، التقنيات السمعية البصرية، وإدارة المتحدثين والمشاركين.',
      en: 'Summit logistics, audiovisual production, speaker coordination, and seamless delegate flow.',
    },
    detailedDescription: {
      fr: 'Nous concevons des conférences, forums et séminaires résidentiels répondant aux exigences des grands groupes et institutions nationales ou internationales.',
      ar: 'نصمم المؤتمرات والندوات المهنية وفق أعلى المعايير للمؤسسات والشركات الوطنية والدولية.',
      en: 'We produce conferences, forums, and executive seminars tailored to national and international organizations.',
    },
    options: {
      fr: [
        'Réservation d’auditoriums et salles modulables',
        'Régie son, écrans LED, captation et streaming',
        'Accueil des conférenciers et pauses café gastronomiques',
        'Traduction simultanée et signalétique directionnelle',
      ],
      ar: [
        'حجز القاعات الكبرى وقاعات الورشات',
        'تقنيات الصوت والشاشات والبث المباشر',
        'استقبال المحاضرين واستراحات القهوة الفاخرة',
        'الترجمة الفورية واللوحات الإرشادية',
      ],
      en: [
        'Auditorium sourcing & breakout room design',
        'Full AV, LED walls, recording & livestreaming',
        'Speaker concierge & curated hospitality breaks',
        'Simultaneous interpretation & wayfinding',
      ],
    },
    planningSupport: {
      fr: 'Conduite technique minute par minute, tests intervenants et assistance continue sur site.',
      ar: 'إدارة تقنية دقيقة وتجارب مسبقة للمتحدثين مع دعم متواصل طوال اليوم.',
      en: 'Minute-by-minute technical cue sheets, speaker checks, and continuous on-site direction.',
    },
    decorationPossibilities: {
      fr: 'Pupitre design, arrière-plan scénique sur mesure, éclairage architectural de salle et espaces networking.',
      ar: 'منصة حديثة، خلفيات مسرحية مخصصة وإضاءة قاعات احترافية.',
      en: 'Custom podiums, architectural stage backdrops, room uplighting, and networking lounges.',
    },
    startingPriceMad: 15000,
    imageUrl: GENERATED_IMAGES.corporate,
    galleryCategory: 'Événements professionnels',
  },
  {
    id: 'srv-soirees',
    slug: 'soirees-privees',
    title: {
      fr: 'Soirées privées',
      ar: 'السهرات الخاصة',
      en: 'Private Parties',
    },
    shortDescription: {
      fr: 'Dîners exclusifs en villa, réceptions privées et célébrations confidentielles dans une atmosphère feutrée.',
      ar: 'حفلات عشاء حصرية في الفيلات وسهرات خاصة بأجواء راقية وخصوصية تامة.',
      en: 'Exclusive villa dinners, intimate receptions, and confidential celebrations with curated ambiance.',
    },
    detailedDescription: {
      fr: 'Transformez votre résidence ou un lieu privatisé à Casablanca en un salon d’exception le temps d’une soirée sur mesure, orchestrée dans la plus grande discrétion.',
      ar: 'حوّلوا منزلكم أو فيلا خاصة إلى فضاء استثنائي لسهرة لا تُنسى مع ضمان الخصوصية الكاملة.',
      en: 'Transform your private residence or exclusive venue into an intimate sanctuary for an unforgettable evening managed with total discretion.',
    },
    options: {
      fr: [
        'Chef privé ou traiteur gastronomique sur place',
        'Bar à mocktails et mixologie signature',
        'Musiciens live, jazz acoustique ou DJ privé',
        'Sécurité, voiturier et service en livrée',
      ],
      ar: [
        'طاهٍ خاص أو خدمات تموين راقية',
        'مشروبات مبتكرة وضيافة مخصصة',
        'عزف موسيقي حي أو دي جي خاص',
        'خدمات الأمن وركن السيارات والاستقبال',
      ],
      en: [
        'Private chef or bespoke seated gastronomy',
        'Signature mocktail & artisanal beverage bar',
        'Live acoustic musicians or private DJ',
        'Discreet valet, security & white-glove service',
      ],
    },
    planningSupport: {
      fr: 'Planification confidentielle, installation rapide et remise en état complète après événement.',
      ar: 'تخطيط سري وتجهيز متكامل مع إعادة الفضاء إلى حالته الأصلية بعد الحفل.',
      en: 'Confidential logistics, precision setup, and complete post-event restoration.',
    },
    decorationPossibilities: {
      fr: 'Éclairage ambré architectural, bougies flottantes, mobilier velours et compositions florales sculpturales.',
      ar: 'إضاءة دافئة، شموع عائمة وأثاث مخملي مع تنسيقات نباتية فنية.',
      en: 'Warm amber architectural uplighting, candlelight, velvet lounge furniture, and sculptural florals.',
    },
    startingPriceMad: 7000,
    imageUrl: GENERATED_IMAGES.privateSoiree,
    galleryCategory: 'Soirées privées',
  },
  {
    id: 'srv-vip',
    slug: 'galas-vip',
    title: {
      fr: 'Galas et événements VIP',
      ar: 'حفلات الغالا وكبار الشخصيات',
      en: 'Galas & VIP Events',
    },
    shortDescription: {
      fr: 'Soirées de prestige, dîners de charité et cérémonies de remise de prix à l’esthétique haute couture.',
      ar: 'أمسيات مرموقة، حفلات خيرية، وتظاهرات لكبار الشخصيات بمعايير فخامة استثنائية.',
      en: 'Black-tie galas, charity dinners, and high-profile awards evenings crafted with couture precision.',
    },
    detailedDescription: {
      fr: 'Pensés pour les institutions, fondations et hôtes prestigieux, nos galas VIP marient protocole irréprochable, arts de la table et mise en scène spectaculaire.',
      ar: 'مصممة للمؤسسات والشخصيات المرموقة، تجمع حفلاتنا بين البروتوكول الدقيق وروعة الإخراج.',
      en: 'Designed for foundations, diplomatic hosts, and luxury houses, our VIP galas unite strict protocol with grand theatrical staging.',
    },
    options: {
      fr: [
        'Tapis d’honneur, photocall presse et accueil protocole',
        'Dîner gastronomique multi-services',
        'Orchestre symphonique ou performance artistique exclusive',
        'Coordination sécurité VIP et transferts privés',
      ],
      ar: [
        'بساط استقبال رسمي ومنصة تصوير إعلامي',
        'عشاء فاخر متعدد الأطباق',
        'عروض موسيقية وفنية حصرية',
        'تأمين كبار الشخصيات والتنقلات الخاصة',
      ],
      en: [
        'Red carpet arrival, press wall & VIP protocol',
        'Multi-course fine dining orchestration',
        'Orchestral ensembles & bespoke stage acts',
        'Executive security & private chauffeur dispatch',
      ],
    },
    planningSupport: {
      fr: 'Direction de production senior dédiée du cahier des charges jusqu’au départ du dernier invité.',
      ar: 'إدارة إنتاج عليا من وضع التصور حتى مغادرة آخر ضيف.',
      en: 'Senior executive production team overseeing every detail through final departure.',
    },
    decorationPossibilities: {
      fr: 'Lustres en cristal, colonnes florales monumentales, nappages champagne et menu calligraphié à la feuille d’or.',
      ar: 'ثريات كريستال، أعمدة زهور ضخمة وقوائم طعام مذهبة.',
      en: 'Crystal chandeliers, monumental floral installations, champagne linens, and gold-foil stationery.',
    },
    startingPriceMad: 15000,
    imageUrl: GENERATED_IMAGES.heroGala,
    galleryCategory: 'Événements VIP',
  },
  {
    id: 'srv-lancements',
    slug: 'lancements-produits',
    title: {
      fr: 'Lancements de produits',
      ar: 'إطلاق المنتجات',
      en: 'Product Launches',
    },
    shortDescription: {
      fr: 'Révélations de marque, showrooms éphémères et expériences presse immersives pour maisons exigeantes.',
      ar: 'حفلات إطلاق العلامات التجارية، صالات العرض المؤقتة وتجارب الصحافة والمؤثرين.',
      en: 'Brand reveals, pop-up showcases, and immersive press experiences for discerning houses.',
    },
    detailedDescription: {
      fr: 'Donnez à votre nouveau produit ou collection l’écrin architectural qu’il mérite devant la presse, vos clients VIP et vos partenaires à Casablanca.',
      ar: 'امنحوا منتجكم الجديد أو مجموعتكم إطاراً معمارياً يليق به أمام الصحافة والشركاء.',
      en: 'Give your new product or collection an architectural showcase designed to captivate press, VIP clients, and partners in Casablanca.',
    },
    options: {
      fr: [
        'Scénographie produit et socles d’exposition sur mesure',
        'Gestion des relations presse et accueil influenceurs',
        'Révélation scénique synchronisée son et lumière',
        'Cocktails dînatoires et coffrets cadeaux brandés',
      ],
      ar: [
        'تصميم منصات عرض مخصصة للمنتجات',
        'إدارة استقبال الصحافة والمؤثرين',
        'كشف مسرحي متزامن بالصوت والإضاءة',
        'ضيافة راقية وهدايا تذكارية للعلامة',
      ],
      en: [
        'Bespoke display plinths & architectural vitrines',
        'Press & VIP guest list curation',
        'Synchronized sound & light reveal moment',
        'Curated canapés & bespoke branded gifting',
      ],
    },
    planningSupport: {
      fr: 'Coordination créative avec vos équipes marketing, production technique et logistique de montage.',
      ar: 'تنسيق إبداعي متكامل مع فرق التسويق والإنتاج التقني.',
      en: 'Seamless alignment with your brand marketing team, fabrication partners, and press crew.',
    },
    decorationPossibilities: {
      fr: 'Travertin naturel, pierre sombre, éclairage muséal directionnel et signalétique laiton brossé.',
      ar: 'رخام طبيعي، حجر داكن، إضاءة متحفية موجهة ولوحات نحاسية.',
      en: 'Natural travertine, dark stone plinths, museum-grade spotlights, and brushed brass signage.',
    },
    startingPriceMad: 15000,
    imageUrl: GENERATED_IMAGES.productLaunch,
    galleryCategory: 'Événements professionnels',
  },
];

export const INITIAL_PACKAGES: PackageItem[] = [
  {
    id: 'pkg-basic',
    code: 'basic',
    name: {
      fr: 'Formule Basic',
      ar: 'الباقة الأساسية',
      en: 'Basic Package',
    },
    audience: {
      fr: 'Idéale pour célébrations intimes et accompagnement structuré',
      ar: 'مثالية للاحتفالات الخاصة والمواكبة المنظمة',
      en: 'Ideal for intimate celebrations & structured planning support',
    },
    startingPriceMad: 3000,
    features: {
      fr: [
        'Consultation initiale',
        'Planification de base & rétroplanning',
        'Assistance à l’organisation',
        'Décoration élégante de base',
        'Coordination complète le jour J',
      ],
      ar: [
        'استشارة أولية مخصصة',
        'تخطيط أساسي وجدول زمني',
        'المساعدة في التنظيم',
        'ديكور أنيق أساسي',
        'تنسيق كامل يوم الحدث',
      ],
      en: [
        'Initial planning consultation',
        'Core event timeline & planning',
        'Event organization assistance',
        'Essential refined decoration',
        'Event day coordination',
      ],
    },
    active: true,
    highlighted: false,
  },
  {
    id: 'pkg-premium',
    code: 'premium',
    name: {
      fr: 'Formule Premium',
      ar: 'الباقة المميزة',
      en: 'Premium Package',
    },
    audience: {
      fr: 'Parfaite pour mariages, fiançailles et événements d’entreprise',
      ar: 'مثالية لحفلات الزفاف والخطوبة وفعاليات الشركات',
      en: 'Tailored for weddings, engagements & corporate receptions',
    },
    startingPriceMad: 7000,
    features: {
      fr: [
        'Consultation personnalisée approfondie',
        'Planification complète de l’événement',
        'Décoration premium sur mesure',
        'Coordination des prestataires',
        'Coordination du service traiteur',
        'Gestion intégrale le jour J',
      ],
      ar: [
        'استشارة شخصية معمقة',
        'تخطيط شامل للحدث من البداية',
        'ديكور فاخر مصمم خصيصاً',
        'تنسيق كامل مع جميع الموردين',
        'إدارة وتنسيق خدمات التموين',
        'إشراف وإدارة كاملة يوم الحفل',
      ],
      en: [
        'Personalized creative consultation',
        'Complete end-to-end event planning',
        'Premium custom decoration',
        'Full supplier & vendor coordination',
        'Catering & hospitality coordination',
        'Comprehensive event day management',
      ],
    },
    active: true,
    highlighted: true,
  },
  {
    id: 'pkg-luxury',
    code: 'luxury',
    name: {
      fr: 'Formule Luxury',
      ar: 'الباقة الفاخرة',
      en: 'Luxury Package',
    },
    audience: {
      fr: 'Direction artistique totale pour galas VIP et réceptions d’exception',
      ar: 'إشراف فني شامل لحفلات الغالا والسهرات الاستثنائية',
      en: 'Couture full-service production for VIP galas & signature events',
    },
    startingPriceMad: 15000,
    features: {
      fr: [
        'Consultation exclusive & direction artistique',
        'Gestion intégrale de l’événement',
        'Scénographie & décoration haute couture',
        'Concept événementiel 100 % personnalisé',
        'Coordination de prestataires d’élite',
        'Supervision continue de toute l’équipe sur site',
      ],
      ar: [
        'استشارة حصرية وإدارة فنية كاملة',
        'إدارة شاملة لجميع تفاصيل الحدث',
        'ديكور وسينوغرافيا فاخرة',
        'تصور إبداعي مخصص بالكامل',
        'تنسيق نخبة الموردين والخدمات',
        'إشراف ميداني متواصل طوال الحدث',
      ],
      en: [
        'Exclusive executive consultation',
        'Full turnkey event management',
        'Luxury architectural decoration',
        '100% bespoke event concept',
        'Elite supplier & talent curation',
        'Complete multi-coordinator supervision',
      ],
    },
    active: true,
    highlighted: false,
  },
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    title: {
      fr: 'Gala de Prestige face à l’Atlantique',
      ar: 'حفل غالا مرموق مطل على المحيط',
      en: 'Atlantic Waterfront Prestige Gala',
    },
    category: 'Événements VIP',
    location: 'Casablanca — Corniche',
    imageUrl: GENERATED_IMAGES.heroGala,
    description: {
      fr: 'Dîner de gala pour 240 convives sous lustres en cristal avec orchidées blanches et dorures champagne.',
      ar: 'عشاء غالا لـ 240 ضيفاً تحت ثريات الكريستال مع تنسيقات الأوركيد الأبيض.',
      en: 'Black-tie dinner for 240 guests featuring crystal chandeliers, white orchids, and champagne table settings.',
    },
  },
  {
    id: 'gal-2',
    title: {
      fr: 'Réception de Mariage sous Arche Florale',
      ar: 'حفل زفاف تحت قوس الزهور البيضاء',
      en: 'Floral Arch Palace Wedding',
    },
    category: 'Mariages',
    location: 'Casablanca — Anfa',
    imageUrl: GENERATED_IMAGES.wedding,
    description: {
      fr: 'Mariage contemporain célébré dans un patio d’inspiration marocaine sublimé par des milliers de roses blanches.',
      ar: 'حفل زفاف معاصر في فناء مغربي أصيل مزين بآلاف الورود البيضاء والشموع.',
      en: 'Contemporary Moroccan courtyard reception framed by cascading white roses and golden candlelight.',
    },
  },
  {
    id: 'gal-3',
    title: {
      fr: 'Fiançailles au Crépuscule sur Terrasse',
      ar: 'حفل خطوبة عند الغروب في شرفة خاصة',
      en: 'Twilight Garden Terrace Engagement',
    },
    category: 'Fiançailles',
    location: 'Casablanca — Dar Bouazza',
    imageUrl: GENERATED_IMAGES.engagement,
    description: {
      fr: 'Table d’honneur intimiste illuminée aux lanternes dorées et guirlandes chaleureuses au coucher du soleil.',
      ar: 'مائدة احتفال حميمية مضاءة بالفوانيس الذهبية والزهور الناعمة عند الغروب.',
      en: 'Intimate sunset engagement table illuminated by brass lanterns and garden florals.',
    },
  },
  {
    id: 'gal-4',
    title: {
      fr: 'Sommet Économique & Conférence Annuelle',
      ar: 'القمة الاقتصادية والمؤتمر السنوي',
      en: 'Annual Executive Leadership Summit',
    },
    category: 'Événements professionnels',
    location: 'Casablanca — CFC',
    imageUrl: GENERATED_IMAGES.corporate,
    description: {
      fr: 'Scénographie architecturale noir et or avec régie audiovisuelle complète pour 350 dirigeants.',
      ar: 'تصميم مسرحي احترافي بالأسود والذهبي مع تجهيزات سمعية بصرية متكاملة.',
      en: 'Architectural obsidian and gold stage design with full AV production for 350 executives.',
    },
  },
  {
    id: 'gal-5',
    title: {
      fr: 'Soirée Privée & Lounge Gastronomique',
      ar: 'سهرة خاصة ولاونج فاخر',
      en: 'Private Cocktail Lounge Soirée',
    },
    category: 'Soirées privées',
    location: 'Casablanca — Californie',
    imageUrl: GENERATED_IMAGES.privateSoiree,
    description: {
      fr: 'Ambiance feutrée autour d’un bar en marbre noir, compositions botaniques et service mixologie signature.',
      ar: 'أجواء دافئة حول ركن ضيافة من الرخام الأسود مع تنسيقات نباتية فنية.',
      en: 'Intimate candlelit evening lounge featuring dark marble service and sculptural botanical centerpieces.',
    },
  },
  {
    id: 'gal-6',
    title: {
      fr: 'Lancement Haute Horlogerie en Galerie',
      ar: 'حفل إطلاق مجموعة ساعات فاخرة',
      en: 'Haute Horlogerie Gallery Launch',
    },
    category: 'Anniversaires',
    location: 'Casablanca — Racine',
    imageUrl: GENERATED_IMAGES.productLaunch,
    description: {
      fr: 'Exposition privée et célébration anniversaire d’une maison de luxe sur socles en travertin et pierre noire.',
      ar: 'معرض خاص واحتفال بذكرى تأسيس علامة فاخرة وسط إضاءة متحفية.',
      en: 'Private exhibition and brand anniversary reception on architectural travertine and obsidian plinths.',
    },
  },
];

export const INITIAL_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    author: 'Salma & Karim B. (Exemple)',
    role: {
      fr: 'Mariage — 220 invités · Casablanca',
      ar: 'حفل زفاف — 220 ضيفاً · الدار البيضاء',
      en: 'Wedding — 220 guests · Casablanca',
    },
    eventType: {
      fr: 'Formule Luxury',
      ar: 'الباقة الفاخرة',
      en: 'Luxury Package',
    },
    quote: {
      fr: 'Chaque détail de notre réception a dépassé nos attentes. La coordination entre les prestataires était invisible et nous avons profité de chaque instant.',
      ar: 'كل تفصيل في حفلنا فاق توقعاتنا. التنسيق بين الموردين كان سلساً واستمتعنا بكل لحظة.',
      en: 'Every detail of our reception exceeded expectations. Vendor coordination was effortless and we enjoyed every moment.',
    },
    isDemoSample: true,
  },
  {
    id: 'test-2',
    author: 'Direction Communication — Groupe Horizon (Exemple)',
    role: {
      fr: 'Séminaire Annuel · Casablanca Finance City',
      ar: 'الندوة السنوية · القطب المالي للدار البيضاء',
      en: 'Annual Seminar · Casablanca Finance City',
    },
    eventType: {
      fr: 'Événements d’entreprise',
      ar: 'فعاليات الشركات',
      en: 'Corporate Events',
    },
    quote: {
      fr: 'Rigueur, ponctualité et scénographie irréprochable pour nos 300 collaborateurs et partenaires internationaux.',
      ar: 'صرامة في التنظيم، دقة في المواعيد وتجهيز تقني مثالي لـ 300 مشارك.',
      en: 'Precision, punctuality, and impeccable staging for our 300 executives and international partners.',
    },
    isDemoSample: true,
  },
  {
    id: 'test-3',
    author: 'Nadia T. (Exemple)',
    role: {
      fr: 'Fiançailles Privées · Quartier Anfa',
      ar: 'حفل خطوبة خاص · حي أنفا',
      en: 'Private Engagement · Anfa District',
    },
    eventType: {
      fr: 'Formule Premium',
      ar: 'الباقة المميزة',
      en: 'Premium Package',
    },
    quote: {
      fr: 'Une écoute rare et une décoration florale raffinée qui ont émerveillé nos deux familles dès leur arrivée.',
      ar: 'استماع رائع وتنسيق زهور راقٍ أبهر العائلتين منذ لحظة الوصول.',
      en: 'Attentive guidance and refined floral styling that enchanted both families from the moment they arrived.',
    },
    isDemoSample: true,
  },
];

export const INITIAL_TEAM: TeamMember[] = [
  {
    id: 'team-1',
    name: 'Yasmine El Idrissi (Profil Démo)',
    role: {
      fr: 'Directrice Artistique & Fondatrice',
      ar: 'المديرة الفنية والمؤسِسة',
      en: 'Creative Director & Founder',
    },
    bio: {
      fr: 'Spécialisée en scénographie événementielle haut de gamme et architecture éphémère à Casablanca.',
      ar: 'متخصصة في تصميم الفضاءات الفاخرة والإخراج الفني للتظاهرات بالدار البيضاء.',
      en: 'Specializing in luxury event scenography and architectural spatial design in Casablanca.',
    },
    initials: 'YE',
    isDemoSample: true,
  },
  {
    id: 'team-2',
    name: 'Mehdi Benali (Profil Démo)',
    role: {
      fr: 'Directeur de Production & Logistique',
      ar: 'مدير الإنتاج واللوجستيك',
      en: 'Head of Production & Logistics',
    },
    bio: {
      fr: 'Pilote les conférences corporate, régies audiovisuelles et protocoles VIP partout au Maroc.',
      ar: 'يشرف على المؤتمرات الكبرى، التجهيزات التقنية وبروتوكول كبار الشخصيات بالمغرب.',
      en: 'Leads corporate summits, audiovisual engineering, and VIP protocol across Morocco.',
    },
    initials: 'MB',
    isDemoSample: true,
  },
  {
    id: 'team-3',
    name: 'Kenza Chraibi (Profil Démo)',
    role: {
      fr: 'Responsable Clientèle & Réservations',
      ar: 'مسؤولة علاقات العملاء والحجوزات',
      en: 'Client Concierge & Reservations Lead',
    },
    bio: {
      fr: 'Accompagne chaque client de la première demande de devis jusqu’à la clôture de l’événement.',
      ar: 'ترافق كل عميل من طلب عرض السعر الأولي حتى اختتام الحدث بنجاح.',
      en: 'Guides every client from initial proposal through seamless post-event wrap-up.',
    },
    initials: 'KC',
    isDemoSample: true,
  },
];

export const INITIAL_SETTINGS: AgencySettings = {
  phonePlaceholder: '+212 5XX-XX-XX-XX (Numéro d’exemple)',
  whatsappPlaceholder: '+212 6XX-XX-XX-XX (WhatsApp d’exemple)',
  emailPlaceholder: 'contact@eventpro-casablanca.example',
  officeAddress: 'Boulevard d’Anfa, Quartier Racine (Adresse de démonstration)',
  cityCountry: 'Casablanca, Maroc',
  instagramUrl: 'https://instagram.com',
  facebookUrl: 'https://facebook.com',
  linkedinUrl: 'https://linkedin.com',
};

export const INITIAL_DEMO_USERS: UserAccount[] = [
  {
    id: 'demo-customer-1',
    fullName: 'Compte Client Démo',
    email: 'client.demo@eventpro.example',
    phone: '+212 6XX-XX-XX-01',
    whatsapp: '+212 6XX-XX-XX-01',
    city: 'Casablanca',
    role: 'customer',
    createdAt: '2026-11-15T10:00:00.000Z',
  },
  {
    id: 'demo-admin-1',
    fullName: 'Administrateur Démo EVENT PRO',
    email: 'admin.demo@eventpro.example',
    phone: '+212 5XX-XX-XX-00',
    whatsapp: '+212 6XX-XX-XX-00',
    city: 'Casablanca',
    role: 'admin',
    createdAt: '2026-10-01T09:00:00.000Z',
  },
];

export const INITIAL_DEMO_BOOKINGS: BookingRecord[] = [
  {
    bookingId: 'EP-2026-1042',
    customerId: 'demo-customer-1',
    fullName: 'Compte Client Démo',
    email: 'client.demo@eventpro.example',
    phone: '+212 6XX-XX-XX-01',
    whatsapp: '+212 6XX-XX-XX-01',
    eventType: 'Mariages',
    eventTitle: 'Réception Mariage Printemps (Exemple)',
    eventDate: '2027-04-18',
    eventTime: '19:30',
    location: 'Domaine Privé Anfa (Lieu exemple)',
    city: 'Casablanca',
    guestCount: 180,
    packageId: 'pkg-luxury',
    packageName: 'Formule Luxury',
    budget: 85000,
    decorationPreferences: 'Orchidées blanches, bougies dorées, nappes ivoire',
    cateringRequirements: 'Menu gastronomique marocain & international sans allergènes',
    photographyRequirements: 'Reportage photo + film drone 4K',
    additionalServices: ['Orchestre live', 'Voiturier VIP'],
    additionalRequirements: 'Exemple de dossier de réservation pour démonstration du suivi client.',
    status: 'Confirmée',
    createdAt: '2026-11-20T14:30:00.000Z',
    updatedAt: '2026-11-22T11:15:00.000Z',
  },
  {
    bookingId: 'EP-2026-1089',
    customerId: 'demo-customer-1',
    fullName: 'Compte Client Démo',
    email: 'client.demo@eventpro.example',
    phone: '+212 6XX-XX-XX-01',
    whatsapp: '+212 6XX-XX-XX-01',
    eventType: 'Événements d’entreprise',
    eventTitle: 'Gala Partenaires Finance (Exemple)',
    eventDate: '2027-02-12',
    eventTime: '18:00',
    location: 'Hôtel Quartier CFC (Lieu exemple)',
    city: 'Casablanca',
    guestCount: 120,
    packageId: 'pkg-premium',
    packageName: 'Formule Premium',
    budget: 45000,
    decorationPreferences: 'Noir profond, éclairage ambré et scène minimaliste',
    cateringRequirements: 'Cocktail dînatoire et accueil café premium',
    photographyRequirements: 'Photographe corporate et couverture presse',
    additionalServices: ['Régie audiovisuelle', 'Hôtesses bilingues'],
    additionalRequirements: 'Demande de démonstration en attente de validation administrateur.',
    status: 'En attente',
    createdAt: '2026-12-01T16:45:00.000Z',
    updatedAt: '2026-12-01T16:45:00.000Z',
  },
];

export const INITIAL_DEMO_MESSAGES: ContactMessage[] = [
  {
    id: 'msg-demo-1',
    fullName: 'Visiteur Démo (Exemple)',
    email: 'visiteur.demo@eventpro.example',
    phone: '+212 6XX-XX-XX-99',
    subject: 'Demande de disponibilité salle Casablanca — Mai 2027',
    message:
      'Bonjour, nous souhaitons organiser un lancement de produit pour environ 90 invités à Casablanca. Pouvez-vous nous présenter vos formules disponibles ?',
    status: 'Nouveau',
    createdAt: '2026-12-02T10:20:00.000Z',
  },
];
