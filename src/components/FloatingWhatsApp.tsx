"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { buildWhatsAppUrl } from "@/config/site";

export function FloatingWhatsApp() {
  const { locale } = useLanguage();

  const message =
    locale === "en"
      ? "Hello VÉRA Events & Experiences, I would like to enquire about an upcoming event."
      : "مرحباً فيرا للفعاليات والتجارب، أرغب في الاستفسار عن فعالية قادمة.";

  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        locale === "en" ? "WhatsApp Concierge" : "تواصل عبر واتساب"
      }
      className="fixed bottom-6 end-6 z-40 group inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-charcoal text-ivory border border-champagne/50 shadow-xl hover:bg-burgundy hover:border-champagne transition-all duration-300"
    >
      <MessageCircle className="w-5 h-5 text-champagne group-hover:scale-110 transition-transform" />
      <span className="hidden sm:inline text-xs font-medium tracking-[0.08em]">
        {locale === "en" ? "Concierge" : "واتساب"}
      </span>
    </a>
  );
}
