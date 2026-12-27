import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { TranslationContent } from '../data/translations';
import { AUTHENTIC_PHOTOS } from '../data/wildlifeData';
import { PhotoCreditBadge } from './PhotoCreditBadge';

interface ReservoirSectionProps {
  t: TranslationContent['reservoir'];
}

export const ReservoirSection: React.FC<ReservoirSectionProps> = ({ t }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  const reservoirPhoto = AUTHENTIC_PHOTOS.reservoirReflections;

  return (
    <section
      ref={containerRef}
      aria-labelledby="reservoir-heading"
      className="relative py-20 lg:py-28 bg-[#071B13] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-xs tracking-[0.22em] uppercase text-[#D9B56B] mb-3">
            {t.eyebrow}
          </p>
          <h2
            id="reservoir-heading"
            className="font-editorial text-4xl sm:text-5xl font-semibold text-[#F5F5EF]"
          >
            {t.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#F5F5EF]/80 leading-relaxed">
            {t.lead}
          </p>
        </div>

        {/* Parallax Reservoir Frame */}
        <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-[#07100C] h-[360px] sm:h-[490px] lg:h-[550px] mb-10">
          <motion.img
            style={{ y: imageY, scale: 1.08 }}
            src={reservoirPhoto.src}
            alt={reservoirPhoto.alt}
            loading="lazy"
            className="w-full h-full object-cover will-change-transform"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#07100C]/85 via-transparent to-[#07100C]/25"
          />
          <div className="absolute top-4 right-4 sm:top-5 sm:right-6 bg-[#07100C]/70 rounded-lg px-3 py-1.5 border border-white/10">
            <PhotoCreditBadge credit={reservoirPhoto} />
          </div>
          <div className="absolute bottom-6 left-6 right-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <p className="text-sm text-[#F5F5EF]/90 leading-relaxed glass-surface rounded-xl p-4">
              {t.body1}
            </p>
            <p className="text-sm text-[#F5F5EF]/90 leading-relaxed glass-surface rounded-xl p-4">
              {t.body2}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.highlights.map((item) => (
            <div key={item.title} className="glass-card-light rounded-2xl p-6">
              <h3 className="font-editorial text-2xl font-semibold text-[#D9B56B]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm text-[#F5F5EF]/75 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
