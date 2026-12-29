'use client';

import { motion } from 'framer-motion';
import type { SmmBenefit } from '@/src/data/social-media-marketing';

interface EditorialBenefitListProps {
  benefits: SmmBenefit[];
}

export default function EditorialBenefitList({ benefits }: EditorialBenefitListProps) {
  return (
    <div className="mx-auto max-w-5xl border-t border-border/60">
      <div className="grid grid-cols-1 md:grid-cols-2">
        {benefits.map((benefit, idx) => {
          const Icon = benefit.icon;
          const isLeftCol = idx % 2 === 0;
          const num = String(idx + 1).padStart(2, '0');

          return (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={`group relative flex items-start gap-5 border-b border-border/60 py-7 sm:py-8 transition-colors hover:bg-primary/[0.03] ${
                isLeftCol ? 'md:pr-10 md:border-r md:border-border/50' : 'md:pl-10'
              }`}
            >
              {/* Animated left hover bar */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-6 bottom-6 w-[2px] scale-y-0 bg-primary transition-transform duration-300 origin-top group-hover:scale-y-100"
              />

              <div className="flex flex-col items-center gap-2 shrink-0 pt-0.5">
                <span className="font-display text-xl sm:text-2xl font-extrabold text-primary/70 transition-colors group-hover:text-primary">
                  {num}
                </span>
                <Icon className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
              </div>

              <div className="min-w-0">
                <h3 className="font-display text-lg sm:text-xl font-bold text-foreground transition-colors group-hover:text-primary">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
