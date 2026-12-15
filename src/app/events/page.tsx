"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Play, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";
import { copy, t } from "@/i18n/translations";
import { eventsData, EventCategory, EventProject } from "@/data/events";
import { ShowreelModal } from "@/components/ShowreelModal";
import { ConsultationCta } from "@/components/ConsultationCta";
import { Reveal } from "@/components/Reveal";

type FilterValue = "all" | EventCategory;

const filterKeys: FilterValue[] = [
  "all",
  "weddings",
  "corporate",
  "private",
  "exhibitions",
];

export default function EventsPage() {
  const { locale } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const [activeReelEvent, setActiveReelEvent] = useState<EventProject | null>(
    null
  );

  const filtered =
    activeFilter === "all"
      ? eventsData
      : eventsData.filter((e) => e.category === activeFilter);

  return (
    <div className="pt-28 bg-ivory">
      {/* Header */}
      <section className="py-16 sm:py-24 bg-charcoal text-ivory border-b border-champagne/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <span className="text-xs uppercase tracking-[0.26em] text-champagne font-semibold">
              {t(copy.eventsPage.eyebrow, locale)}
            </span>
            <h1 className="mt-4 font-serif text-4xl sm:text-6xl font-light text-ivory leading-tight">
              {t(copy.eventsPage.title, locale)}
            </h1>
            <p className="mt-6 text-base sm:text-lg text-ivory/80 leading-relaxed font-light">
              {t(copy.eventsPage.subtitle, locale)}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Interactive Category Filter + Portfolio Grid */}
      <section className="py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-14">
            {filterKeys.map((key) => {
              const active = activeFilter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveFilter(key)}
                  className={`px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-medium border transition-all duration-300 cursor-pointer ${
                    active
                      ? "bg-burgundy text-ivory border-burgundy"
                      : "bg-ivory-warm/70 text-charcoal border-ivory-border hover:border-champagne"
                  }`}
                >
                  {t(copy.eventsPage.categories[key], locale)}
                </button>
              );
            })}
          </div>

          {/* Events Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((event) => (
                <motion.div
                  key={event.slug}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4 }}
                >
                  <Link
                    href={`/events/${event.slug}`}
                    className="group flex flex-col h-full bg-white border border-ivory-border overflow-hidden hover:border-champagne transition-all duration-500 shadow-[0_8px_28px_rgba(20,19,18,0.04)]"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-charcoal">
                      <Image
                        src={event.coverImage}
                        alt={t(event.title, locale)}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
                      <span className="absolute top-4 start-4 px-2.5 py-1 bg-charcoal/80 text-[10px] uppercase tracking-[0.18em] text-champagne-light border border-champagne/30">
                        {t(copy.demoBadge, locale)}
                      </span>
                      <span className="absolute bottom-3.5 start-4 text-xs text-ivory/90">
                        {t(event.location, locale)}
                      </span>
                    </div>

                    <div className="p-7 flex flex-col flex-1 justify-between">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.2em] text-champagne-dark font-medium">
                          {t(copy.eventsPage.categories[event.category], locale)}{" "}
                          · {t(event.guests, locale)}
                        </p>
                        <h2 className="mt-2 font-serif text-2xl text-charcoal group-hover:text-burgundy transition-colors">
                          {t(event.title, locale)}
                        </h2>
                        <p className="mt-3 text-sm text-charcoal-muted leading-relaxed">
                          {t(event.subtitle, locale)}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-ivory-border/70 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-burgundy font-medium">
                        <span>{t(copy.eventsPage.viewCaseStudy, locale)}</span>
                        <ArrowRight className="w-4 h-4 rtl:rotate-180 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Video Highlights Section */}
      <section className="py-24 bg-charcoal text-ivory border-t border-champagne/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-champagne font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t(copy.eventsPage.videoHighlightsEyebrow, locale)}</span>
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-light text-ivory">
              {t(copy.eventsPage.videoHighlightsTitle, locale)}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {eventsData.slice(0, 3).map((event) => (
              <button
                key={event.slug}
                type="button"
                onClick={() => setActiveReelEvent(event)}
                className="group relative aspect-video overflow-hidden border border-ivory/15 hover:border-champagne transition-all text-start cursor-pointer"
              >
                <Image
                  src={event.coverImage}
                  alt={t(event.videoReel.title, locale)}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-charcoal/55 group-hover:bg-charcoal/40 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-14 h-14 rounded-full bg-champagne/90 text-charcoal flex items-center justify-center group-hover:scale-110 transition-transform shadow-xl">
                    <Play className="w-5 h-5 fill-charcoal ms-0.5" />
                  </span>
                </div>
                <div className="absolute bottom-4 inset-x-5">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-champagne-light">
                    {event.videoReel.duration} ·{" "}
                    {t(copy.eventsPage.playHighlight, locale)}
                  </span>
                  <h3 className="mt-1 font-serif text-xl text-ivory">
                    {t(event.title, locale)}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <ConsultationCta />

      {activeReelEvent && (
        <ShowreelModal
          open={Boolean(activeReelEvent)}
          onClose={() => setActiveReelEvent(null)}
          title={activeReelEvent.videoReel.title}
          duration={activeReelEvent.videoReel.duration}
          chapters={activeReelEvent.videoReel.chapters}
        />
      )}
    </div>
  );
}
