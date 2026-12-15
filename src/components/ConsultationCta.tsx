"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { copy, t } from "@/i18n/translations";
import { buildWhatsAppUrl } from "@/config/site";
import { Reveal } from "./Reveal";

export function ConsultationCta() {
  const { locale } = useLanguage();

  const whatsappText =
    locale === "en"
      ? "Hello VÉRA Events & Experiences, I would like to schedule a private event consultation."
      : "مرحباً فيرا للفعاليات والتجارب، أرغب في حجز استشارة خاصة لتخطيط فعاليتي.";

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-charcoal via-burgundy-deep to-charcoal text-ivory py-24 sm:py-28">
      {/* Subtle architectural gold accent rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -end-24 w-96 h-96 rounded-full border border-champagne/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -start-20 w-[420px] h-[420px] rounded-full border border-champagne/10"
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Reveal>
          <span className="text-xs uppercase tracking-[0.26em] text-champagne-light font-medium">
            {t(copy.cta.eyebrow, locale)}
          </span>
          <h2 className="mt-4 font-serif text-3xl sm:text-5xl font-light text-ivory leading-tight">
            {t(copy.cta.title, locale)}
          </h2>
          <p className="mt-6 text-base sm:text-lg text-ivory/80 max-w-2xl mx-auto leading-relaxed font-light">
            {t(copy.cta.description, locale)}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-champagne text-charcoal text-xs uppercase tracking-[0.18em] font-semibold hover:bg-champagne-light transition-all duration-300"
            >
              <span>{t(copy.cta.primaryBtn, locale)}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>

            <a
              href={buildWhatsAppUrl(whatsappText)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 border border-champagne/50 text-ivory text-xs uppercase tracking-[0.18em] font-medium hover:bg-champagne/15 transition-all duration-300"
            >
              <MessageCircle className="w-4 h-4 text-champagne" />
              <span>{t(copy.cta.whatsappBtn, locale)}</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
