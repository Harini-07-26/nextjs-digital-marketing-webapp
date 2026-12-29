'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { SmmIndustry } from '@/src/data/social-media-marketing';

interface IndustrySpotlightTabsProps {
  industries: SmmIndustry[];
}

export default function IndustrySpotlightTabs({ industries }: IndustrySpotlightTabsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = industries[activeIndex];
  const ActiveIcon = active.icon;

  return (
    <div className="mx-auto max-w-6xl">
      {/* Mobile / Tablet horizontal scroll pills */}
      <div className="flex lg:hidden gap-2 overflow-x-auto pb-4 mb-6 border-b border-border/60">
        {industries.map((industry, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={industry.title}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground border border-border/70 hover:text-foreground'
              }`}
            >
              {industry.title}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Desktop ruled index list (no cards/boxes) */}
        <div className="hidden lg:block lg:col-span-6 border-t border-border/60">
          {industries.map((industry, idx) => {
            const Icon = industry.icon;
            const isActive = idx === activeIndex;
            const num = String(idx + 1).padStart(2, '0');

            return (
              <button
                key={industry.title}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group relative flex w-full items-center justify-between gap-4 border-b border-border/60 py-3.5 px-3 text-left transition-colors cursor-pointer ${
                  isActive ? 'text-primary' : 'text-foreground/80 hover:text-foreground'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeIndustryLine"
                    className="absolute left-0 top-0 bottom-0 w-[3px] bg-primary"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <div className="flex items-center gap-4 min-w-0">
                  <span
                    className={`font-display text-xs font-bold tracking-wider shrink-0 ${
                      isActive ? 'text-primary' : 'text-muted-foreground'
                    }`}
                  >
                    {num}
                  </span>
                  <Icon
                    className={`h-4 w-4 shrink-0 transition-colors ${
                      isActive ? 'text-primary' : 'text-muted-foreground group-hover:text-primary'
                    }`}
                  />
                  <span className="truncate text-sm sm:text-base font-semibold">
                    {industry.title}
                  </span>
                </div>
                <ArrowRight
                  className={`h-4 w-4 shrink-0 transition-all ${
                    isActive
                      ? 'text-primary translate-x-0 opacity-100'
                      : 'text-muted-foreground -translate-x-1 opacity-0 group-hover:opacity-70 group-hover:translate-x-0'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Sticky open editorial detail column (no enclosing box) */}
        <div className="lg:col-span-6 lg:sticky lg:top-28 py-2 lg:py-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="border-l-2 border-primary pl-6 sm:pl-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <ActiveIcon className="h-7 w-7 text-primary shrink-0" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                  Industry {String(activeIndex + 1).padStart(2, '0')} of {industries.length}
                </span>
              </div>

              <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-foreground leading-snug">
                {active.title}
              </h3>

              <p className="mt-4 text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
                {active.description}
              </p>

              <Link
                href="#contact"
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline group"
              >
                <span>Plan a strategy for {active.title.split('&')[0].trim()}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
