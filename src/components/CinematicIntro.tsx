import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { TranslationContent } from '../data/translations';

interface CinematicIntroProps {
  t: TranslationContent['intro'];
  onComplete: () => void;
}

export const CinematicIntro: React.FC<CinematicIntroProps> = ({ t, onComplete }) => {
  const [phase, setPhase] = useState<'studio' | 'park'>('studio');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const totalMs = 2100;
    let raf = 0;

    const step = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, (elapsed / totalMs) * 100);
      setProgress(pct);
      if (elapsed > 850 && phase === 'studio') {
        setPhase('park');
      }
      if (elapsed >= totalMs) {
        onComplete();
        return;
      }
      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [onComplete, phase]);

  return (
    <motion.div
      role="dialog"
      aria-label={t.loading}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#07100C] text-[#F5F5EF] px-6 overflow-hidden"
    >
      {/* Subtle atmospheric golden horizon wash */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, rgba(217,181,107,0.14) 0%, rgba(22,75,53,0.18) 38%, rgba(7,16,12,1) 75%)',
        }}
      />

      <div className="relative z-10 max-w-2xl w-full text-center flex flex-col items-center">
        <AnimatePresence mode="wait">
          {phase === 'studio' ? (
            <motion.div
              key="studio"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45 }}
              className="py-6"
            >
              <p className="text-xs sm:text-sm tracking-[0.36em] uppercase text-[#D9B56B] font-medium">
                {t.presents}
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="park"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="py-2"
            >
              <h1 className="font-editorial text-5xl sm:text-7xl font-semibold tracking-[0.12em] text-[#F5F5EF]">
                {t.title}
              </h1>
              <p className="mt-3 text-xs sm:text-sm tracking-[0.28em] uppercase text-[#D9B56B]">
                {t.tagline}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Minimal golden loading progress indicator */}
        <div className="mt-10 w-56 sm:w-72 h-[2px] bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#82966A] via-[#D9B56B] to-[#F5F5EF] transition-all duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>

        <button
          type="button"
          onClick={onComplete}
          className="mt-8 px-5 py-2 rounded-lg text-xs tracking-widest uppercase text-[#F5F5EF]/75 hover:text-[#F5F5EF] border border-white/15 hover:border-[#D9B56B]/50 transition-colors cursor-pointer"
        >
          {t.skip}
        </button>
      </div>
    </motion.div>
  );
};
