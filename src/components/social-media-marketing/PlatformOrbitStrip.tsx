'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { SmmPlatform } from '@/src/data/social-media-marketing';

interface PlatformOrbitStripProps {
  platforms: SmmPlatform[];
}

export default function PlatformOrbitStrip({ platforms }: PlatformOrbitStripProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = platforms[activeIndex];
  const ActiveIcon = active.icon;

  return (
    <div className="mx-auto max-w-5xl">
      {/* Horizontal pill dock selector (no grid tiles) */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 pb-6 border-b border-border/60">
        {platforms.map((platform, idx) => {
          const Icon = platform.icon;
          const isActive = idx === activeIndex;
          const shortLabel = platform.name.replace(' Marketing', '');
          return (
            <button
              key={platform.name}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-primary text-primary-foreground shadow-[0_0_22px_hsl(var(--primary)/0.35)]'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary/60'
              }`}
            >
              <Icon
                className="h-4 w-4 shrink-0"
                style={{ color: isActive ? '#ffffff' : platform.accentColor }}
              />
              <span>{shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Open editorial spotlight band (no enclosing box) */}
      <div className="relative overflow-hidden py-10 sm:py-14 border-b border-border/60">
        {/* Decorative oversized icon watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 opacity-[0.06]"
        >
          <ActiveIcon className="h-52 w-52 lg:h-64 lg:w-64" style={{ color: active.accentColor }} />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.name}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10 max-w-3xl"
          >
            <div className="flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center rounded-full bg-secondary/70 border border-border/80">
              <ActiveIcon className="h-8 w-8 sm:h-10 sm:w-10" style={{ color: active.accentColor }} />
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-2">
                Platform {String(activeIndex + 1).padStart(2, '0')} / {String(platforms.length).padStart(2, '0')}
              </p>
              <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-foreground">
                {active.name}
              </h3>
              <p className="mt-3 text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
                {active.description}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom navigation controls */}
        <div className="relative z-10 mt-8 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {platforms.map((p, idx) => (
              <button
                key={p.name}
                type="button"
                aria-label={`Select ${p.name}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeIndex ? 'w-8 bg-primary' : 'w-2 bg-border hover:bg-primary/50'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev - 1 + platforms.length) % platforms.length)}
              aria-label="Previous platform"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border/80 text-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % platforms.length)}
              aria-label="Next platform"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border/80 text-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
