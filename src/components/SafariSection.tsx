import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Compass, ShieldAlert } from 'lucide-react';
import type { TranslationContent } from '../data/translations';
import { AUTHENTIC_PHOTOS } from '../data/wildlifeData';
import { PhotoCreditBadge } from './PhotoCreditBadge';

interface SafariSectionProps {
  t: TranslationContent['safari'];
}

export const SafariSection: React.FC<SafariSectionProps> = ({ t }) => {
  const safariPhoto = AUTHENTIC_PHOTOS.safariGameDrive;

  return (
    <section
      id="experience"
      aria-labelledby="safari-heading"
      className="py-20 lg:py-28 bg-[#07100C] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top split banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mb-14">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#D9B56B] mb-3">
                {t.eyebrow}
              </p>
              <h2
                id="safari-heading"
                className="font-editorial text-4xl sm:text-5xl font-semibold text-[#F5F5EF]"
              >
                {t.title}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#F5F5EF]/75 leading-relaxed">
                {t.subtitle}
              </p>
            </div>

            {/* Verified Info Notice */}
            <div className="mt-8 rounded-2xl glass-card-light p-5 border border-[#D9B56B]/25">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#D9B56B] mb-2">
                <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.noticeTitle}</span>
              </div>
              <p className="text-xs sm:text-sm text-[#F5F5EF]/80 leading-relaxed">
                {t.noticeBody}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[320px] sm:min-h-[400px] rounded-2xl overflow-hidden border border-white/15 bg-[#071B13]">
              <img
                src={safariPhoto.src}
                alt={safariPhoto.alt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#07100C]/85 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4">
                <PhotoCreditBadge credit={safariPhoto} />
              </div>
            </div>
          </div>
        </div>

        {/* 4 Experience Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {t.cards.map((card, idx) => (
            <motion.article
              key={card.index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="glass-card-light rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-mono tabular-nums text-[#D9B56B]">
                  {card.index}
                </span>
                <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#F5F5EF]">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm text-[#F5F5EF]/75 leading-relaxed">
                  {card.body}
                </p>
              </div>
              <p className="mt-5 pt-4 border-t border-white/10 text-xs text-[#82966A]">
                {card.detail}
              </p>
            </motion.article>
          ))}
        </div>

        {/* Visitor Preparation + Photography Tips */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-card-light rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-2.5 mb-5">
              <Compass className="w-5 h-5 text-[#D9B56B]" aria-hidden="true" />
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#F5F5EF]">
                {t.prepTitle}
              </h3>
            </div>
            <ul className="space-y-3 text-sm text-[#F5F5EF]/80 leading-relaxed">
              {t.prepItems.map((item) => (
                <li key={item} className="pb-3 border-b border-white/10 last:border-b-0 last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card-light rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-2.5 mb-5">
              <Camera className="w-5 h-5 text-[#D9B56B]" aria-hidden="true" />
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#F5F5EF]">
                {t.photoTitle}
              </h3>
            </div>
            <ul className="space-y-3 text-sm text-[#F5F5EF]/80 leading-relaxed">
              {t.photoItems.map((item) => (
                <li key={item} className="pb-3 border-b border-white/10 last:border-b-0 last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
