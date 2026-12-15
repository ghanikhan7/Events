"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";
import { EventGalleryImage } from "@/data/events";
import { t } from "@/i18n/translations";

interface LightboxGalleryProps {
  images: EventGalleryImage[];
}

export function LightboxGallery({ images }: LightboxGalleryProps) {
  const { locale, isRTL } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + images.length) % images.length
    );
  }, [images.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % images.length
    );
  }, [images.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowLeft") (isRTL ? showNext : showPrev)();
      if (e.key === "ArrowRight") (isRTL ? showPrev : showNext)();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, isRTL, showNext, showPrev]);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {images.map((item, idx) => (
          <button
            key={item.src + idx}
            type="button"
            onClick={() => setSelectedIndex(idx)}
            className="group relative aspect-[4/3] w-full overflow-hidden bg-charcoal text-start cursor-pointer focus:outline-none focus:ring-2 focus:ring-champagne"
          >
            <Image
              src={item.src}
              alt={t(item.caption, locale)}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
            <div className="absolute top-4 end-4 w-10 h-10 rounded-full bg-charcoal/60 backdrop-blur-xs border border-ivory/25 flex items-center justify-center text-ivory opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Maximize2 className="w-4 h-4" />
            </div>
            <div className="absolute bottom-4 inset-x-5">
              <p className="text-sm text-ivory/95 font-light">
                {t(item.caption, locale)}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Full-Screen Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && images[selectedIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-charcoal/96 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
            onClick={() => setSelectedIndex(null)}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-5 end-5 z-20 p-2.5 text-ivory/80 hover:text-champagne transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            <div
              className="relative w-full max-w-5xl aspect-[4/3] sm:aspect-[16/10]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={images[selectedIndex].src}
                alt={t(images[selectedIndex].caption, locale)}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous image"
                    className="absolute start-2 sm:start-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-charcoal/70 border border-ivory/25 text-ivory flex items-center justify-center hover:border-champagne hover:text-champagne transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next image"
                    className="absolute end-2 sm:end-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-charcoal/70 border border-ivory/25 text-ivory flex items-center justify-center hover:border-champagne hover:text-champagne transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5 rtl:rotate-180" />
                  </button>
                </>
              )}
            </div>

            <div
              className="mt-5 text-center max-w-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="text-sm sm:text-base text-ivory/90">
                {t(images[selectedIndex].caption, locale)}
              </p>
              <p className="text-xs text-champagne mt-1">
                {selectedIndex + 1} / {images.length}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
