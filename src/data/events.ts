import { BilingualText } from "@/i18n/translations";

export type EventCategory =
  | "weddings"
  | "corporate"
  | "private"
  | "exhibitions";

export interface EventGalleryImage {
  src: string;
  caption: BilingualText;
}

export interface EventVideoChapter {
  timecode: string;
  title: BilingualText;
  image: string;
}

export interface EventProject {
  slug: string;
  category: EventCategory;
  featured: boolean;
  title: BilingualText;
  subtitle: BilingualText;
  location: BilingualText;
  guests: BilingualText;
  season: BilingualText;
  coverImage: string;
  concept: BilingualText;
  execution: BilingualText;
  highlights: BilingualText[];
  gallery: EventGalleryImage[];
  videoReel: {
    duration: string;
    title: BilingualText;
    chapters: EventVideoChapter[];
  };
}

export const eventsData: EventProject[] = [
  {
    slug: "palais-lumiere-gala",
    category: "corporate",
    featured: true,
    title: {
      en: "Palais Lumière Black-Tie Gala",
      ar: "حفل عشاء قصر لوميير الرسمي",
    },
    subtitle: {
      en: "An architectural candlelit palace banquet celebrating European haute craftsmanship.",
      ar: "مأدبة عشاء رسمية على ضوء الشموع في قصر تاريخي احتفاءً بالحرفية الأوروبية الراقية.",
    },
    location: { en: "Paris, France (Demo)", ar: "باريس، فرنسا (تجريبي)" },
    guests: { en: "420 Guests", ar: "420 ضيفاً" },
    season: { en: "Autumn · Demo Edition", ar: "الخريف · نسخة تجريبية" },
    coverImage: "/images/hero-gala.jpg",
    concept: {
      en: "Inspired by 18th-century chandelier geometry and contemporary minimalism, we framed the grand ballroom with 60-meter ivory banquet tables, muted burgundy velvet seating, and floating crystal light.",
      ar: "استلهمنا التصميم من هندسة الثريات الكلاسيكية بروح معاصرة، حيث امتدت موائد عاجية بطول 60 متراً مع مقاعد مخملية بلون العنابي الهادئ وإضاءة كريستالية دافئة.",
    },
    execution: {
      en: "Over 48 hours of silent load-in, our production team installed 3,400 hand-tapered candles, a concealed 24-piece string ensemble stage, and synchronized theatrical dimming for each culinary course.",
      ar: "خلال 48 ساعة من التجهيز المتقن، ثبّت فريق الإنتاج 3,400 شمعة يدوية ومنصة لفرقة وترية من 24 عازفاً مع برمجة إضاءة متزامنة مع كل طبق.",
    },
    highlights: [
      {
        en: "Custom 60m travertine-finish banquet architecture",
        ar: "تصميم موائد بطول 60 متراً بلمسات الرخام الطبيعي",
      },
      {
        en: "24-piece chamber orchestra with spatial acoustic tuning",
        ar: "أوركسترا من 24 عازفاً بهندسة صوتية محيطية",
      },
      {
        en: "Bespoke ivory orchid & muted burgundy floral runners",
        ar: "تنسيقات ممتدة من الأوركيد العاجي والورود العنابية",
      },
    ],
    gallery: [
      {
        src: "/images/hero-gala.jpg",
        caption: {
          en: "Main ballroom candlelit banquet perspective",
          ar: "المنظور الرئيسي لقاعة العشاء المضاءة بالشموع",
        },
      },
      {
        src: "/images/stage-production.jpg",
        caption: {
          en: "Symphonic gala stage & volumetric gold lighting",
          ar: "المسرح الأوركسترالي والإضاءة الذهبية المعمارية",
        },
      },
      {
        src: "/images/product-launch.jpg",
        caption: {
          en: "Atrium reception & welcome champagne gallery",
          ar: "ردهة الاستقبال ومعرض الترحيب بالضيوف",
        },
      },
      {
        src: "/images/about-atelier.jpg",
        caption: {
          en: "Pre-production textile & spatial design atelier",
          ar: "مرحلة اختيار الأقمشة والمخططات المعمارية في الأتيليه",
        },
      },
    ],
    videoReel: {
      duration: "01:45",
      title: {
        en: "Palais Lumière — Atmosphere Highlight (Demo)",
        ar: "قصر لوميير — عرض الأجواء السينمائي (تجريبي)",
      },
      chapters: [
        {
          timecode: "00:00",
          title: { en: "Twilight Arrival", ar: "لحظة الوصول المسائي" },
          image: "/images/product-launch.jpg",
        },
        {
          timecode: "00:35",
          title: { en: "Grand Ballroom Reveal", ar: "الكشف عن القاعة الكبرى" },
          image: "/images/hero-gala.jpg",
        },
        {
          timecode: "01:10",
          title: { en: "Symphonic Finale", ar: "الختام الأوركسترالي" },
          image: "/images/stage-production.jpg",
        },
      ],
    },
  },
  {
    slug: "villa-serena-wedding",
    category: "weddings",
    featured: true,
    title: {
      en: "Villa Serena Twilight Wedding",
      ar: "حفل زفاف فيلا سيرينا على البحيرة",
    },
    subtitle: {
      en: "A three-day destination wedding overlooking Italian waters beneath canopies of white orchids.",
      ar: "احتفال زفاف دولي لمدة ثلاثة أيام يطل على المياه الإيطالية تحت مظلات الأوركيد الأبيض.",
    },
    location: { en: "Lake Como, Italy (Demo)", ar: "بحيرة كومو، إيطاليا (تجريبي)" },
    guests: { en: "280 Guests", ar: "280 ضيفاً" },
    season: { en: "Summer · Demo Edition", ar: "الصيف · نسخة تجريبية" },
    coverImage: "/images/wedding-palace.jpg",
    concept: {
      en: "Designed around the reflection of twilight on calm water, the celebration paired historic stone balustrades with cascading white phalaenopsis orchids, ivory linen drapes, and champagne brass candelabras.",
      ar: "صُمّم الحفل ليتناغم مع انعكاس الشفق على صفحة الماء، جامعاً بين الشرفات الحجرية التاريخية وأزهار الأوركيد الأبيض المنسدلة والشمعدانات النحاسية.",
    },
    execution: {
      en: "Our cross-border wedding producers coordinated private Riva boat arrivals, a custom glass dining pavilion, three live musical acts, and dedicated multilingual guest concierges.",
      ar: "نسّق فريق الإنتاج الدولي وصول الضيوف بالقوارب الخاصة، وبناء جناح عشاء زجاجي، وثلاث فرق موسيقية حية، مع خدمة كونسيرج متعددة اللغات.",
    },
    highlights: [
      {
        en: "Lakeside reception canopy with 12,000 warm micro-lights",
        ar: "مظلة استقبال مطلة على البحيرة بـ 12,000 نقطة إضاءة دافئة",
      },
      {
        en: "Private fleet boat choreography at sunset",
        ar: "وصول منظم للضيوف بالقوارب الكلاسيكية عند الغروب",
      },
      {
        en: "Bespoke ivory floral architecture & gold table detailing",
        ar: "تصميم زهور عاجي فاخر وتفاصيل موائد بلمسات ذهبية",
      },
    ],
    gallery: [
      {
        src: "/images/wedding-palace.jpg",
        caption: {
          en: "Twilight lakeside banquet beneath floral canopies",
          ar: "عشاء الزفاف عند الغروب تحت مظلات الزهور",
        },
      },
      {
        src: "/images/engagement-ceremony.jpg",
        caption: {
          en: "Golden-hour terrace ceremony lounge",
          ar: "جلسة الترحيب والشرفة الحجرية عند الغروب",
        },
      },
      {
        src: "/images/private-celebration.jpg",
        caption: {
          en: "Late-night candlelit conservatory afterparty",
          ar: "أمسية الاحتفال المسائية في الحديقة الزجاجية",
        },
      },
    ],
    videoReel: {
      duration: "02:10",
      title: {
        en: "Villa Serena — Wedding Film Highlight (Demo)",
        ar: "فيلا سيرينا — مقتطف فيلم الزفاف (تجريبي)",
      },
      chapters: [
        {
          timecode: "00:00",
          title: { en: "Golden Hour Ceremony", ar: "مراسم الغروب" },
          image: "/images/engagement-ceremony.jpg",
        },
        {
          timecode: "00:48",
          title: { en: "Lakeside Reception", ar: "الاستقبال على البحيرة" },
          image: "/images/wedding-palace.jpg",
        },
        {
          timecode: "01:30",
          title: { en: "Candlelit Afterparty", ar: "الأمسية على ضوء الشموع" },
          image: "/images/private-celebration.jpg",
        },
      ],
    },
  },
  {
    slug: "aurelia-maison-launch",
    category: "corporate",
    featured: true,
    title: {
      en: "Aurelia Maison Global Unveiling",
      ar: "الإطلاق العالمي لدار أوريليا",
    },
    subtitle: {
      en: "A sculptural museum-atrium product launch uniting dramatic lighting and haute hospitality.",
      ar: "حفل إطلاق عالمي في ردهة متحفية يجمع بين الإضاءة المعمارية والضيافة الفاخرة.",
    },
    location: { en: "Geneva, Switzerland (Demo)", ar: "جنيف، سويسرا (تجريبي)" },
    guests: { en: "310 VIP & Press", ar: "310 من كبار الشخصيات والإعلام" },
    season: { en: "Spring · Demo Edition", ar: "الربيع · نسخة تجريبية" },
    coverImage: "/images/product-launch.jpg",
    concept: {
      en: "We turned a limestone museum atrium into a dramatic mirror-black stage, focusing every sightline onto a suspended sculptural centerpiece illuminated by architectural pinpoint beams.",
      ar: "حوّلنا ردهة متحفية من الحجر الجيري إلى مسرح عاكس باللون الفحمي العميق، مع توجيه الأنظار إلى تحفة نحتية مركزية مضاءة بحزم ضوئية معمارية دقيقة.",
    },
    execution: {
      en: "Custom reflective flooring, synchronized kinetic spotlighting, private collector preview suites, and an editorial press gallery delivered an unforgettable brand debut.",
      ar: "أرضيات عاكسة مخصصة، وإضاءة حركية متزامنة، وأجنحة عرض خاصة لكبار المقتنين، مع قاعة مخصصة للتغطية الإعلامية العالمية.",
    },
    highlights: [
      {
        en: "Gloss-charcoal mirror floor spanning 600 sqm",
        ar: "أرضية فحمية عاكسة بمساحة 600 متر مربع",
      },
      {
        en: "Synchronized theatrical product reveal sequence",
        ar: "تسلسل إخراجي متزامن للحظة الكشف عن المنتج",
      },
      {
        en: "Private collector salons with bespoke scenting",
        ar: "صالونات عرض خاصة لكبار الشخصيات بهوية عطرية مخصصة",
      },
    ],
    gallery: [
      {
        src: "/images/product-launch.jpg",
        caption: {
          en: "Main museum atrium & centerpiece reveal",
          ar: "الردهة الرئيسية ولحظة الكشف المركزي",
        },
      },
      {
        src: "/images/exhibition-pavilion.jpg",
        caption: {
          en: "Curated travertine exhibition gallery",
          ar: "معرض العرض المصمم من حجر الترافرتين والنحاس",
        },
      },
      {
        src: "/images/corporate-summit.jpg",
        caption: {
          en: "Keynote & executive press briefing hall",
          ar: "قاعة الكلمة الرئيسية والمؤتمر الصحفي",
        },
      },
    ],
    videoReel: {
      duration: "01:30",
      title: {
        en: "Aurelia Maison — Launch Showreel (Demo)",
        ar: "دار أوريليا — عرض الإطلاق (تجريبي)",
      },
      chapters: [
        {
          timecode: "00:00",
          title: { en: "Atrium Immersion", ar: "أجواء الردهة المتحفية" },
          image: "/images/product-launch.jpg",
        },
        {
          timecode: "00:40",
          title: { en: "Exhibition Preview", ar: "جولة المعرض الخاص" },
          image: "/images/exhibition-pavilion.jpg",
        },
        {
          timecode: "01:05",
          title: { en: "Executive Keynote", ar: "الكلمة الرئيسية" },
          image: "/images/corporate-summit.jpg",
        },
      ],
    },
  },
  {
    slug: "al-noor-engagement-soiree",
    category: "private",
    featured: false,
    title: {
      en: "Terrace of Light Engagement Soirée",
      ar: "أمسية خطوبة شرفة النور",
    },
    subtitle: {
      en: "Golden-hour Mediterranean elegance infused with warm Gulf hospitality and muted burgundy silk.",
      ar: "أناقة متوسطية عند الغروب تمتزج بكرم الضيافة العربية وحرير العنابي الهادئ.",
    },
    location: { en: "Dubai, UAE (Demo)", ar: "دبي، الإمارات (تجريبي)" },
    guests: { en: "350 Guests", ar: "350 ضيفاً" },
    season: { en: "Winter · Demo Edition", ar: "الشتاء · نسخة تجريبية" },
    coverImage: "/images/engagement-ceremony.jpg",
    concept: {
      en: "A sculpted architectural floral arch anchored an open-air stone terrace, paired with hand-draped burgundy silk, ivory velvet majlis lounges, and a crystal celebration tower.",
      ar: "توسّط الشرفة الحجرية المفتوحة قوس زهور معماري نحتي، محاطاً بستائر حريرية عنابية وجلسات مخملية عاجية راقية.",
    },
    execution: {
      en: "Full custom carpentry, live oud-and-cello duet, bespoke Arabian-French gastronomy, and seamless twilight-to-midnight lighting transformation.",
      ar: "تنفيذ نجارة وديكورات خاصة، وثنائي عود وتشيلو حي، وقائمة ضيافة تجمع بين المطبخ العربي والفرنسي مع تحول متدرج للإضاءة المسائية.",
    },
    highlights: [
      {
        en: "Sculptural ivory botanical arch & burgundy silk drapery",
        ar: "قوس زهور عاجي نحتي مع أقمشة حريرية عنابية",
      },
      {
        en: "Bespoke modern majlis & terrace lounge seating",
        ar: "جلسات معاصرة فاخرة مصممة خصيصاً للشرفة",
      },
      {
        en: "Live oud & classical strings acoustic curation",
        ar: "عزف حي يجمع بين العود والآلات الوترية الكلاسيكية",
      },
    ],
    gallery: [
      {
        src: "/images/engagement-ceremony.jpg",
        caption: {
          en: "Golden-hour engagement terrace & floral arch",
          ar: "شرفة الخطوبة عند الغروب وقوس الزهور النحتي",
        },
      },
      {
        src: "/images/private-celebration.jpg",
        caption: {
          en: "Intimate family dining conservatory",
          ar: "قاعة العشاء العائلي الخاصة",
        },
      },
      {
        src: "/images/wedding-palace.jpg",
        caption: {
          en: "Evening candlelit garden ambiance",
          ar: "الأجواء المسائية المضاءة في الحديقة",
        },
      },
    ],
    videoReel: {
      duration: "01:40",
      title: {
        en: "Terrace of Light — Soirée Highlight (Demo)",
        ar: "شرفة النور — مقتطف الأمسية (تجريبي)",
      },
      chapters: [
        {
          timecode: "00:00",
          title: { en: "Sunset Terrace", ar: "شرفة الغروب" },
          image: "/images/engagement-ceremony.jpg",
        },
        {
          timecode: "00:50",
          title: { en: "Candlelit Dinner", ar: "عشاء على ضوء الشموع" },
          image: "/images/private-celebration.jpg",
        },
      ],
    },
  },
  {
    slug: "meridian-design-pavilion",
    category: "exhibitions",
    featured: false,
    title: {
      en: "Meridian International Design Pavilion",
      ar: "جناح ميريديان الدولي للتصميم والمعارض",
    },
    subtitle: {
      en: "A travertine and brushed-brass exhibition pavilion hosting global curators and executive panels.",
      ar: "جناح معرض معماري من الترافرتين والنحاس المصقول يستضيف نخبة المصممين والقيادات العالمية.",
    },
    location: { en: "Milan & Dubai (Demo)", ar: "ميلانو ودبي (تجريبي)" },
    guests: { en: "2,400 Visitors", ar: "2,400 زائر" },
    season: { en: "Autumn · Demo Edition", ar: "الخريف · نسخة تجريبية" },
    coverImage: "/images/exhibition-pavilion.jpg",
    concept: {
      en: "Rejecting temporary booth clichés, we engineered a serene museum-caliber pavilion with fluted ivory limestone walls, brushed champagne plinths, and an adjoining executive keynote theater.",
      ar: "بعيداً عن منصات المعارض التقليدية، هندسنا جناحاً بمستوى المتاحف العالمية بجدران حجرية محززة ومنصات عرض نحاسية ومسرح مؤتمرات ملحق.",
    },
    execution: {
      en: "Modular architectural fabrication, gallery-grade CRI-98 lighting, VIP collector lounge operations, and live multi-language summit broadcasting.",
      ar: "تصنيع معماري معياري، وإضاءة متاحف عالية الدقة، وإدارة صالة كبار الشخصيات مع بث مباشر للجلسات الحوارية.",
    },
    highlights: [
      {
        en: "Fluted ivory travertine walls & brushed brass vitrines",
        ar: "جدران ترافرتين محززة ومنصات عرض من النحاس المصقول",
      },
      {
        en: "Adjacent 600-seat executive keynote auditorium",
        ar: "مسرح مؤتمرات ملحق يتسع لـ 600 مشارك",
      },
      {
        en: "Seamless VIP registration & curated collector tours",
        ar: "تسجيل سلس لكبار الشخصيات وجولات إرشادية خاصة",
      },
    ],
    gallery: [
      {
        src: "/images/exhibition-pavilion.jpg",
        caption: {
          en: "Main travertine & brass exhibition gallery",
          ar: "القاعة الرئيسية لجناح المعرض",
        },
      },
      {
        src: "/images/corporate-summit.jpg",
        caption: {
          en: "Executive forum & keynote stage",
          ar: "منصة المنتدى التنفيذي والكلمات الرئيسية",
        },
      },
      {
        src: "/images/stage-production.jpg",
        caption: {
          en: "Closing awards & live performance stage",
          ar: "مسرح حفل الختام وتوزيع الجوائز",
        },
      },
    ],
    videoReel: {
      duration: "01:55",
      title: {
        en: "Meridian Pavilion — Exhibition Film (Demo)",
        ar: "جناح ميريديان — فيلم المعرض (تجريبي)",
      },
      chapters: [
        {
          timecode: "00:00",
          title: { en: "Pavilion Architecture", ar: "عمارة الجناح" },
          image: "/images/exhibition-pavilion.jpg",
        },
        {
          timecode: "00:45",
          title: { en: "Summit Keynotes", ar: "جلسات القمة" },
          image: "/images/corporate-summit.jpg",
        },
        {
          timecode: "01:20",
          title: { en: "Closing Gala Stage", ar: "مسرح الحفل الختامي" },
          image: "/images/stage-production.jpg",
        },
      ],
    },
  },
  {
    slug: "conservatory-milestone-dinner",
    category: "private",
    featured: false,
    title: {
      en: "The Glass Conservatory Milestone",
      ar: "أمسية الحديقة الزجاجية الخاصة",
    },
    subtitle: {
      en: "An intimate candlelit birthday dinner steeped in muted burgundy roses and brass glow.",
      ar: "عشاء احتفالي خاص على ضوء الشموع مزدان بالورود العنابية وتفاصيل الكريستال والنحاس.",
    },
    location: { en: "London, UK (Demo)", ar: "لندن، المملكة المتحدة (تجريبي)" },
    guests: { en: "95 Guests", ar: "95 ضيفاً" },
    season: { en: "Winter · Demo Edition", ar: "الشتاء · نسخة تجريبية" },
    coverImage: "/images/private-celebration.jpg",
    concept: {
      en: "Transforming a historic wrought-iron glasshouse into a nocturnal botanical jewel box with deep burgundy garden roses, hand-blown crystal, and hundreds of ivory tapers.",
      ar: "تحويل حديقة زجاجية تاريخية إلى لوحة مسائية ساحرة بالورود العنابية والكريستال المصنوع يدوياً ومئات الشموع العاجية.",
    },
    execution: {
      en: "A five-course bespoke tasting menu by a guest chef, intimate jazz quartet, custom calligraphic menus, and discreet private arrival management.",
      ar: "قائمة تذوق من خمسة أطباق بإشراف طاهٍ خاص، وفرقة جاز كلاسيكية، وقوائم طعام مخطوطة يدوياً مع تنظيم وصول خاص.",
    },
    highlights: [
      {
        en: "Historic glasshouse candlelit transformation",
        ar: "تحويل متكامل للحديقة الزجاجية التاريخية بالشموع",
      },
      {
        en: "Bespoke burgundy floral runners & brass candlesticks",
        ar: "تنسيقات ورود عنابية وشمعدانات نحاسية مصقولة",
      },
      {
        en: "Private jazz quartet & five-course fine dining",
        ar: "فرقة جاز خاصة وعشاء فاخر من خمسة أطباق",
      },
    ],
    gallery: [
      {
        src: "/images/private-celebration.jpg",
        caption: {
          en: "Candlelit conservatory dining table",
          ar: "مائدة العشاء المضاءة بالشموع في الحديقة الزجاجية",
        },
      },
      {
        src: "/images/hero-gala.jpg",
        caption: {
          en: "Chandelier ambiance & evening reception",
          ar: "أجواء الثريات والاستقبال المسائي",
        },
      },
      {
        src: "/images/about-atelier.jpg",
        caption: {
          en: "Custom linen, velvet & calligraphy details",
          ar: "تفاصيل الأقمشة والمخمل والخط اليدوي",
        },
      },
    ],
    videoReel: {
      duration: "01:25",
      title: {
        en: "The Glass Conservatory — Evening Film (Demo)",
        ar: "الحديقة الزجاجية — مقتطف الأمسية (تجريبي)",
      },
      chapters: [
        {
          timecode: "00:00",
          title: { en: "Atelier Details", ar: "تفاصيل التحضير" },
          image: "/images/about-atelier.jpg",
        },
        {
          timecode: "00:40",
          title: { en: "Candlelit Dinner", ar: "العشاء على ضوء الشموع" },
          image: "/images/private-celebration.jpg",
        },
      ],
    },
  },
];

export function getEventBySlug(slug: string): EventProject | undefined {
  return eventsData.find((e) => e.slug === slug);
}
