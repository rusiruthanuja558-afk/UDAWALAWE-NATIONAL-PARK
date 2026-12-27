import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import type { TranslationContent } from '../data/translations';
import { AUTHENTIC_PHOTOS } from '../data/wildlifeData';
import { PhotoCreditBadge } from './PhotoCreditBadge';

interface ConservationSectionProps {
  t: TranslationContent['conservation'];
}

export const ConservationSection: React.FC<ConservationSectionProps> = ({ t }) => {
  const conservationPhoto = AUTHENTIC_PHOTOS.elephantsHerdScrub;

  return (
    <section
      id="conservation"
      aria-labelledby="conservation-heading"
      className="py-20 lg:py-28 bg-[#07100C] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#D9B56B] mb-3">
                {t.eyebrow}
              </p>
              <h2
                id="conservation-heading"
                className="font-editorial text-4xl sm:text-5xl font-semibold text-[#F5F5EF]"
              >
                {t.title}
              </h2>
              <p className="mt-4 text-base text-[#F5F5EF]/80 leading-relaxed">
                {t.lead}
              </p>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#071B13] aspect-[4/3]">
              <img
                src={conservationPhoto.src}
                alt={conservationPhoto.alt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#07100C]/85 via-transparent to-transparent"
              />
              <div className="absolute bottom-3.5 left-4 right-4">
                <PhotoCreditBadge credit={conservationPhoto} />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {t.pillars.map((pillar, idx) => (
                <motion.article
                  key={pillar.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="glass-card-light rounded-2xl p-6"
                >
                  <ShieldCheck className="w-5 h-5 text-[#D9B56B] mb-3" aria-hidden="true" />
                  <h3 className="font-editorial text-2xl font-semibold text-[#F5F5EF]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#F5F5EF]/75 leading-relaxed">
                    {pillar.body}
                  </p>
                </motion.article>
              ))}
            </div>

            <blockquote className="rounded-2xl glass-card-light p-6 sm:p-8 border border-[#D9B56B]/25">
              <p className="font-editorial italic text-2xl sm:text-3xl text-[#F5F5EF] leading-snug">
                “{t.ethosQuote}”
              </p>
              <footer className="mt-4 text-xs tracking-[0.2em] uppercase text-[#D9B56B]">
                {t.ethosAttribution}
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
};
