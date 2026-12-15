"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Play, ArrowRight, ChevronDown } from "lucide-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";
import { copy, t } from "@/i18n/translations";
import { ShowreelModal, ShowreelChapter } from "./ShowreelModal";

const heroScenes: ShowreelChapter[] = [
  {
    timecode: "00:00",
    title: {
      en: "Palais Lumière — Candlelit Black-Tie Gala",
      ar: "قصر لوميير — حفل عشاء رسمي على ضوء الشموع",
    },
    image: "/images/hero-gala.jpg",
  },
  {
    timecode: "00:30",
    title: {
      en: "Villa Serena — Twilight Destination Wedding",
      ar: "فيلا سيرينا — حفل زفاف دولي عند الغروب",
    },
    image: "/images/wedding-palace.jpg",
  },
  {
    timecode: "01:00",
    title: {
      en: "Grand Symphony — Architectural Stage Production",
      ar: "المسرح الأوركسترالي — إنتاج فني معماري",
    },
    image: "/images/stage-production.jpg",
  },
];

export function CinematicHero() {
  const { locale } = useLanguage();
  const [sceneIdx, setSceneIdx] = useState(0);
  const [reelOpen, setReelOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  useEffect(() => {
    const timer = setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % heroScenes.length);
    }, 8500);
    return () => clearInterval(timer);
  }, []);

  const currentScene = heroScenes[sceneIdx];

  return (
    <>
      <section
        ref={sectionRef}
        className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-charcoal text-ivory pt-28 pb-20"
      >
        {/* Parallax Cinematic Multi-Scene Background */}
        <motion.div style={{ y: bgY }} className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentScene.image}
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1.01 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 1.4, ease: "easeInOut" },
                scale: { duration: 9, ease: "easeOut" },
              }}
              className="absolute inset-0"
            >
              <Image
                src={currentScene.image}
                alt={t(currentScene.title, locale)}
                fill
                priority
                quality={90}
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>

          {/* Luxury Charcoal & Burgundy Atmospheric Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/75 via-charcoal/50 to-charcoal/85" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/65 via-transparent to-burgundy-deep/35" />
        </motion.div>

        {/* Main Editorial Content */}
        <motion.div
          style={{ opacity: contentOpacity }}
          className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="inline-flex items-center gap-3 mb-7"
          >
            <span className="h-px w-8 sm:w-12 bg-champagne/70" />
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.26em] text-champagne-light font-medium">
              {t(copy.hero.eyebrow, locale)}
            </span>
            <span className="h-px w-8 sm:w-12 bg-champagne/70" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-4xl sm:text-6xl lg:text-[76px] font-light leading-[1.08] text-ivory max-w-4xl mx-auto"
          >
            {t(copy.hero.headline, locale)}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="mt-7 text-base sm:text-lg text-ivory/85 max-w-2xl mx-auto leading-relaxed font-light"
          >
            {t(copy.hero.intro, locale)}
          </motion.p>

          {/* Hero Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/events"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-champagne text-charcoal text-xs uppercase tracking-[0.18em] font-semibold hover:bg-champagne-light transition-all duration-300 shadow-lg"
            >
              <span>{t(copy.hero.ctaExplore, locale)}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>

            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 border border-ivory/45 bg-charcoal/35 backdrop-blur-xs text-ivory text-xs uppercase tracking-[0.18em] font-medium hover:border-champagne hover:text-champagne-light transition-all duration-300"
            >
              <span>{t(copy.hero.ctaPlan, locale)}</span>
            </Link>

            <button
              type="button"
              onClick={() => setReelOpen(true)}
              className="inline-flex items-center gap-2.5 px-5 py-3.5 text-ivory/90 hover:text-champagne-light text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer"
            >
              <span className="w-9 h-9 rounded-full border border-champagne/60 flex items-center justify-center bg-charcoal/40">
                <Play className="w-3.5 h-3.5 text-champagne fill-champagne ms-0.5" />
              </span>
              <span>{t(copy.hero.watchReel, locale)}</span>
            </button>
          </motion.div>

          {/* Scene Progress Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85 }}
            className="mt-14 flex items-center justify-center gap-3"
          >
            {heroScenes.map((scene, idx) => (
              <button
                key={scene.image}
                type="button"
                onClick={() => setSceneIdx(idx)}
                aria-label={t(scene.title, locale)}
                className={`h-1 transition-all duration-500 cursor-pointer ${
                  idx === sceneIdx
                    ? "w-12 bg-champagne"
                    : "w-5 bg-ivory/30 hover:bg-ivory/60"
                }`}
              />
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.a
          href="#demo-stats"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="absolute bottom-7 inset-x-0 mx-auto w-fit z-10 flex flex-col items-center gap-1.5 text-ivory/70 hover:text-champagne-light transition-colors"
        >
          <span className="text-[10px] uppercase tracking-[0.24em]">
            {t(copy.hero.scrollLabel, locale)}
          </span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <ChevronDown className="w-4 h-4 text-champagne" />
          </motion.span>
        </motion.a>
      </section>

      <ShowreelModal
        open={reelOpen}
        onClose={() => setReelOpen(false)}
        title={{
          en: "VÉRA Events & Experiences — Cinematic Showreel",
          ar: "فيرا للفعاليات والتجارب — العرض السينمائي",
        }}
        duration="01:30"
        chapters={heroScenes}
      />
    </>
  );
}
