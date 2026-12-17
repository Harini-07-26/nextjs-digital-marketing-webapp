'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, X, ArrowRight, Sparkles, PenSquare } from 'lucide-react';
import { useAuth } from './AuthProvider';

export default function AuthSuccessModal() {
  const { successModal, closeSuccessModal } = useAuth();

  const isOpen = successModal !== null;

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeSuccessModal();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, closeSuccessModal]);

  return (
    <AnimatePresence>
      {successModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={closeSuccessModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="auth-success-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-primary/40 bg-card/95 p-6 sm:p-8 text-center shadow-[0_25px_70px_rgba(0,0,0,0.65)] backdrop-blur-2xl"
          >
            {/* Ambient glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-56 w-56 rounded-full bg-primary/20 blur-3xl"
            />

            {/* Close button */}
            <button
              type="button"
              onClick={closeSuccessModal}
              aria-label="Close success modal"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-border/70 bg-secondary/60 text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative z-10 flex flex-col items-center">
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.08 }}
                className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/40 bg-primary/15 text-primary shadow-[0_0_30px_hsl(var(--primary)/0.3)]"
              >
                <CheckCircle2 className="h-9 w-9" />
              </motion.div>

              <span className="announcement-badge mb-3 text-xs">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                Admin Login Successful
              </span>

              <h2
                id="auth-success-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold text-foreground"
              >
                {successModal.title}
              </h2>

              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-muted-foreground max-w-sm">
                {successModal.message}
              </p>

              <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
                <Link
                  href="/blog"
                  onClick={closeSuccessModal}
                  className="btn-primary-gradient w-full sm:w-auto flex-1 py-3 px-5 text-sm font-semibold inline-flex items-center justify-center gap-2"
                >
                  <PenSquare className="h-4 w-4" />
                  <span>Manage Blogs</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={closeSuccessModal}
                  className="w-full sm:w-auto rounded-xl border border-border/80 bg-secondary/40 px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary cursor-pointer"
                >
                  Continue
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
