"use client";

import React from "react";
import { Check } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { copy, t } from "@/i18n/translations";
import { ConsultationCta } from "@/components/ConsultationCta";
import { Reveal } from "@/components/Reveal";

export default function HowWeWorkPage() {
  const { locale } = useLanguage();

  return (
    <div className="pt-28 bg-ivory">
      {/* Header */}
      <section className="py-16 sm:py-24 bg-charcoal text-ivory border-b border-champagne/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <span className="text-xs uppercase tracking-[0.26em] text-champagne font-semibold">
              {t(copy.howWeWork.eyebrow, locale)}
            </span>
            <h1 className="mt-4 font-serif text-4xl sm:text-6xl font-light text-ivory leading-tight">
              {t(copy.howWeWork.title, locale)}
            </h1>
            <p className="mt-6 text-base sm:text-lg text-ivory/80 leading-relaxed font-light">
              {t(copy.howWeWork.subtitle, locale)}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Five-Stage Architectural Timeline */}
      <section className="py-24 bg-ivory">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative space-y-10">
            {/* Vertical Champagne Line on Desktop */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-6 bottom-6 start-[39px] w-px bg-champagne/40"
            />

            {copy.howWeWork.stages.map((stage, idx) => (
              <Reveal key={stage.step} delay={idx * 0.08}>
                <div className="relative grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  {/* Step Marker */}
                  <div className="md:col-span-2 flex md:flex-col items-center md:items-start gap-4">
                    <div className="relative z-10 w-20 h-20 rounded-full bg-charcoal text-champagne-light border-2 border-champagne flex items-center justify-center font-serif text-2xl shadow-md">
                      {stage.step}
                    </div>
                    <span className="text-xs uppercase tracking-[0.16em] text-burgundy font-medium">
                      {t(stage.duration, locale)}
                    </span>
                  </div>

                  {/* Stage Card */}
                  <div className="md:col-span-10 p-8 sm:p-10 bg-white border border-ivory-border hover:border-champagne transition-colors shadow-[0_6px_24px_rgba(20,19,18,0.03)]">
                    <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
                      {t(stage.title, locale)}
                    </h2>
                    <p className="mt-4 text-charcoal-muted leading-relaxed text-[15px]">
                      {t(stage.summary, locale)}
                    </p>

                    <div className="mt-6 pt-6 border-t border-ivory-border">
                      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {stage.deliverables.map((del) => (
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
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ConsultationCta />
    </div>
  );
}
