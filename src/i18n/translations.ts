import { Locale } from "./LanguageContext";

export interface BilingualText {
  en: string;
  ar: string;
}

export function t(text: BilingualText, locale: Locale): string {
  return text[locale];
}

export const copy = {
  demoBanner: {
    en: "Concept Showcase — VÉRA Events & Experiences is a fictional international agency; all projects, figures, and testimonials are illustrative demo content.",
    ar: "عرض تجريبي — فيرا للفعاليات والتجارب هي شركة دولية افتراضية؛ جميع المشاريع والأرقام والشهادات هي محتوى تجريبي توضيحي.",
  },
  demoBadge: {
    en: "Demo Content",
    ar: "محتوى تجريبي",
  },
  demoFigureBadge: {
    en: "Illustrative Demo Figures",
    ar: "أرقام توضيحية تجريبية",
  },
  demoProjectBadge: {
    en: "Fictional Demo Case Study",
    ar: "دراسة حالة تجريبية افتراضية",
  },
  nav: {
    home: { en: "Home", ar: "الرئيسية" },
    about: { en: "About Us", ar: "من نحن" },
    services: { en: "Services", ar: "خدماتنا" },
    events: { en: "Our Events", ar: "فعالياتنا" },
    howWeWork: { en: "How We Work", ar: "منهجيتنا" },
    contact: { en: "Contact", ar: "تواصل معنا" },
    planEvent: { en: "Plan Your Event", ar: "خطط لفعاليتك" },
    openMenu: { en: "Open navigation menu", ar: "فتح قائمة التنقل" },
    closeMenu: { en: "Close navigation menu", ar: "إغلاق قائمة التنقل" },
  },
  hero: {
    eyebrow: {
      en: "Paris · Dubai · Geneva — International Event Atelier",
      ar: "باريس · دبي · جنيف — دار دولية لتصميم وإنتاج الفعاليات",
    },
    headline: {
      en: "We Create Moments That Matter.",
      ar: "نصنع لحظات تبقى في الذاكرة.",
    },
    intro: {
      en: "VÉRA Events & Experiences orchestrates architectural weddings, private galas, and global corporate summits—crafted with sculptural florals, theatrical lighting, and effortless international precision.",
      ar: "تُبدع فيرا للفعاليات والتجارب في تنظيم حفلات الزفاف الملكية، وحفلات العشاء الفاخرة، والقمم المؤسسية العالمية—بدقة دولية متناهية وتصاميم معمارية وإضاءة سينمائية آسرة.",
    },
    ctaExplore: {
      en: "Explore Experiences",
      ar: "استكشف تجاربنا",
    },
    ctaPlan: {
      en: "Plan Your Event",
      ar: "خطط لفعاليتك",
    },
    watchReel: {
      en: "Watch Showreel",
      ar: "شاهد العرض السينمائي",
    },
    scrollLabel: {
      en: "Scroll to discover",
      ar: "مرّر للاكتشاف",
    },
  },
  stats: [
    {
      value: 240,
      suffix: "+",
      label: {
        en: "Bespoke Productions (Demo)",
        ar: "إنتاجاً فاخراً (تجريبي)",
      },
    },
    {
      value: 18,
      suffix: "",
      label: {
        en: "Destination Countries (Demo)",
        ar: "وجهة ودولة عالمية (تجريبي)",
      },
    },
    {
      value: 98,
      suffix: "%",
      label: {
        en: "Client Return Index (Demo)",
        ar: "مؤشر رضا العملاء (تجريبي)",
      },
    },
    {
      value: 14,
      suffix: "+",
      label: {
        en: "Years of Craft (Demo)",
        ar: "عاماً من الإبداع (تجريبي)",
      },
    },
  ],
  home: {
    featuredEyebrow: {
      en: "Signature Portfolio",
      ar: "أعمالنا المختارة",
    },
    featuredTitle: {
      en: "Featured Experiences",
      ar: "فعاليات استثنائية",
    },
    featuredSubtitle: {
      en: "Each celebration is conceived as a living piece of architecture—tailored to its venue, light, and guests.",
      ar: "نُصمّم كل احتفال كتحفة معمارية حيّة—تتناغم مع روح المكان، والإضاءة، وضيوفكم الكرام.",
    },
    viewAllEvents: {
      en: "View All Events",
      ar: "عرض جميع الفعاليات",
    },
    servicesEyebrow: {
      en: "Curated Disciplines",
      ar: "تخصصاتنا المتكاملة",
    },
    servicesTitle: {
      en: "Comprehensive Event Architecture",
      ar: "حلول متكاملة لصناعة الفعاليات",
    },
    servicesSubtitle: {
      en: "From intimate destination weddings to monumental global conferences, every discipline is directed under one roof.",
      ar: "من حفلات الزفاف الخاصة في أرقى الوجهات إلى المؤتمرات والمعارض الدولية الكبرى، نُدير كل تفصيل تحت سقف واحد.",
    },
    exploreServices: {
      en: "Explore All 10 Services",
      ar: "استكشف جميع الخدمات العشر",
    },
    recentEyebrow: {
      en: "Recent Commissions",
      ar: "أحدث المشاريع",
    },
    recentTitle: {
      en: "Recent Projects",
      ar: "أحدث الإبداعات",
    },
    whyEyebrow: {
      en: "The VÉRA Standard",
      ar: "معيار فيرا للتميز",
    },
    whyTitle: {
      en: "Why Discerning Hosts Choose VÉRA",
      ar: "لماذا يختارنا أصحاب الذوق الرفيع",
    },
    whyPillars: [
      {
        number: "01",
        title: {
          en: "Architectural Scenography",
          ar: "تصميم مكاني معماري",
        },
        description: {
          en: "We approach every ballroom, villa, and pavilion as a bespoke spatial composition—uniting custom structures, acoustics, and floral sculpture.",
          ar: "نتعامل مع كل قاعة وقصر وجناح كلوحة معمارية متكاملة تجمع بين الهياكل المصممة خصيصاً، والصوتيات، وتنسيقات الزهور النحتية.",
        },
      },
      {
        number: "02",
        title: {
          en: "Cross-Border Production",
          ar: "إنتاج دولي عابر للحدود",
        },
        description: {
          en: "Our multilingual producers coordinate seamlessly across Europe, the Middle East, and Asia with vetted master artisans and technical houses.",
          ar: "يُنسّق منتجونا متعددو اللغات بسلاسة بين أوروبا والشرق الأوسط وآسيا مع نخبة الحرفيين ودور الإنتاج التقني.",
        },
      },
      {
        number: "03",
        title: {
          en: "Unwavering Discretion",
          ar: "خصوصية وسرية تامة",
        },
        description: {
          en: "Protocol-grade privacy, guest concierge services, and quiet operational mastery for royal families, private hosts, and global executives.",
          ar: "أعلى معايير الخصوصية والبروتوكول وخدمات ضيافة الشخصيات المهمة، بإدارة هادئة ومحكمة تليق بكبار الضيوف.",
        },
      },
      {
        number: "04",
        title: {
          en: "End-to-End Stewardship",
          ar: "إشراف شامل من الفكرة للتنفيذ",
        },
        description: {
          en: "One dedicated creative director and senior producer guide your journey from the first sketch to the final candle extinguished.",
          ar: "يقود مدير إبداعي مخصص ومنتج أول رحلتكم منذ الرسم الأولي وحتى اللحظة الأخيرة من الأمسية.",
        },
      },
    ],
    testimonialsEyebrow: {
      en: "Client Reflections",
      ar: "انطباعات العملاء",
    },
    testimonialsTitle: {
      en: "Words From Our Hosts",
      ar: "شهادات ضيوفنا وعملائنا",
    },
    testimonialsDisclaimer: {
      en: "All client testimonials below are fictional demo content created to illustrate presentation quality.",
      ar: "جميع الشهادات أدناه هي محتوى تجريبي افتراضي صُمّم لتوضيح أسلوب العرض.",
    },
    testimonials: [
      {
        quote: {
          en: "VÉRA transformed a historic Lake Como estate into a luminous sanctuary for our three-day wedding. Every floral arch, acoustic cue, and guest transfer felt effortlessly choreographed.",
          ar: "حوّلت فيرا قصراً تاريخياً في بحيرة كومو إلى عالم ساحر طوال أيام زفافنا الثلاثة. كل قوس زهور، وكل تفصيل صوتي، وكل لحظة ضيافة كانت متناغمة بأعلى درجات الرقي.",
        },
        author: {
          en: "Camille & Tariq Al-Mansoor (Demo Client)",
          ar: "كاميل وطارق المنصور (عميل تجريبي)",
        },
        role: {
          en: "Destination Wedding · Lake Como",
          ar: "حفل زفاف دولي · بحيرة كومو",
        },
      },
      {
        quote: {
          en: "For our annual European leadership summit and black-tie gala, VÉRA delivered architectural stage design and broadcast precision that elevated our entire brand narrative.",
          ar: "في قمتنا السنوية للقيادات وحفل العشاء الرسمي، قدّمت فيرا تصميماً مسرحياً معمارياً ودقة تنفيذية ارتقت بهوية علامتنا التجارية إلى مستوى غير مسبوق.",
        },
        author: {
          en: "Henrik Lindqvist (Demo Client)",
          ar: "هنريك ليندكفيست (عميل تجريبي)",
        },
        role: {
          en: "Chief Brand Officer, Aurelia Maison (Fictional)",
          ar: "مدير العلامة التجارية، دار أوريليا (افتراضي)",
        },
      },
      {
        quote: {
          en: "Their ability to blend modern Middle Eastern hospitality with Parisian aesthetic restraint made our engagement evening unforgettable for 350 international guests.",
          ar: "قدرتهم الاستثنائية على المزج بين الضيافة العربية الراقية والجماليات الباريسية جعلت أمسية خطوبتنا لا تُنسى لـ 350 ضيفاً من مختلف أنحاء العالم.",
        },
        author: {
          en: "Nadia Al-Harbi (Demo Client)",
          ar: "نادية الحربي (عميلة تجريبية)",
        },
        role: {
          en: "Private Engagement Celebration · Dubai",
          ar: "حفل خطوبة خاص · دبي",
        },
      },
    ],
  },
  cta: {
    eyebrow: {
      en: "Private Consultation",
      ar: "استشارة خاصة",
    },
    title: {
      en: "Begin Your Next Extraordinary Gathering",
      ar: "ابدأ رحلة التخطيط لمناسبتك الاستثنائية",
    },
    description: {
      en: "Share your vision, destination, and calendar with our creative directors. We accept a curated number of commissions each season to guarantee undivided devotion.",
      ar: "شارك رؤيتك ووجهتك وتاريخ مناسبتك مع مديرينا الإبداعيين. نقبل عدداً محدوداً من المشاريع كل موسم لضمان أعلى مستويات العناية والتفرد.",
    },
    primaryBtn: {
      en: "Schedule a Consultation",
      ar: "احجز استشارة خاصة",
    },
    whatsappBtn: {
      en: "WhatsApp Concierge",
      ar: "تواصل عبر واتساب",
    },
  },
  about: {
    eyebrow: {
      en: "The House of VÉRA",
      ar: "دار فيرا للفعاليات",
    },
    title: {
      en: "Where Architectural Vision Meets Timeless Celebration",
      ar: "حيث تلتقي الرؤية المعمارية بفن الاحتفال الخالد",
    },
    intro: {
      en: "Conceived as a fictional international event architecture studio with ateliers in Paris, Dubai, and Geneva, VÉRA Events & Experiences represents the pinnacle of bespoke celebration design and live production.",
      ar: "صُمّمت فيرا للفعاليات والتجارب كنموذج افتراضي لدار دولية رائدة في هندسة الفعاليات بمكاتب في باريس ودبي وجنيف، تجسّد أرقى معايير التصميم الفاخر والإنتاج الحي.",
    },
    storyEyebrow: {
      en: "Our Story (Fictional Demo Profile)",
      ar: "قصتنا (ملف تعريفي تجريبي)",
    },
    storyTitle: {
      en: "Born Between European Couture and Gulf Hospitality",
      ar: "تلاقٍ بين الأناقة الأوروبية والضيافة العربية الأصيلة",
    },
    storyParagraphs: [
      {
        en: "Founded on the belief that an extraordinary event is felt long before it is photographed, VÉRA brings together interior architects, lighting scenographers, floral sculptors, and technical show directors into a single cohesive atelier.",
        ar: "تأسست فيرا على قناعة راسخة بأن الفعالية الاستثنائية تُشعَر بعمق قبل أن تُوثّق بالصور؛ لذا نجمع تحت سقف واحد مهندسي الديكور الداخلي، ومصممي الإضاءة المسرحية، ونحاتي الزهور، ومخرجي العروض التقنية.",
      },
      {
        en: "Whether staging a candlelit royal wedding in an Italian villa, unveiling a haute horlogerie timepiece in Paris, or orchestrating a 1,200-delegate international summit in Dubai, we treat every detail—sound, scent, texture, and timing—as part of one uninterrupted story.",
        ar: "سواء كنا نُنظّم زفافاً فاخراً على ضوء الشموع في قصر إيطالي، أو نكشف عن إطلاق عالمي في باريس، أو نُدير قمة دولية لـ 1,200 ضيف في دبي، فإننا ننسج الصوت والضوء والعطر والتوقيت في حكاية واحدة متكاملة.",
      },
    ],
    philosophyEyebrow: {
      en: "Event Planning Philosophy",
      ar: "فلسفتنا في تصميم الفعاليات",
    },
    philosophyTitle: {
      en: "Four Principles Behind Every Moment",
      ar: "أربعة مبادئ تصنع كل لحظة",
    },
    philosophyItems: [
      {
        title: { en: "Emotion Before Ornament", ar: "الإحساس قبل الزخرفة" },
        text: {
          en: "Every spatial gesture exists to evoke awe, intimacy, or connection—never excess for its own sake.",
          ar: "كل عنصر تصميمي يهدف لإثارة الدهشة أو الدفء أو التواصل الإنساني—بعيداً عن التكلّف.",
        },
      },
      {
        title: { en: "Choreographed Pacing", ar: "إيقاع متناغم للأمسية" },
        text: {
          en: "We design the invisible rhythm of an event: arrival acoustics, twilight transitions, culinary reveals, and musical crescendos.",
          ar: "نصمم الإيقاع الخفي للمناسبة: من لحظة الاستقبال وانتقالات الإضاءة، إلى تقديم الضيافة والذروة الموسيقية.",
        },
      },
      {
        title: { en: "Material Honesty", ar: "أصالة الخامات والحرفية" },
        text: {
          en: "Travertine, hand-dyed silk, brushed brass, and seasonal botanicals—curated for tactile beauty up close.",
          ar: "الرخام الطبيعي، والحرير المصبوغ يدوياً، والنحاس المصقول، والزهور الموسمية المختارة بعناية فائقة.",
        },
      },
      {
        title: { en: "Invisible Precision", ar: "دقة تنفيذية غير مرئية" },
        text: {
          en: "Behind every effortless moment sits military-grade logistics, redundant technical systems, and calm leadership.",
          ar: "خلف كل لحظة تبدو عفوية وسلسة تقف خطط لوجستية محكمة وأنظمة تقنية احتياطية وقيادة ميدانية هادئة.",
        },
      },
    ],
    teamEyebrow: {
      en: "Leadership (Fictional Demo Team)",
      ar: "القيادة الإبداعية (فريق تجريبي افتراضي)",
    },
    teamTitle: {
      en: "The Minds Behind the Atelier",
      ar: "العقول المبدعة خلف الدار",
    },
    teamMembers: [
      {
        name: { en: "Éléonore Vance", ar: "إليونور فانس" },
        role: {
          en: "Founder & Creative Director (Demo)",
          ar: "المؤسسة والمديرة الإبداعية (تجريبي)",
        },
        bio: {
          en: "Trained in architectural scenography in Paris, Éléonore leads VÉRA's aesthetic direction across private galas and luxury brand worlds.",
          ar: "تخصصت في التصميم المعماري المكاني في باريس، وتقود التوجه الإبداعي لفيرا في الحفلات الخاصة وعوالم العلامات الفاخرة.",
        },
        image: "/images/team-founder.jpg",
      },
      {
        name: { en: "Julian Mercer", ar: "جوليان ميرسر" },
        role: {
          en: "Executive Production Director (Demo)",
          ar: "المدير التنفيذي للإنتاج (تجريبي)",
        },
        bio: {
          en: "Oversees international stage engineering, live broadcast acoustics, and multi-day destination logistics across Europe and the Gulf.",
          ar: "يشرف على هندسة المسارح الدولية، والصوتيات الحية، والعمليات اللوجستية للمناسبات متعددة الأيام في أوروبا والخليج.",
        },
        image: "/images/team-production.jpg",
      },
      {
        name: { en: "Layla Al-Sayegh", ar: "ليلى الصايغ" },
        role: {
          en: "Head of Scenography & Florals (Demo)",
          ar: "رئيسة التصميم المكاني وتنسيق الزهور (تجريبي)",
        },
        bio: {
          en: "Merges sculptural botanical artistry with contemporary Middle Eastern hospitality for bespoke weddings and cultural exhibitions.",
          ar: "تمزج بين فنون تنسيق الزهور النحتية والضيافة العربية المعاصرة في حفلات الزفاف والمعارض الثقافية الفاخرة.",
        },
        image: "/images/team-floral.jpg",
      },
    ],
    processPreviewTitle: {
      en: "Our Five-Stage Execution Methodology",
      ar: "منهجيتنا ذات المراحل الخمس للتنفيذ",
    },
    processPreviewCta: {
      en: "Explore How We Work",
      ar: "تعرّف على منهجية عملنا",
    },
  },
  servicesPage: {
    eyebrow: {
      en: "Bespoke Capabilities",
      ar: "خدماتنا المتخصصة",
    },
    title: {
      en: "Ten Disciplines of Extraordinary Event Craft",
      ar: "عشرة تخصصات في صناعة الفعاليات الاستثنائية",
    },
    subtitle: {
      en: "Whether an intimate milestone celebration or a flagship international conference, every engagement receives dedicated creative direction and full-spectrum production.",
      ar: "سواء كانت مناسبة عائلية خاصة أو مؤتمراً دولياً كبيراً، يحظى كل مشروع بإشراف إبداعي مخصص وإنتاج متكامل.",
    },
    inquireService: {
      en: "Inquire About This Service",
      ar: "استفسر عن هذه الخدمة",
    },
    deliverablesLabel: {
      en: "Key Deliverables",
      ar: "أبرز المخرجات",
    },
    idealScaleLabel: {
      en: "Typical Scale",
      ar: "النطاق المعتاد",
    },
  },
  eventsPage: {
    eyebrow: {
      en: "Portfolio & Galleries",
      ar: "معرض الفعاليات والأعمال",
    },
    title: {
      en: "Our Events",
      ar: "فعالياتنا المختارة",
    },
    subtitle: {
      en: "A curated archive of fictional demo commissions spanning royal weddings, corporate summits, intimate celebrations, and architectural exhibitions.",
      ar: "أرشيف مختار من المشاريع التجريبية الافتراضية التي تشمل حفلات الزفاف، والقمم المؤسسية، والاحتفالات الخاصة، والمعارض الدولية.",
    },
    categories: {
      all: { en: "All Experiences", ar: "جميع الفعاليات" },
      weddings: { en: "Weddings", ar: "حفلات الزفاف" },
      corporate: { en: "Corporate Events", ar: "فعاليات الشركات" },
      private: { en: "Private Celebrations", ar: "الاحتفالات الخاصة" },
      exhibitions: {
        en: "Exhibitions & Conferences",
        ar: "المعارض والمؤتمرات",
      },
    },
    viewCaseStudy: {
      en: "View Event Details",
      ar: "عرض تفاصيل الفعالية",
    },
    videoHighlightsEyebrow: {
      en: "Cinematic Motion Archive (Demo)",
      ar: "أرشيف العروض السينمائية (تجريبي)",
    },
    videoHighlightsTitle: {
      en: "Video Highlights & Atmosphere Reels",
      ar: "مقتطفات سينمائية وأجواء الفعاليات",
    },
    playHighlight: {
      en: "Play Highlight Reel",
      ar: "تشغيل العرض السينمائي",
    },
    backToEvents: {
      en: "Back to All Events",
      ar: "العودة إلى جميع الفعاليات",
    },
    galleryTitle: {
      en: "Full-Screen Event Gallery",
      ar: "معرض الصور بملء الشاشة",
    },
    galleryHint: {
      en: "Click any photograph to inspect in full-screen lightbox",
      ar: "انقر على أي صورة لعرضها بملء الشاشة",
    },
    locationLabel: { en: "Location", ar: "الموقع" },
    guestsLabel: { en: "Guest Count", ar: "عدد الضيوف" },
    seasonLabel: { en: "Season", ar: "الموسم" },
    categoryLabel: { en: "Category", ar: "التصنيف" },
    conceptTitle: { en: "The Creative Concept", ar: "الفكرة الإبداعية" },
    executionTitle: { en: "Production & Execution", ar: "الإنتاج والتنفيذ" },
    highlightsTitle: { en: "Signature Elements", ar: "العناصر المميزة" },
    relatedTitle: { en: "More Curated Experiences", ar: "فعاليات أخرى مختارة" },
  },
  howWeWork: {
    eyebrow: {
      en: "Our Methodology",
      ar: "منهجية العمل",
    },
    title: {
      en: "How We Work",
      ar: "كيف نحول الرؤية إلى واقع",
    },
    subtitle: {
      en: "A calm, transparent, five-stage architecture that protects your time while elevating every creative and technical decision.",
      ar: "منهجية واضحة من خمس مراحل تحفظ وقتكم وترتقي بكل قرار إبداعي وتقني حتى لحظة التنفيذ.",
    },
    stages: [
      {
        step: "01",
        duration: { en: "Weeks 1 – 2", ar: "الأسبوع 1 – 2" },
        title: {
          en: "Initial Consultation",
          ar: "الاستشارة الأولية واكتشاف الرؤية",
        },
        summary: {
          en: "An unhurried private dialogue to understand your vision, cultural nuances, guest profile, preferred destinations, and overarching objectives.",
          ar: "حوار خاص ومتأنٍ لفهم رؤيتكم، والتفاصيل الثقافية، وطبيعة الضيوف، والوجهات المفضلة، والأهداف الجوهرية للمناسبة.",
        },
        deliverables: [
          {
            en: "Private discovery briefing with a Senior Creative Director",
            ar: "جلسة اكتشاف خاصة مع المدير الإبداعي الأول",
          },
          {
            en: "Preliminary feasibility, calendar & venue shortlisting",
            ar: "تقييم الجدوى الأولي واقتراح قائمة الوجهات والقاعات",
          },
          {
            en: "Tailored scope proposal and master timeline outline",
            ar: "مقترح نطاق العمل والجدول الزمني المبدئي",
          },
        ],
      },
      {
        step: "02",
        duration: { en: "Weeks 3 – 6", ar: "الأسبوع 3 – 6" },
        title: {
          en: "Concept and Theme Planning",
          ar: "تطوير المفهوم والهوية البصرية",
        },
        summary: {
          en: "We translate emotion into spatial language—developing bespoke moodboards, architectural sketches, color palettes, floral narratives, and guest journey maps.",
          ar: "نُترجم الإحساس إلى لغة مكانية عبر لوحات الإلهام، والرسومات المعمارية، ولوحة الألوان، وسردية الزهور، وخريطة تجربة الضيف.",
        },
        deliverables: [
          {
            en: "Comprehensive creative dossier & visual identity system",
            ar: "ملف إبداعي شامل وهوية بصرية مخصصة للفعالية",
          },
          {
            en: "3D spatial visualizations and lighting atmosphere renders",
            ar: "تصورات ثلاثية الأبعاد للمكان ومحاكاة الإضاءة والأجواء",
          },
          {
            en: "Culinary, musical, and entertainment curation concept",
            ar: "تصور متكامل للضيافة الفاخرة والموسيقى والترفيه",
          },
        ],
      },
      {
        step: "03",
        duration: { en: "Weeks 7 – 12", ar: "الأسبوع 7 – 12" },
        title: {
          en: "Budget and Vendor Coordination",
          ar: "إدارة الميزانية وتنسيق الموردين",
        },
        summary: {
          en: "Transparent financial stewardship combined with our global roster of vetted florists, Michelin-caliber caterers, scenic builders, and acoustic engineers.",
          ar: "إدارة مالية شفافة بالتكامل مع شبكتنا العالمية من نخبة مصممي الزهور، وشركات الضيافة الراقية، ومهندسي الديكور والصوتيات.",
        },
        deliverables: [
          {
            en: "Itemized master budget with live allocation tracking",
            ar: "ميزانية تفصيلية شاملة مع متابعة دقيقة للتكاليف",
          },
          {
            en: "Contracting and technical vetting of all global partners",
            ar: "التعاقد والتدقيق الفني مع جميع الشركاء والموردين الدوليين",
          },
          {
            en: "Venue permits, insurance, and international logistics",
            ar: "التصاريح الرسمية والتأمين واللوجستيات الدولية",
          },
        ],
      },
      {
        step: "04",
        duration: { en: "Final 4 – 8 Weeks", ar: "آخر 4 – 8 أسابيع" },
        title: {
          en: "Event Design and Preparation",
          ar: "التصميم التفصيلي والتحضير الميداني",
        },
        summary: {
          en: "Every custom structure is fabricated, table mockups are reviewed in person, technical plots are locked, and minute-by-minute run sheets are rehearsed.",
          ar: "تصنيع الهياكل والديكورات الخاصة، واعتماد نماذج الطاولات والزهور، وتثبيت المخططات التقنية، وإعداد الجدول التنفيذي الدقيق.",
        },
        deliverables: [
          {
            en: "Physical linen, floral, lighting & gastronomy mockups",
            ar: "تجارب عملية للأقمشة والزهور والإضاءة وقوائم الطعام",
          },
          {
            en: "CAD technical blueprints, rigging & sound engineering plans",
            ar: "مخططات هندسية وتقنية دقيقة للإضاءة والصوتيات",
          },
          {
            en: "VIP concierge, seating choreography & guest protocol dossier",
            ar: "تنظيم ضيافة كبار الشخصيات ومخطط الجلوس والبروتوكول",
          },
        ],
      },
      {
        step: "05",
        duration: { en: "Event Days", ar: "أيام الفعالية" },
        title: {
          en: "Event-Day Execution",
          ar: "التنفيذ الميداني وإدارة الأمسية",
        },
        summary: {
          en: "Our on-site production directors orchestrate load-in, rehearsals, artist cues, hospitality pacing, and seamless strike—leaving you completely present to savor the occasion.",
          ar: "يدير فريق الإنتاج الميداني التركيب والبروفات وتوقيت العروض وإيقاع الضيافة بسلاسة تامة، لتستمتعوا بكل لحظة مع ضيوفكم دون أي عناء.",
        },
        deliverables: [
          {
            en: "Dedicated show caller, stage managers & hospitality leads",
            ar: "مخرج عرض مخصص ومديرو مسرح وفريق ضيافة محترف",
          },
          {
            en: "Real-time cue synchronization for lighting, music & dining",
            ar: "تناغم لحظي بين الإضاءة والموسيقى وتقديم العشاء",
          },
          {
            en: "White-glove breakdown and post-event media curation",
            ar: "إنهاء وتفكيك منظم مع تسليم التوثيق المرئي للفعالية",
          },
        ],
      },
    ],
  },
  contact: {
    eyebrow: {
      en: "Private Concierge",
      ar: "مكتب الاستشارات الخاصة",
    },
    title: {
      en: "Plan Your Event With VÉRA",
      ar: "خطّط لفعاليتك مع فيرا",
    },
    subtitle: {
      en: "Tell us about your upcoming celebration, corporate gathering, or exhibition. Our producers will prepare an initial tailored response.",
      ar: "أخبرنا عن مناسبتك القادمة أو مؤتمرك أو معرضك، وسيتواصل معك فريق الإنتاج لدينا بتصور أولي مخصص.",
    },
    formTitle: {
      en: "Event Enquiry Form",
      ar: "نموذج الاستفسار عن فعالية",
    },
    formNote: {
      en: "Demo form — submissions are simulated locally and not transmitted to an external server.",
      ar: "نموذج تجريبي — تتم معالجة الإرسال محلياً لأغراض العرض ولا تُرسل البيانات إلى خادم خارجي.",
    },
    fields: {
      name: { en: "Full Name", ar: "الاسم الكامل" },
      namePlaceholder: { en: "e.g. Sophia Laurent", ar: "مثال: سارة المنصور" },
      phone: { en: "Phone Number", ar: "رقم الهاتف" },
      phonePlaceholder: { en: "+971 50 000 0000", ar: "+971 50 000 0000" },
      email: { en: "Email Address", ar: "البريد الإلكتروني" },
      emailPlaceholder: { en: "name@company.com", ar: "name@company.com" },
      eventType: { en: "Event Type", ar: "نوع الفعالية" },
      eventTypePlaceholder: {
        en: "Select an event category",
        ar: "اختر نوع الفعالية",
      },
      eventDate: { en: "Preferred Event Date", ar: "التاريخ المقترح للفعالية" },
      location: { en: "City / Destination", ar: "المدينة / الوجهة" },
      locationPlaceholder: {
        en: "e.g. Dubai, Paris, Lake Como",
        ar: "مثال: دبي، باريس، الرياض، بحيرة كومو",
      },
      guestCount: { en: "Estimated Guest Count", ar: "العدد التقديري للضيوف" },
      guestCountPlaceholder: { en: "e.g. 250", ar: "مثال: 250" },
      message: { en: "Tell Us About Your Vision", ar: "شاركنا تفاصيل رؤيتك" },
      messagePlaceholder: {
        en: "Share your inspiration, venue preferences, aesthetic direction, or any special requirements...",
        ar: "شاركنا أفكارك، وتفضيلات المكان، والطابع الجمالي، أو أي متطلبات خاصة...",
      },
    },
    validation: {
      nameRequired: {
        en: "Please enter your full name.",
        ar: "يرجى إدخال الاسم الكامل.",
      },
      phoneRequired: {
        en: "Please enter a valid phone number.",
        ar: "يرجى إدخال رقم هاتف صحيح.",
      },
      emailInvalid: {
        en: "Please enter a valid email address.",
        ar: "يرجى إدخال بريد إلكتروني صحيح.",
      },
      eventTypeRequired: {
        en: "Please select an event type.",
        ar: "يرجى اختيار نوع الفعالية.",
      },
      dateRequired: {
        en: "Please choose a preferred event date.",
        ar: "يرجى تحديد التاريخ المقترح للفعالية.",
      },
      locationRequired: {
        en: "Please specify a city or destination.",
        ar: "يرجى تحديد المدينة أو الوجهة.",
      },
      guestCountInvalid: {
        en: "Please enter an estimated guest count (at least 10).",
        ar: "يرجى إدخال عدد تقديري للضيوف (10 على الأقل).",
      },
      messageRequired: {
        en: "Please share a brief overview of your event (at least 15 characters).",
        ar: "يرجى كتابة نبذة مختصرة عن فعاليتك (15 حرفاً على الأقل).",
      },
    },
    submitBtn: {
      en: "Submit Event Enquiry",
      ar: "إرسال طلب الاستشارة",
    },
    whatsappSubmitBtn: {
      en: "Send via WhatsApp",
      ar: "إرسال الطلب عبر واتساب",
    },
    successTitle: {
      en: "Demo Enquiry Received",
      ar: "تم استلام طلبك التجريبي بنجاح",
    },
    successBody: {
      en: "Thank you. This is a simulated demo confirmation—no real booking or data transmission occurred. You may also open a pre-filled WhatsApp message directly below.",
      ar: "شكراً لتواصلك. هذا تأكيد تجريبي محاكى للعرض فقط ولم يتم إرسال أي بيانات فعلية. يمكنك أيضاً فتح رسالة واتساب جاهزة أدناه.",
    },
    sendAnother: {
      en: "Submit Another Enquiry",
      ar: "إرسال استفسار جديد",
    },
    studiosTitle: {
      en: "Global Demo Ateliers",
      ar: "مكاتبنا الدولية (تجريبي)",
    },
    directConciergeTitle: {
      en: "Direct WhatsApp Concierge",
      ar: "التواصل المباشر عبر واتساب",
    },
    directConciergeDesc: {
      en: "Prefer an immediate conversation? Connect directly with our fictional concierge desk on WhatsApp.",
      ar: "تفضل التواصل الفوري؟ تحدث مباشرة مع مكتب الاستشارات عبر واتساب.",
    },
  },
  footer: {
    description: {
      en: "An international luxury event architecture and production house crafting timeless weddings, private galas, and global corporate experiences.",
      ar: "دار دولية لهندسة وإنتاج الفعاليات الفاخرة، نصنع حفلات الزفاف الخالدة، وحفلات العشاء الراقية، والتجارب المؤسسية العالمية.",
    },
    navigationTitle: { en: "Navigation", ar: "التنقل" },
    servicesTitle: { en: "Signature Services", ar: "أبرز الخدمات" },
    contactTitle: { en: "Global Ateliers", ar: "المكاتب الدولية" },
    demoDisclaimer: {
      en: "Fictional Demo Website — VÉRA Events & Experiences, its ateliers, case studies, statistics, and testimonials are created strictly for showcase purposes.",
      ar: "موقع تجريبي افتراضي — شركة فيرا للفعاليات والتجارب وجميع مكاتبها ومشاريعها وأرقامها وشهاداتها هي محتوى افتراضي لأغراض العرض فقط.",
    },
    rights: {
      en: "VÉRA Events & Experiences (Demo Showcase). All rights reserved.",
      ar: "فيرا للفعاليات والتجارب (عرض تجريبي). جميع الحقوق محفوظة.",
    },
  },
};
