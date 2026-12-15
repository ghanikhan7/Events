"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { copy, t } from "@/i18n/translations";
import { ConsultationCta } from "@/components/ConsultationCta";
import { Reveal, ImageReveal } from "@/components/Reveal";

export default function AboutPage() {
  const { locale } = useLanguage();

  return (
    <div className="pt-28 bg-ivory">
      {/* Editorial Header */}
      <section className="py-16 sm:py-24 bg-charcoal text-ivory border-b border-champagne/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <span className="text-xs uppercase tracking-[0.26em] text-champagne font-semibold">
              {t(copy.about.eyebrow, locale)}
            </span>
            <h1 className="mt-4 font-serif text-4xl sm:text-6xl font-light text-ivory leading-tight">
              {t(copy.about.title, locale)}
            </h1>
            <p className="mt-6 text-base sm:text-lg text-ivory/80 leading-relaxed font-light">
              {t(copy.about.intro, locale)}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <ImageReveal className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden border border-ivory-border shadow-lg">
                <Image
                  src="/images/about-atelier.jpg"
                  alt="VÉRA Design Atelier"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </ImageReveal>

            <Reveal className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-champagne-dark font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t(copy.about.storyEyebrow, locale)}</span>
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-light text-charcoal leading-tight">
                {t(copy.about.storyTitle, locale)}
              </h2>
              {copy.about.storyParagraphs.map((p) => (
                <p
                  key={p.en}
                  className="text-charcoal-muted leading-relaxed text-[15px]"
                >
                  {t(p, locale)}
                </p>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Event Planning Philosophy */}
      <section className="py-24 bg-ivory-warm border-y border-ivory-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.26em] text-champagne-dark font-semibold">
              {t(copy.about.philosophyEyebrow, locale)}
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-light text-charcoal">
              {t(copy.about.philosophyTitle, locale)}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {copy.about.philosophyItems.map((item, idx) => (
              <Reveal
                key={item.title.en}
                delay={idx * 0.08}
                className="p-7 bg-ivory border border-ivory-border"
              >
                <span className="font-serif text-2xl text-champagne-dark">
                  0{idx + 1}
                </span>
                <h3 className="mt-4 font-serif text-2xl text-charcoal">
                  {t(item.title, locale)}
                </h3>
                <p className="mt-3 text-sm text-charcoal-muted leading-relaxed">
                  {t(item.text, locale)}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team (Clearly Marked Fictional Demo Team) */}
      <section className="py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.26em] text-champagne-dark font-semibold">
              {t(copy.about.teamEyebrow, locale)}
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-light text-charcoal">
              {t(copy.about.teamTitle, locale)}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {copy.about.teamMembers.map((member, idx) => (
              <ImageReveal key={member.name.en} delay={idx * 0.1}>
                <div className="bg-white border border-ivory-border overflow-hidden">
                  <div className="relative aspect-[3/4] overflow-hidden bg-charcoal">
                    <Image
                      src={member.image}
                      alt={t(member.name, locale)}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-7">
                    <h3 className="font-serif text-2xl text-charcoal">
                      {t(member.name, locale)}
                    </h3>
                    <p className="mt-1 text-xs uppercase tracking-[0.16em] text-burgundy font-medium">
                      {t(member.role, locale)}
                    </p>
                    <p className="mt-4 text-sm text-charcoal-muted leading-relaxed">
                      {t(member.bio, locale)}
                    </p>
                  </div>
                </div>
              </ImageReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Planning & Execution Process Summary */}
      <section className="py-20 bg-ivory-warm border-t border-ivory-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs uppercase tracking-[0.26em] text-champagne-dark font-semibold">
                {t(copy.howWeWork.eyebrow, locale)}
              </span>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-light text-charcoal">
                {t(copy.about.processPreviewTitle, locale)}
              </h2>
            </div>
            <Link
              href="/how-we-work"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-burgundy hover:text-champagne-dark transition-colors"
            >
              <span>{t(copy.about.processPreviewCta, locale)}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {copy.howWeWork.stages.map((stage) => (
              <div
                key={stage.step}
                className="p-6 bg-ivory border border-ivory-border"
              >
                <span className="font-serif text-2xl text-champagne-dark">
                  {stage.step}
                </span>
                <h3 className="mt-3 font-serif text-xl text-charcoal">
                  {t(stage.title, locale)}
                </h3>
                <p className="mt-2 text-xs text-charcoal-muted leading-relaxed">
                  {t(stage.summary, locale)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ConsultationCta />
    </div>
  );
}
