"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";
import { copy, t } from "@/i18n/translations";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1400;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextVal = Math.round(eased * value);
      if (nextVal !== start) {
        start = nextVal;
        setDisplay(nextVal);
      }
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    const raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} dir="ltr" className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export function AnimatedStats() {
  const { locale } = useLanguage();

  return (
    <section
      id="demo-stats"
      className="bg-charcoal text-ivory py-14 border-y border-champagne/25"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center mb-8">
          <span className="inline-flex items-center px-3.5 py-1 border border-champagne/35 text-[11px] uppercase tracking-[0.2em] text-champagne-light bg-charcoal-soft">
            {t(copy.demoFigureBadge, locale)}
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {copy.stats.map((stat, idx) => (
            <div
              key={stat.label.en}
              className={`text-center ${
                idx !== 0 ? "lg:border-s lg:border-ivory/10" : ""
              }`}
            >
              <div className="font-serif text-4xl sm:text-5xl text-champagne-light font-light">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-2.5 text-xs sm:text-sm text-ivory/75">
                {t(stat.label, locale)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
