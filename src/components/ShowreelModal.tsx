"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { X, Play, Pause, Film, SkipForward } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";
import { BilingualText, copy, t } from "@/i18n/translations";

export interface ShowreelChapter {
  timecode: string;
  title: BilingualText;
  image: string;
}

interface ShowreelModalProps {
  open: boolean;
  onClose: () => void;
  title: BilingualText;
  duration: string;
  chapters: ShowreelChapter[];
}

export function ShowreelModal({
  open,
  onClose,
  title,
  duration,
  chapters,
}: ShowreelModalProps) {
  const { locale } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  const nextChapter = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % chapters.length);
    setProgress(0);
  }, [chapters.length]);

  useEffect(() => {
    if (!open) {
      setActiveIndex(0);
      setProgress(0);
      setPlaying(true);
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === " ") {
        e.preventDefault();
        setPlaying((p) => !p);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !playing) return;
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          nextChapter();
          return 0;
        }
        return prev + 2;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [open, playing, nextChapter]);

  const current = chapters[activeIndex] ?? chapters[0];

  return (
    <AnimatePresence>
      {open && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-charcoal/95 backdrop-blur-lg flex items-center justify-center p-4 sm:p-8"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-5xl bg-charcoal border border-champagne/30 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-ivory/10 bg-charcoal-soft">
              <div className="flex items-center gap-3">
                <Film className="w-4 h-4 text-champagne" />
                <div>
                  <p className="text-sm font-medium text-ivory">
                    {t(title, locale)}
                  </p>
                  <p className="text-[11px] text-champagne-light/80">
                    {t(copy.demoBadge, locale)} · {duration}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close showreel"
                className="p-2 text-ivory/75 hover:text-champagne transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cinematic Viewport */}
            <div className="relative aspect-video w-full overflow-hidden bg-black">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.image + activeIndex}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{
                    opacity: 1,
                    scale: playing ? 1.13 : 1.06,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{
                    opacity: { duration: 0.7 },
                    scale: { duration: 5.5, ease: "linear" },
                  }}
                  className="absolute inset-0"
                >
                  <Image
                    src={current.image}
                    alt={t(current.title, locale)}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1280px) 100vw, 1024px"
                    priority
                  />
                </motion.div>
              </AnimatePresence>

              {/* Cinema Letterbox Gradient & Chapter Caption */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-transparent to-charcoal/25" />
              <div className="absolute bottom-6 inset-x-6 flex items-end justify-between gap-4">
                <div>
                  <span className="inline-block text-[11px] uppercase tracking-[0.22em] text-champagne-light mb-1">
                    {current.timecode} ·{" "}
                    {locale === "en"
                      ? `Chapter ${activeIndex + 1} of ${chapters.length}`
                      : `المشهد ${activeIndex + 1} من ${chapters.length}`}
                  </span>
                  <h4 className="font-serif text-2xl sm:text-3xl text-ivory">
                    {t(current.title, locale)}
                  </h4>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPlaying((p) => !p)}
                    className="w-11 h-11 rounded-full bg-champagne text-charcoal flex items-center justify-center hover:bg-champagne-light transition-colors cursor-pointer"
                    aria-label={playing ? "Pause" : "Play"}
                  >
                    {playing ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4 ms-0.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={nextChapter}
                    className="w-10 h-10 rounded-full border border-ivory/30 text-ivory flex items-center justify-center hover:border-champagne hover:text-champagne transition-colors cursor-pointer"
                    aria-label="Next chapter"
                  >
                    <SkipForward className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Chapter Progress Scrubber */}
            <div className="px-5 py-4 bg-charcoal-soft border-t border-ivory/10">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {chapters.map((chapter, idx) => {
                  const isCurrent = idx === activeIndex;
                  const isPast = idx < activeIndex;
                  return (
                    <button
                      key={chapter.timecode + idx}
                      type="button"
                      onClick={() => {
                        setActiveIndex(idx);
                        setProgress(0);
                      }}
                      className={`text-start p-2.5 border transition-all cursor-pointer ${
                        isCurrent
                          ? "border-champagne/60 bg-charcoal"
                          : "border-ivory/10 hover:border-ivory/30 bg-transparent"
                      }`}
                    >
                      <div className="h-0.5 w-full bg-ivory/15 mb-2 overflow-hidden">
                        <div
                          className="h-full bg-champagne transition-all duration-100"
                          style={{
                            width: isCurrent
                              ? `${progress}%`
                              : isPast
                                ? "100%"
                                : "0%",
                          }}
                        />
                      </div>
                      <p className="text-[11px] text-champagne-light">
                        {chapter.timecode}
                      </p>
                      <p className="text-xs text-ivory/90 truncate mt-0.5">
                        {t(chapter.title, locale)}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
