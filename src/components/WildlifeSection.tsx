import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Info, X } from 'lucide-react';
import type { Language, TranslationContent } from '../data/translations';
import { WILDLIFE_SPECIES, type WildlifeCategory, type WildlifeSpecies } from '../data/wildlifeData';
import { filterWildlifeByCategory } from '../utils/parkLogic';
import { PhotoCreditBadge } from './PhotoCreditBadge';

interface WildlifeSectionProps {
  t: TranslationContent['wildlife'];
  language: Language;
}

export const WildlifeSection: React.FC<WildlifeSectionProps> = ({ t, language }) => {
  const [category, setCategory] = useState<'all' | WildlifeCategory>('all');
  const [selectedSpecies, setSelectedSpecies] = useState<WildlifeSpecies | null>(null);

  const filtered = filterWildlifeByCategory(WILDLIFE_SPECIES, category);

  useEffect(() => {
    if (!selectedSpecies) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedSpecies(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedSpecies]);

  const filterTabs: Array<{ id: 'all' | WildlifeCategory; label: string }> = [
    { id: 'all', label: t.categories.all },
    { id: 'mammals', label: t.categories.mammals },
    { id: 'reptiles', label: t.categories.reptiles },
    { id: 'birds', label: t.categories.birds },
  ];

  return (
    <section
      id="wildlife"
      aria-labelledby="wildlife-heading"
      className="py-20 lg:py-28 bg-[#07100C] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.22em] uppercase text-[#D9B56B] mb-3">
              {t.eyebrow}
            </p>
            <h2
              id="wildlife-heading"
              className="font-editorial text-4xl sm:text-5xl font-semibold text-[#F5F5EF]"
            >
              {t.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#F5F5EF]/75 leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          {/* Interactive category segmented control */}
          <div
            role="group"
            aria-label={t.filterAll}
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#071B13] border border-white/10 self-start"
          >
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  category === tab.id
                    ? 'bg-[#D9B56B] text-[#07100C]'
                    : 'text-[#F5F5EF]/75 hover:text-[#F5F5EF]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Wildlife Notice (honest observation expectation) */}
        <div className="mb-10 rounded-xl glass-card-light px-5 py-4 flex items-start gap-3">
          <Info className="w-4 h-4 text-[#D9B56B] mt-0.5 shrink-0" aria-hidden="true" />
          <p className="text-xs sm:text-sm text-[#F5F5EF]/80 leading-relaxed">
            {t.disclaimer}
          </p>
        </div>

        {/* 8-species grid with 100% authentic Udawalawe photographs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((species, idx) => {
            const primaryName = language === 'si' ? species.nameSi : species.nameEn;
            const secondaryName = language === 'si' ? species.nameEn : species.nameSi;
            const shortDesc = language === 'si' ? species.shortSi : species.shortEn;

            return (
              <motion.button
                key={species.id}
                type="button"
                onClick={() => setSelectedSpecies(species)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.3) }}
                className="group text-left rounded-2xl overflow-hidden glass-card-light hover:border-[#D9B56B]/50 transition-all duration-300 flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D9B56B]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#071B13]">
                  <img
                    src={species.photo.src}
                    alt={species.photo.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#07100C]/80 via-transparent to-transparent"
                  />
                  <span className="absolute bottom-2 left-3 right-3 text-[10px] text-[#F5F5EF]/75 truncate">
                    {species.photo.photographer} · {species.photo.license}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] italic text-[#82966A]">
                      {species.scientificName}
                    </p>
                    <h3 className="mt-1 font-editorial text-2xl font-semibold text-[#F5F5EF] group-hover:text-[#D9B56B] transition-colors">
                      {primaryName}
                    </h3>
                    <p className="text-xs text-[#D9B56B]/85 mt-0.5">{secondaryName}</p>
                    <p className="mt-3 text-xs sm:text-sm text-[#F5F5EF]/75 leading-relaxed">
                      {shortDesc}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-medium text-[#D9B56B]">
                    <span>{t.viewProfile}</span>
                    <ArrowUpRight
                      className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Full-screen species dossier panel */}
      {selectedSpecies && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="species-modal-title"
          className="fixed inset-0 z-50 bg-[#07100C]/92 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8 overflow-y-auto"
          onClick={() => setSelectedSpecies(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-3xl glass-surface overflow-hidden shadow-2xl my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedSpecies(null)}
              aria-label={t.closeModal}
              className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-[#07100C]/80 border border-white/20 text-[#F5F5EF] hover:border-[#D9B56B] hover:text-[#D9B56B] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-5 relative min-h-[260px] md:min-h-[460px] bg-[#071B13]">
                <img
                  src={selectedSpecies.photo.src}
                  alt={selectedSpecies.photo.alt}
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#07100C]/90 to-transparent"
                />
                <div className="absolute bottom-3 left-4 right-4">
                  <PhotoCreditBadge credit={selectedSpecies.photo} />
                </div>
              </div>

              <div className="md:col-span-7 p-6 sm:p-8 max-h-[82vh] overflow-y-auto">
                <p className="text-xs italic text-[#82966A]">
                  {selectedSpecies.scientificName}
                </p>
                <h3
                  id="species-modal-title"
                  className="mt-1 font-editorial text-3xl sm:text-4xl font-semibold text-[#F5F5EF]"
                >
                  {language === 'si' ? selectedSpecies.nameSi : selectedSpecies.nameEn}
                </h3>
                <p className="text-sm text-[#D9B56B] mt-1">
                  {language === 'si' ? selectedSpecies.nameEn : selectedSpecies.nameSi}
                </p>

                {/* Bilingual descriptions */}
                <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#F5F5EF]/85">
                  <p>{selectedSpecies.descriptionEn}</p>
                  <p className="text-[#F5F5EF]/75 pt-2 border-t border-white/10">
                    {selectedSpecies.descriptionSi}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-white/10 space-y-4">
                  <div>
                    <h4 className="text-xs uppercase tracking-[0.18em] text-[#D9B56B] mb-1">
                      {t.habitatLabel}
                    </h4>
                    <p className="text-sm text-[#F5F5EF]/85">
                      {language === 'si' ? selectedSpecies.habitatSi : selectedSpecies.habitatEn}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs uppercase tracking-[0.18em] text-[#D9B56B] mb-2">
                      {t.factsLabel}
                    </h4>
                    <ul className="space-y-2 text-sm text-[#F5F5EF]/80 list-disc pl-4">
                      {(language === 'si' ? selectedSpecies.factsSi : selectedSpecies.factsEn).map(
                        (fact) => (
                          <li key={fact}>{fact}</li>
                        )
                      )}
                    </ul>
                  </div>

                  <div className="rounded-xl bg-[#07100C]/60 border border-white/10 p-3.5">
                    <p className="text-xs uppercase tracking-[0.16em] text-[#82966A] mb-1">
                      {t.observationLabel}
                    </p>
                    <p className="text-xs sm:text-sm text-[#F5F5EF]/80">
                      {language === 'si'
                        ? selectedSpecies.observationSi
                        : selectedSpecies.observationEn}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
