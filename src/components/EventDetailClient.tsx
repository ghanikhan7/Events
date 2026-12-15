"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Users,
  Calendar,
  Tag,
  Play,
  Check,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { copy, t } from "@/i18n/translations";
import { EventProject, eventsData } from "@/data/events";
import { LightboxGallery } from "./LightboxGallery";
import { ShowreelModal } from "./ShowreelModal";
import { ConsultationCta } from "./ConsultationCta";
import { Reveal } from "./Reveal";

interface EventDetailClientProps {
  event: EventProject;
}

export function EventDetailClient({ event }: EventDetailClientProps) {
  const { locale } = useLanguage();
  const [reelOpen, setReelOpen] = useState(false);

  const relatedEvents = eventsData
    .filter((e) => e.slug !== event.slug)
    .slice(0, 3);

  return (
    <div className="pt-28 bg-ivory">
      {/* Full-Bleed Hero Banner */}
      <section className="relative min-h-[68vh] flex items-end bg-charcoal text-ivory overflow-hidden">
        <Image
          src={event.coverImage}
          alt={t(event.title, locale)}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-charcoal/30" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-champagne-light hover:text-ivory transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
            <span>{t(copy.eventsPage.backToEvents, locale)}</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-charcoal/80 border border-champagne/40 text-[11px] uppercase tracking-[0.18em] text-champagne-light">
              <Sparkles className="w-3 h-3" />
              <span>{t(copy.demoProjectBadge, locale)}</span>
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl font-light text-ivory max-w-4xl leading-tight">
            {t(event.title, locale)}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-ivory/85 max-w-2xl font-light">
            {t(event.subtitle, locale)}
          </p>

          <div className="mt-8">
            <button
              type="button"
              onClick={() => setReelOpen(true)}
              className="inline-flex items-center gap-3 px-6 py-3.5 bg-champagne text-charcoal text-xs uppercase tracking-[0.18em] font-semibold hover:bg-champagne-light transition-colors cursor-pointer"
            >
              <Play className="w-4 h-4 fill-charcoal" />
              <span>
                {t(copy.eventsPage.playHighlight, locale)} (
                {event.videoReel.duration})
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Metadata Strip */}
      <section className="bg-charcoal-soft text-ivory border-y border-champagne/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-champagne mt-1 shrink-0" />
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-ivory/60">
                {t(copy.eventsPage.locationLabel, locale)}
              </p>
              <p className="text-sm text-ivory mt-1">
                {t(event.location, locale)}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Users className="w-4 h-4 text-champagne mt-1 shrink-0" />
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-ivory/60">
                {t(copy.eventsPage.guestsLabel, locale)}
              </p>
              <p className="text-sm text-ivory mt-1">
                {t(event.guests, locale)}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Calendar className="w-4 h-4 text-champagne mt-1 shrink-0" />
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-ivory/60">
                {t(copy.eventsPage.seasonLabel, locale)}
              </p>
              <p className="text-sm text-ivory mt-1">
                {t(event.season, locale)}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Tag className="w-4 h-4 text-champagne mt-1 shrink-0" />
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-ivory/60">
                {t(copy.eventsPage.categoryLabel, locale)}
              </p>
              <p className="text-sm text-ivory mt-1">
                {t(copy.eventsPage.categories[event.category], locale)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Concept & Execution Story */}
      <section className="py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-7 space-y-10">
            <div>
              <h2 className="font-serif text-3xl text-charcoal">
                {t(copy.eventsPage.conceptTitle, locale)}
              </h2>
              <p className="mt-4 text-charcoal-muted leading-relaxed text-[15px]">
                {t(event.concept, locale)}
              </p>
            </div>

            <div className="luxury-divider" />

            <div>
              <h2 className="font-serif text-3xl text-charcoal">
                {t(copy.eventsPage.executionTitle, locale)}
              </h2>
              <p className="mt-4 text-charcoal-muted leading-relaxed text-[15px]">
                {t(event.execution, locale)}
              </p>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5">
            <div className="p-8 bg-ivory-warm border border-ivory-border">
              <h3 className="font-serif text-2xl text-charcoal mb-5">
                {t(copy.eventsPage.highlightsTitle, locale)}
              </h3>
              <ul className="space-y-4">
                {event.highlights.map((hl) => (
                  <li
                    key={hl.en}
                    className="flex items-start gap-3 text-sm text-charcoal/90"
                  >
                    <Check className="w-4 h-4 text-burgundy shrink-0 mt-0.5" />
                    <span>{t(hl, locale)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Full-Screen Lightbox Image Gallery */}
      <section className="py-20 bg-ivory-warm border-t border-ivory-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10">
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-charcoal">
              {t(copy.eventsPage.galleryTitle, locale)}
            </h2>
            <p className="mt-2 text-sm text-charcoal-muted">
              {t(copy.eventsPage.galleryHint, locale)}
            </p>
          </Reveal>

          <LightboxGallery images={event.gallery} />
        </div>
      </section>

      {/* Related Events */}
      <section className="py-20 bg-ivory border-t border-ivory-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-light text-charcoal mb-10">
            {t(copy.eventsPage.relatedTitle, locale)}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {relatedEvents.map((rel) => (
              <Link
                key={rel.slug}
                href={`/events/${rel.slug}`}
                className="group block bg-white border border-ivory-border hover:border-champagne transition-colors overflow-hidden"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={rel.coverImage}
                    alt={t(rel.title, locale)}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-champagne-dark">
                    {t(rel.location, locale)}
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl text-charcoal group-hover:text-burgundy transition-colors">
                    {t(rel.title, locale)}
                  </h3>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-burgundy">
                    <span>{t(copy.eventsPage.viewCaseStudy, locale)}</span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ConsultationCta />

      <ShowreelModal
        open={reelOpen}
        onClose={() => setReelOpen(false)}
        title={event.videoReel.title}
        duration={event.videoReel.duration}
        chapters={event.videoReel.chapters}
      />
    </div>
  );
}
