"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { copy, t } from "@/i18n/translations";
import { servicesData } from "@/data/services";
import { ConsultationCta } from "@/components/ConsultationCta";
import { Reveal, ImageReveal } from "@/components/Reveal";

export default function ServicesPage() {
  const { locale } = useLanguage();

  return (
    <div className="pt-28 bg-ivory">
      {/* Header */}
      <section className="py-16 sm:py-24 bg-charcoal text-ivory border-b border-champagne/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <span className="text-xs uppercase tracking-[0.26em] text-champagne font-semibold">
              {t(copy.servicesPage.eyebrow, locale)}
            </span>
            <h1 className="mt-4 font-serif text-4xl sm:text-6xl font-light text-ivory leading-tight">
              {t(copy.servicesPage.title, locale)}
            </h1>
            <p className="mt-6 text-base sm:text-lg text-ivory/80 leading-relaxed font-light">
              {t(copy.servicesPage.subtitle, locale)}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Quick Anchor Bar */}
      <section className="bg-ivory-warm border-b border-ivory-border sticky top-[108px] z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 overflow-x-auto">
          <div className="flex items-center gap-3 min-w-max">
            {servicesData.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="px-3.5 py-1.5 text-xs text-charcoal-muted hover:text-burgundy border border-ivory-border bg-ivory hover:border-champagne transition-colors whitespace-nowrap"
              >
                <span className="text-champagne-dark me-1.5">{s.number}</span>
                {t(s.title, locale)}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* All 10 Services */}
      <section className="py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {servicesData.map((service, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <article
                key={service.id}
                id={service.id}
                className="scroll-mt-44 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-20 border-b border-ivory-border last:border-b-0 last:pb-0"
              >
                <ImageReveal
                  className={`lg:col-span-6 ${reversed ? "lg:order-2" : ""}`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden border border-ivory-border bg-charcoal shadow-md">
                    <Image
                      src={service.image}
                      alt={t(service.title, locale)}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <span className="absolute top-4 start-4 px-3 py-1 bg-charcoal/85 text-champagne-light font-serif text-lg border border-champagne/30">
                      {service.number}
                    </span>
                  </div>
                </ImageReveal>

                <Reveal
                  className={`lg:col-span-6 space-y-5 ${
                    reversed ? "lg:order-1" : ""
                  }`}
                >
                  <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-champagne-dark font-semibold">
                    <span>{t(copy.servicesPage.idealScaleLabel, locale)}:</span>
                    <span className="text-burgundy">
                      {t(service.idealScale, locale)}
                    </span>
                  </div>

                  <h2 className="font-serif text-3xl sm:text-4xl font-light text-charcoal">
                    {t(service.title, locale)}
                  </h2>

                  <p className="text-charcoal-muted leading-relaxed text-[15px]">
                    {t(service.fullDesc, locale)}
                  </p>

                  <div className="pt-2">
                    <p className="text-xs uppercase tracking-[0.2em] text-charcoal font-semibold mb-3">
                      {t(copy.servicesPage.deliverablesLabel, locale)}
                    </p>
                    <ul className="space-y-2.5">
                      {service.deliverables.map((del) => (
                        <li
                          key={del.en}
                          className="flex items-start gap-2.5 text-sm text-charcoal/85"
                        >
                          <Check className="w-4 h-4 text-champagne-dark shrink-0 mt-0.5" />
                          <span>{t(del, locale)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4">
                    <Link
                      href={`/contact?service=${service.id}`}
                      className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-burgundy text-ivory text-xs uppercase tracking-[0.18em] font-medium hover:bg-burgundy-deep transition-colors"
                    >
                      <span>{t(copy.servicesPage.inquireService, locale)}</span>
                      <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                    </Link>
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>

      <ConsultationCta />
    </div>
  );
}
