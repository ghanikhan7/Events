"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Quote, Sparkles } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { copy, t } from "@/i18n/translations";
import { eventsData } from "@/data/events";
import { servicesData } from "@/data/services";
import { CinematicHero } from "@/components/CinematicHero";
import { AnimatedStats } from "@/components/AnimatedStats";
import { ConsultationCta } from "@/components/ConsultationCta";
import { Reveal, ImageReveal } from "@/components/Reveal";

export default function HomePage() {
  const { locale } = useLanguage();

  const featuredEvents = eventsData.filter((e) => e.featured);
  const recentProjects = eventsData.slice(0, 4);
  const previewServices = servicesData.slice(0, 6);

  return (
    <>
      {/* 1. Cinematic Hero */}
      <CinematicHero />

      {/* 2. Animated Demo Statistics */}
      <AnimatedStats />

      {/* 3. Featured Events */}
      <section className="py-24 sm:py-28 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <span className="text-xs uppercase tracking-[0.26em] text-champagne-dark font-semibold">
                {t(copy.home.featuredEyebrow, locale)}
              </span>
              <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-light text-charcoal">
                {t(copy.home.featuredTitle, locale)}
              </h2>
              <p className="mt-4 text-charcoal-muted leading-relaxed">
                {t(copy.home.featuredSubtitle, locale)}
              </p>
            </div>
            <Link
              href="/events"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-burgundy hover:text-champagne-dark transition-colors shrink-0"
            >
              <span>{t(copy.home.viewAllEvents, locale)}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredEvents.map((event, idx) => (
              <ImageReveal key={event.slug} delay={idx * 0.1}>
                <Link
                  href={`/events/${event.slug}`}
                  className="group block bg-white border border-ivory-border overflow-hidden hover:border-champagne transition-all duration-500 shadow-[0_8px_30px_rgba(20,19,18,0.04)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-charcoal">
                    <Image
                      src={event.coverImage}
                      alt={t(event.title, locale)}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
                    <span className="absolute top-4 start-4 px-3 py-1 bg-charcoal/80 backdrop-blur-xs text-[10px] uppercase tracking-[0.2em] text-champagne-light border border-champagne/30">
                      {t(copy.demoBadge, locale)}
                    </span>
                    <span className="absolute bottom-4 start-4 text-xs text-ivory/90 font-medium">
                      {t(event.location, locale)}
                    </span>
                  </div>
                  <div className="p-7">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-champagne-dark font-medium">
                      {t(copy.eventsPage.categories[event.category], locale)}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl text-charcoal group-hover:text-burgundy transition-colors">
                      {t(event.title, locale)}
                    </h3>
                    <p className="mt-3 text-sm text-charcoal-muted line-clamp-2 leading-relaxed">
                      {t(event.subtitle, locale)}
                    </p>
                    <div className="mt-6 pt-4 border-t border-ivory-border/70 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-burgundy font-medium">
                      <span>{t(copy.eventsPage.viewCaseStudy, locale)}</span>
                      <ArrowRight className="w-4 h-4 rtl:rotate-180 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </ImageReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services Overview */}
      <section className="py-24 sm:py-28 bg-ivory-warm border-y border-ivory-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.26em] text-champagne-dark font-semibold">
              {t(copy.home.servicesEyebrow, locale)}
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-light text-charcoal">
              {t(copy.home.servicesTitle, locale)}
            </h2>
            <p className="mt-4 text-charcoal-muted leading-relaxed">
              {t(copy.home.servicesSubtitle, locale)}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {previewServices.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 0.06}>
                <Link
                  href={`/services#${service.id}`}
                  className="group flex flex-col justify-between h-full p-8 bg-ivory border border-ivory-border hover:border-champagne hover:bg-white transition-all duration-400"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-2xl text-champagne-dark/80">
                        {service.number}
                      </span>
                      <span className="text-[11px] text-charcoal-muted">
                        {t(service.idealScale, locale)}
                      </span>
                    </div>
                    <h3 className="mt-5 font-serif text-2xl text-charcoal group-hover:text-burgundy transition-colors">
                      {t(service.title, locale)}
                    </h3>
                    <p className="mt-3 text-sm text-charcoal-muted leading-relaxed">
                      {t(service.shortDesc, locale)}
                    </p>
                  </div>
                  <div className="mt-7 pt-4 border-t border-ivory-border/70 flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-burgundy font-medium">
                    <span>{t(copy.servicesPage.inquireService, locale)}</span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-charcoal text-ivory text-xs uppercase tracking-[0.18em] font-medium hover:bg-burgundy transition-colors duration-300"
            >
              <span>{t(copy.home.exploreServices, locale)}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 5. Recent Projects (Editorial Asymmetric Grid) */}
      <section className="py-24 sm:py-28 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
            <div>
              <span className="text-xs uppercase tracking-[0.26em] text-champagne-dark font-semibold">
                {t(copy.home.recentEyebrow, locale)}
              </span>
              <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-light text-charcoal">
                {t(copy.home.recentTitle, locale)}
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs text-charcoal-muted border border-ivory-border px-3 py-1.5 bg-ivory-warm">
              <Sparkles className="w-3.5 h-3.5 text-champagne-dark" />
              <span>{t(copy.demoProjectBadge, locale)}</span>
            </span>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {recentProjects.map((project, idx) => {
              const wide = idx === 0 || idx === 3;
              return (
                <ImageReveal
                  key={project.slug}
                  delay={idx * 0.08}
                  className={wide ? "md:col-span-7" : "md:col-span-5"}
                >
                  <Link
                    href={`/events/${project.slug}`}
                    className="group relative block h-[340px] sm:h-[410px] overflow-hidden bg-charcoal"
                  >
                    <Image
                      src={project.coverImage}
                      alt={t(project.title, locale)}
                      fill
                      sizes="(max-width: 768px) 100vw, 60vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/25 to-transparent" />
                    <div className="absolute bottom-6 inset-x-6 text-ivory">
                      <span className="text-[11px] uppercase tracking-[0.2em] text-champagne-light">
                        {t(project.location, locale)} · {t(project.guests, locale)}
                      </span>
                      <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-light">
                        {t(project.title, locale)}
                      </h3>
                    </div>
                  </Link>
                </ImageReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Why Choose Us */}
      <section className="py-24 sm:py-28 bg-charcoal text-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-5 space-y-6">
              <span className="text-xs uppercase tracking-[0.26em] text-champagne font-semibold">
                {t(copy.home.whyEyebrow, locale)}
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-light text-ivory leading-tight">
                {t(copy.home.whyTitle, locale)}
              </h2>
              <div className="relative aspect-[4/3] overflow-hidden border border-champagne/25 mt-6">
                <Image
                  src="/images/about-atelier.jpg"
                  alt="VÉRA Design Atelier"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {copy.home.whyPillars.map((pillar, idx) => (
                <Reveal
                  key={pillar.number}
                  delay={idx * 0.08}
                  className="p-7 bg-charcoal-soft border border-ivory/10 hover:border-champagne/40 transition-colors"
                >
                  <span className="font-serif text-3xl text-champagne font-light">
                    {pillar.number}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl text-ivory">
                    {t(pillar.title, locale)}
                  </h3>
                  <p className="mt-3 text-sm text-ivory/70 leading-relaxed">
                    {t(pillar.description, locale)}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Client Testimonials (Clearly Marked Demo Content) */}
      <section className="py-24 sm:py-28 bg-ivory-warm border-t border-ivory-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-[0.26em] text-champagne-dark font-semibold">
              {t(copy.home.testimonialsEyebrow, locale)}
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-light text-charcoal">
              {t(copy.home.testimonialsTitle, locale)}
            </h2>
            <p className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 bg-ivory border border-champagne/40 text-xs text-burgundy font-medium">
              <Sparkles className="w-3.5 h-3.5 text-champagne-dark" />
              <span>{t(copy.home.testimonialsDisclaimer, locale)}</span>
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {copy.home.testimonials.map((item, idx) => (
              <Reveal
                key={item.author.en}
                delay={idx * 0.1}
                className="p-8 bg-ivory border border-ivory-border flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-7 h-7 text-champagne mb-5 opacity-80" />
                  <p className="text-charcoal/90 leading-relaxed font-light text-[15px]">
                    &ldquo;{t(item.quote, locale)}&rdquo;
                  </p>
                </div>
                <div className="mt-8 pt-5 border-t border-ivory-border">
                  <p className="font-serif text-lg text-charcoal font-medium">
                    {t(item.author, locale)}
                  </p>
                  <p className="text-xs text-champagne-dark mt-1">
                    {t(item.role, locale)}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Event Consultation CTA */}
      <ConsultationCta />
    </>
  );
}
