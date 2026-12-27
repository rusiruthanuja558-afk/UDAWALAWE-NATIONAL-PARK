import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { Language, TranslationContent } from '../data/translations';
import { GALLERY_ITEMS, type GalleryCategory } from '../data/wildlifeData';
import { filterGalleryByCategory, getNextLightboxIndex } from '../utils/parkLogic';
import { PhotoCreditBadge } from './PhotoCreditBadge';

interface GallerySectionProps {
  t: TranslationContent['gallery'];
  language: Language;
}

const GALLERY_CATEGORIES: GalleryCategory[] = [
  'ALL',
  'ELEPHANTS',
  'WILDLIFE',
  'LANDSCAPES',
  'SAFARI',
  'NATURE',
  'BIRDS',
];

export const GallerySection: React.FC<GallerySectionProps> = ({ t, language }) => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('ALL');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visibleItems = filterGalleryByCategory(GALLERY_ITEMS, activeCategory);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : getNextLightboxIndex(prev, 1, visibleItems.length)
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : getNextLightboxIndex(prev, -1, visibleItems.length)
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, visibleItems.length]);

  const currentItem = lightboxIdx !== null ? visibleItems[lightboxIdx] : null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="py-20 lg:py-28 bg-[#071B13]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.22em] uppercase text-[#D9B56B] mb-3">
              {t.eyebrow}
            </p>
            <h2
              id="gallery-heading"
              className="font-editorial text-4xl sm:text-5xl font-semibold text-[#F5F5EF]"
            >
              {t.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#F5F5EF]/75 leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          <div
            role="group"
            aria-label="Gallery category filter"
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#07100C] border border-white/10 self-start"
          >
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIdx(null);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  activeCategory === cat
                    ? 'bg-[#D9B56B] text-[#07100C]'
                    : 'text-[#F5F5EF]/75 hover:text-[#F5F5EF]'
                }`}
              >
                {t.categories[cat]}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Bento / Masonry Composition */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[240px] gap-5">
          {visibleItems.map((item, idx) => {
            const title = language === 'si' ? item.titleSi : item.titleEn;
            const caption = language === 'si' ? item.captionSi : item.captionEn;
            const spanClass =
              item.aspect === 'wide'
                ? 'sm:col-span-2 row-span-1 lg:row-span-2'
                : item.aspect === 'tall'
                ? 'col-span-1 row-span-2'
                : 'col-span-1 row-span-1';

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.25) }}
                className={`group relative rounded-2xl overflow-hidden border border-white/12 bg-[#07100C] text-left cursor-pointer hover:border-[#D9B56B]/55 transition-all duration-300 ${spanClass}`}
              >
                <img
                  src={item.photo.src}
                  alt={item.photo.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#07100C]/95 via-[#07100C]/45 to-transparent"
                />

                <div className="absolute top-3.5 right-3.5 p-2 rounded-full bg-[#07100C]/70 border border-white/15 text-[#F5F5EF] opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-[11px] text-[#D9B56B] tracking-wide">
                    {t.categories[item.category]}
                  </p>
                  <h3 className="mt-0.5 font-editorial text-xl sm:text-2xl font-semibold text-[#F5F5EF]">
                    {title}
                  </h3>
                  <p className="mt-1 text-xs text-[#F5F5EF]/75 line-clamp-2">{caption}</p>
                  <p className="mt-1.5 text-[10px] text-[#F5F5EF]/60">
                    © {item.photo.photographer} · {item.photo.license}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Full-screen Lightbox */}
      {currentItem && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={language === 'si' ? currentItem.titleSi : currentItem.titleEn}
          className="fixed inset-0 z-50 bg-[#07100C]/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label={t.close}
            className="absolute top-5 right-5 z-20 p-3 rounded-full bg-[#071B13] border border-white/20 text-[#F5F5EF] hover:border-[#D9B56B] hover:text-[#D9B56B] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="relative w-full max-w-5xl flex items-center gap-3 sm:gap-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setLightboxIdx(getNextLightboxIndex(lightboxIdx, -1, visibleItems.length))
              }
              aria-label={t.prev}
              className="p-3 rounded-full bg-[#071B13] border border-white/20 text-[#F5F5EF] hover:border-[#D9B56B] hover:text-[#D9B56B] transition-colors cursor-pointer shrink-0"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex-1 rounded-2xl overflow-hidden border border-white/15 bg-[#071B13]">
              <div className="aspect-[16/10] w-full bg-[#07100C]">
                <img
                  src={currentItem.photo.src}
                  alt={currentItem.photo.alt}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="p-5 sm:p-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                <div>
                  <p className="text-xs text-[#D9B56B]">
                    {t.categories[currentItem.category]}
                  </p>
                  <h3 className="font-editorial text-2xl text-[#F5F5EF]">
                    {language === 'si' ? currentItem.titleSi : currentItem.titleEn}
                  </h3>
                  <p className="text-sm text-[#F5F5EF]/75 mt-1">
                    {language === 'si' ? currentItem.captionSi : currentItem.captionEn}
                  </p>
                  <PhotoCreditBadge credit={currentItem.photo} className="mt-2.5" />
                </div>
                <span className="text-xs font-mono tabular-nums text-[#82966A] shrink-0">
                  {lightboxIdx + 1} / {visibleItems.length}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                setLightboxIdx(getNextLightboxIndex(lightboxIdx, 1, visibleItems.length))
              }
              aria-label={t.next}
              className="p-3 rounded-full bg-[#071B13] border border-white/20 text-[#F5F5EF] hover:border-[#D9B56B] hover:text-[#D9B56B] transition-colors cursor-pointer shrink-0"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
