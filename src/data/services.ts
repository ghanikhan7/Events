import { BilingualText } from "@/i18n/translations";

export interface ServiceItem {
  id: string;
  number: string;
  title: BilingualText;
  shortDesc: BilingualText;
  fullDesc: BilingualText;
  image: string;
  idealScale: BilingualText;
  deliverables: BilingualText[];
}

export const servicesData: ServiceItem[] = [
  {
    id: "wedding-planning",
    number: "01",
    title: {
      en: "Wedding Planning & Management",
      ar: "تخطيط وإدارة حفلات الزفاف",
    },
    shortDesc: {
      en: "Multi-day destination weddings and royal ballroom receptions crafted with poetic spatial architecture.",
      ar: "حفلات زفاف فاخرة في أرقى الوجهات والقصور العالمية بتصميم معماري شاعري وإدارة شاملة.",
    },
    fullDesc: {
      en: "From historic European estates to opulent Gulf ballrooms, we design and manage every chapter of your wedding celebration—uniting ceremony architecture, haute floristry, culinary choreography, and discreet guest hospitality.",
      ar: "من القصور الأوروبية التاريخية إلى أرقى قاعات الخليج، نُصمّم ونُدير كل فصل من فصول زفافكم—جامعين بين هندسة القاعة، وتنسيقات الزهور الراقية، وتجربة الضيافة الفاخرة.",
    },
    image: "/images/wedding-palace.jpg",
    idealScale: {
      en: "80 – 1,200 Guests",
      ar: "80 – 1,200 ضيف",
    },
    deliverables: [
      {
        en: "Destination venue scouting & architectural layout",
        ar: "اختيار القصور والوجهات والتخطيط المعماري للقاعة",
      },
      {
        en: "Bespoke floral installations & table scenography",
        ar: "تنسيقات زهور نحتية وتصميم فاخر لطاولات الضيافة",
      },
      {
        en: "Guest concierge, travel logistics & full event-day direction",
        ar: "خدمات ضيافة وتنقلات الضيوف والإخراج الميداني الكامل",
      },
    ],
  },
  {
    id: "engagement-ceremonies",
    number: "02",
    title: {
      en: "Engagement Ceremonies",
      ar: "حفلات ومراسم الخطوبة",
    },
    shortDesc: {
      en: "Intimate, luminous gatherings celebrating the beginning of a shared chapter with refined romantic artistry.",
      ar: "أمسيات خطوبة راقية تحتفي ببداية فصل جديد من الحياة بجماليات رومانسية متفردة.",
    },
    fullDesc: {
      en: "We craft deeply personal engagement evenings—whether on a Mediterranean cliffside terrace or inside a private residence—balancing cultural heritage, sculptural florals, and effortless warmth.",
      ar: "نُبدع أمسيات خطوبة تحمل بصمتكم الخاصة—سواء على شرفة مطلة على البحر أو في قصر خاص—مع توازن راقٍ بين التقاليد الأصيلة والتصميم المعاصر.",
    },
    image: "/images/engagement-ceremony.jpg",
    idealScale: {
      en: "40 – 400 Guests",
      ar: "40 – 400 ضيف",
    },
    deliverables: [
      {
        en: "Custom floral arches, lounge styling & silk drapery",
        ar: "أقواس زهور مصممة خصيصاً وتنسيق الجلسات والأقمشة الحريرية",
      },
      {
        en: "Bespoke culinary & patisserie curation",
        ar: "تنظيم قوائم الضيافة والحلويات الفاخرة",
      },
      {
        en: "Acoustic ensembles & candlelit twilight lighting",
        ar: "فرق موسيقية حية وإضاءة شاعرية متدرجة",
      },
    ],
  },
  {
    id: "birthday-celebrations",
    number: "03",
    title: {
      en: "Birthday Celebrations",
      ar: "احتفالات أعياد الميلاد الفاخرة",
    },
    shortDesc: {
      en: "Milestone birthday soirées transformed into immersive, theatrical dining and entertainment worlds.",
      ar: "أمسيات أعياد ميلاد استثنائية تتحول إلى تجارب ضيافة وعروض فنية غامرة.",
    },
    fullDesc: {
      en: "Every milestone deserves a signature atmosphere. From candlelit glass conservatories to dramatic rooftop lounges, we conceive imaginative themes, custom menus, and surprise live performances.",
      ar: "كل محطة عمرية مميزة تستحق أجواءً استثنائية. من الحدائق الزجاجية المضاءة بالشموع إلى الأسطح الفاخرة، نبتكر مفاهيم متكاملة وقوائم طعام مخصصة وعروضاً حية.",
    },
    image: "/images/private-celebration.jpg",
    idealScale: {
      en: "30 – 300 Guests",
      ar: "30 – 300 ضيف",
    },
    deliverables: [
      {
        en: "Bespoke theme direction & custom stationery suite",
        ar: "هوية بصرية ومفهوم مخصص مع بطاقات دعوة فاخرة",
      },
      {
        en: "Fine dining choreography & mixology theater",
        ar: "تنسيق عشاء فاخر وتجارب مشروبات مبتكرة",
      },
      {
        en: "Curated DJs, live vocalists & immersive lighting",
        ar: "موسيقى حية ومطربون مختارون وإضاءة تفاعلية",
      },
    ],
  },
  {
    id: "private-parties",
    number: "04",
    title: {
      en: "Private Parties",
      ar: "الحفلات والسهرات الخاصة",
    },
    shortDesc: {
      en: "Discreet, high-concept private soirées hosted in estates, yachts, and architectural sanctuaries.",
      ar: "سهرات وحفلات خاصة بأعلى درجات الخصوصية في القصور واليخوت والوجهات المنتقاة.",
    },
    fullDesc: {
      en: "Designed for hosts who value privacy and effortless elegance. We transform private residences, yachts, and desert sanctuaries into unforgettable nocturnal salons with zero operational friction.",
      ar: "مصممة لأصحاب الذوق الرفيع الباحثين عن الخصوصية والأناقة السلسة. نحول القصور الخاصة واليخوت والمنتجعات إلى صالونات مسائية لا تُنسى.",
    },
    image: "/images/about-atelier.jpg",
    idealScale: {
      en: "25 – 250 Guests",
      ar: "25 – 250 ضيف",
    },
    deliverables: [
      {
        en: "NDA-protected planning & private estate transformation",
        ar: "تخطيط بسرية تامة وتحويل متكامل للمساحات الخاصة",
      },
      {
        en: "Bespoke lounge furniture, scent design & table art",
        ar: "أثاث جلسات مخصص وتصميم عطر المكان وفن المائدة",
      },
      {
        en: "VIP security coordination & valet arrival flow",
        ar: "تنسيق الأمن والبروتوكول وتجربة استقبال الضيوف",
      },
    ],
  },
  {
    id: "corporate-events",
    number: "05",
    title: {
      en: "Corporate Events",
      ar: "فعاليات الشركات والمؤسسات",
    },
    shortDesc: {
      en: "Executive retreats, annual forums, and leadership gatherings engineered for brand prestige.",
      ar: "ملتقيات قيادية وفعاليات مؤسسية مصممة لتعزيز هيبة ومكانة العلامة التجارية.",
    },
    fullDesc: {
      en: "We elevate corporate gatherings beyond conventional conference rooms—creating architectural brand environments, seamless executive hospitality, and crystal-clear audio-visual storytelling.",
      ar: "نرتقي بفعاليات الشركات بعيداً عن القوالب التقليدية، عبر بيئات معمارية تعكس هوية العلامة التجارية وضيافة تنفيذية راقية وإنتاج سمعي بصري فائق الدقة.",
    },
    image: "/images/corporate-summit.jpg",
    idealScale: {
      en: "50 – 1,500 Delegates",
      ar: "50 – 1,500 مشارك",
    },
    deliverables: [
      {
        en: "Brand-aligned spatial design & keynote staging",
        ar: "تصميم مكاني متوافق مع الهوية المؤسسية ومنصات خطابات",
      },
      {
        en: "Executive concierge, registration & hospitality",
        ar: "إدارة التسجيل واستقبال القيادات والضيافة التنفيذية",
      },
      {
        en: "Live streaming, interpretation & broadcast AV",
        ar: "البث المباشر والترجمة الفورية والأنظمة الصوتية الاحترافية",
      },
    ],
  },
  {
    id: "conferences-exhibitions",
    number: "06",
    title: {
      en: "Conferences & Exhibitions",
      ar: "المؤتمرات والمعارض الدولية",
    },
    shortDesc: {
      en: "Museum-grade exhibition pavilions and multi-track international summits built with architectural rigor.",
      ar: "أجنحة معارض بمستوى المتاحف العالمية ومؤتمرات دولية متعددة المسارات بدقة هندسية.",
    },
    fullDesc: {
      en: "Our exhibition architects and technical directors craft travertine, brass, and glass pavilions alongside multi-hall conference operations that command global attention.",
      ar: "يُبدع مهندسو المعارض ومديرو الإنتاج لدينا أجنحة فاخرة ومؤتمرات كبرى تجمع بين الجاذبية البصرية والتنظيم اللوجستي السلس.",
    },
    image: "/images/exhibition-pavilion.jpg",
    idealScale: {
      en: "300 – 5,000+ Attendees",
      ar: "300 – 5,000+ زائر",
    },
    deliverables: [
      {
        en: "Bespoke exhibition pavilion architecture & fabrication",
        ar: "تصميم وتصنيع أجنحة المعارض والمنصات المخصصة",
      },
      {
        en: "Delegate flow engineering, wayfinding & VIP lounges",
        ar: "هندسة حركة الزوار واللوحات الإرشادية وصالات كبار الشخصيات",
      },
      {
        en: "Multi-stage technical production & speaker management",
        ar: "إدارة الإنتاج التقني للمسارح المتعددة وتنسيق المتحدثين",
      },
    ],
  },
  {
    id: "product-launches",
    number: "07",
    title: {
      en: "Product Launches",
      ar: "حفلات إطلاق المنتجات والعلامات",
    },
    shortDesc: {
      en: "High-fashion reveals and theatrical brand immersions engineered for press, VIPs, and global resonance.",
      ar: "إطلاقات مبهرة للعلامات الفاخرة وتجارب تفاعلية مصممة للإعلام وكبار الشخصيات.",
    },
    fullDesc: {
      en: "We choreograph dramatic unveiling moments for luxury maisons, automotive marques, and global innovators—turning every reveal into a shareable editorial icon.",
      ar: "نُخرج لحظات الكشف عن المنتجات الجديدة لدور الأزياء والمجوهرات والعلامات العالمية بأسلوب سينمائي يترك أثراً إعلامياً طويل الأمد.",
    },
    image: "/images/product-launch.jpg",
    idealScale: {
      en: "60 – 800 Guests",
      ar: "60 – 800 ضيف",
    },
    deliverables: [
      {
        en: "Hero reveal mechanics, kinetic lighting & projection",
        ar: "آليات الكشف الدرامي والإضاءة الحركية والعروض المرئية",
      },
      {
        en: "Press preview zones, photo call & editorial lighting",
        ar: "مناطق الصحافة والتصوير التحريري وتجربة الإعلاميين",
      },
      {
        en: "Interactive product display plinths & sensory touchpoints",
        ar: "منصات عرض تفاعلية وتجارب حسية للعلامة التجارية",
      },
    ],
  },
  {
    id: "gala-dinners",
    number: "08",
    title: {
      en: "Gala Dinners",
      ar: "حفلات العشاء الرسمية (الجالا)",
    },
    shortDesc: {
      en: "Black-tie palace banquets uniting symphonic entertainment, couture tablescapes, and fine gastronomy.",
      ar: "مآدب عشاء رسمية فاخرة تجمع بين العروض الأوركسترالية وتصاميم الموائد الراقية.",
    },
    fullDesc: {
      en: "Our signature discipline: grand candlelit gala dinners for philanthropic foundations, luxury brands, and international award nights—executed with theatrical grace.",
      ar: "تخصصنا الأبرز: حفلات عشاء جالا مضاءة بالشموع للمؤسسات الخيرية وحفلات الجوائز الدولية والجهات الرسمية، بأعلى معايير الأناقة والبروتوكول.",
    },
    image: "/images/hero-gala.jpg",
    idealScale: {
      en: "150 – 1,500 Guests",
      ar: "150 – 1,500 ضيف",
    },
    deliverables: [
      {
        en: "Couture tablescapes, crystal chandeliers & floral canopies",
        ar: "تصميم موائد فاخرة وثريات كريستال ومظلات زهور",
      },
      {
        en: "Award ceremony show-calling & red-carpet arrival",
        ar: "إخراج حفلات التكريم وتنظيم السجادة الحمراء",
      },
      {
        en: "Synchronized fine-dining service & orchestral programming",
        ar: "تزامن تقديم العشاء الفاخر مع العروض الموسيقية الحية",
      },
    ],
  },
  {
    id: "stage-design-production",
    number: "09",
    title: {
      en: "Stage Design & Event Production",
      ar: "تصميم المسارح والإنتاج الفني",
    },
    shortDesc: {
      en: "Monumental scenic architecture, volumetric lighting design, and concert-grade acoustic engineering.",
      ar: "هندسة مسارح معمارية مهيبة، وتصميم إضاءة سينمائية، وأنظمة صوتيات بمستوى الحفلات العالمية.",
    },
    fullDesc: {
      en: "Our technical directors engineer custom stage sets, LED sculptures, rigging, and spatial audio systems that transform cavernous halls into intimate, awe-inspiring theaters.",
      ar: "يصمم مهندسو الإنتاج لدينا مسارح مخصصة، وشاشات فنية، وأنظمة إضاءة وصوتيات متطورة تحول القاعات الكبرى إلى مسارح ساحرة.",
    },
    image: "/images/stage-production.jpg",
    idealScale: {
      en: "100 – 10,000+ Capacity",
      ar: "100 – 10,000+ متفرج",
    },
    deliverables: [
      {
        en: "3D scenic architecture, CAD rigging & custom fabrication",
        ar: "تصميم مسارح ثلاثي الأبعاد ومخططات هندسية وتصنيع خاص",
      },
      {
        en: "Time-coded lighting, LED media & spatial sound design",
        ar: "برمجة الإضاءة المتزامنة والعروض البصرية والهندسة الصوتية",
      },
      {
        en: "Show direction, rehearsal management & technical crews",
        ar: "إخراج العروض وإدارة البروفات والفرق التقنية المتخصصة",
      },
    ],
  },
  {
    id: "decoration-entertainment",
    number: "10",
    title: {
      en: "Event Decoration & Entertainment",
      ar: "ديكورات الفعاليات والعروض الترفيهية",
    },
    shortDesc: {
      en: "Sculptural botanicals, bespoke furnishings, and world-class live artistry curated for every mood.",
      ar: "ديكورات وزهور نحتية، وأثاث مصمم خصيصاً، وعروض فنية وموسيقية عالمية لكل مناسبة.",
    },
    fullDesc: {
      en: "From hanging floral ceilings and custom velvet lounges to chamber orchestras, aerialists, and international vocalists, we curate both the visual poetry and the living heartbeat of your event.",
      ar: "من أسقف الزهور المعلقة والجلسات المخملية الفاخرة إلى الفرق الأوركسترالية والفنانين العالميين، نصنع الجمال البصري والنبض الحي لأمسيتكم.",
    },
    image: "/images/wedding-palace.jpg",
    idealScale: {
      en: "Tailored to Any Scale",
      ar: "مصممة لمختلف الأحجام",
    },
    deliverables: [
      {
        en: "Haute floral architecture & custom textile styling",
        ar: "تصاميم زهور فاخرة وتنسيق أقمشة وديكورات مخصصة",
      },
      {
        en: "Global talent booking: orchestras, DJs & bespoke acts",
        ar: "حجز وإدارة الفنانين العالميين والفرق الموسيقية والعروض الحية",
      },
      {
        en: "Bespoke lighting wash, candle styling & scent curation",
        ar: "تصميم الإضاءة الديكورية والشموع وهوية العطر المكاني",
      },
    ],
  },
];
