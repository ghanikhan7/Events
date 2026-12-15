export const siteConfig = {
  brandName: {
    en: "VÉRA Events & Experiences",
    ar: "فيرا للفعاليات والتجارب",
  },
  brandShort: {
    en: "VÉRA",
    ar: "فيرا",
  },
  tagline: {
    en: "International Event Architecture & Luxury Production",
    ar: "هندسة الفعاليات الدولية والإنتاج الفاخر",
  },
  // Configurable WhatsApp number via NEXT_PUBLIC_WHATSAPP_NUMBER (international digits only, no '+' or spaces)
  whatsappNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/[^\d]/g, "") ||
    "971500000000",
  demoEmail: "concierge@vera-events-demo.example",
  demoPhone: "+971 4 000 0000 (Demo)",
  studios: [
    {
      city: { en: "Paris", ar: "باريس" },
      address: {
        en: "14 Place Vendôme (Fictional Demo Atelier)",
        ar: "14 بلاس فاندوم (مقر تجريبي افتراضي)",
      },
      timezone: "CET",
    },
    {
      city: { en: "Dubai", ar: "دبي" },
      address: {
        en: "DIFC Gate Village, Building 8 (Fictional Demo Atelier)",
        ar: "مركز دبي المالي العالمي، بوابة القرية 8 (مقر تجريبي افتراضي)",
      },
      timezone: "GST",
    },
    {
      city: { en: "Geneva", ar: "جنيف" },
      address: {
        en: "Rue du Rhône 42 (Fictional Demo Atelier)",
        ar: "شارع الرون 42 (مقر تجريبي افتراضي)",
      },
      timezone: "CET",
    },
  ],
} as const;

export function buildWhatsAppUrl(message: string): string {
  const number = siteConfig.whatsappNumber;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
