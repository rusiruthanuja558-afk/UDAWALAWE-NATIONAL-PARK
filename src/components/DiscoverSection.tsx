import React from 'react';
import { motion } from 'framer-motion';
import type { TranslationContent } from '../data/translations';
import { AUTHENTIC_PHOTOS } from '../data/wildlifeData';
import { PhotoCreditBadge } from './PhotoCreditBadge';

interface DiscoverSectionProps {
  t: TranslationContent['discover'];
}

export const DiscoverSection: React.FC<DiscoverSectionProps> = ({ t }) => {
  const storyChapters = [
    { index: '01.', title: t.historyTitle, body: t.historyBody },
    { index: '02.', title: t.geographyTitle, body: t.geographyBody },
    { index: '03.', title: t.ecosystemTitle, body: t.ecosystemBody },
    { index: '04.', title: t.reservoirFactTitle, body: t.reservoirFactBody },
  ];

  const metrics = [
    { label: t.metrics.areaLabel, value: t.metrics.areaValue },
    { label: t.metrics.establishedLabel, value: t.metrics.establishedValue },
    { label: t.metrics.ecosystemLabel, value: t.metrics.ecosystemValue },
    { label: t.metrics.locationLabel, value: t.metrics.locationValue },
  ];

  const tuskerPhoto = AUTHENTIC_PHOTOS.grownTusker;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-20 lg:py-28 bg-[#071B13]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetric split: Left editorial narrative + Right portrait frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#D9B56B] mb-3">
                {t.eyebrow}
              </p>
              <h2
                id="about-heading"
                className="font-editorial text-4xl sm:text-5xl font-semibold text-[#F5F5EF] leading-tight"
              >
                {t.title}
              </h2>
              <p className="mt-5 text-base sm:text-lg text-[#F5F5EF]/80 leading-relaxed max-w-2xl">
                {t.lead}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {storyChapters.map((chapter, idx) => (
                <motion.article
                  key={chapter.index}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="glass-card-light rounded-2xl p-6"
                >
                  <span className="text-xs font-mono tabular-nums text-[#D9B56B]">
                    {chapter.index}
                  </span>
                  <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#F5F5EF]">
                    {chapter.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#F5F5EF]/75 leading-relaxed">
                    {chapter.body}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[380px] lg:min-h-full rounded-2xl overflow-hidden border border-white/15 bg-[#07100C]">
              <img
                src={tuskerPhoto.src}
                alt={tuskerPhoto.alt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#07100C]/90 via-transparent to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-xs text-[#D9B56B] tracking-widest uppercase">
                  Elephas maximus maximus
                </p>
                <p className="mt-1 font-editorial text-xl text-[#F5F5EF]">
                  6.4639° N · 80.8920° E
                </p>
                <PhotoCreditBadge credit={tuskerPhoto} className="mt-2" />
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column park facts strip */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 border-t border-white/10 pt-10">
          {metrics.map((m) => (
            <div key={m.label} className="glass-card-light rounded-xl px-5 py-4">
              <p className="text-xs text-[#82966A]">{m.label}</p>
              <p className="mt-1.5 font-editorial text-2xl sm:text-3xl font-semibold text-[#F5F5EF] tabular-nums">
                {m.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
