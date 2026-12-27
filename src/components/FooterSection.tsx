import React from 'react';
import { motion } from 'framer-motion';
import type { Language, TranslationContent } from '../data/translations';

interface FooterSectionProps {
  t: TranslationContent['footer'];
  nav: TranslationContent['nav'];
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({
  t,
  nav,
  language,
  onLanguageChange,
}) => {
  return (
    <footer
      id="contact"
      className="bg-[#07100C] border-t border-white/10 pt-16 pb-12 text-[#F5F5EF]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          <div className="md:col-span-5">
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold tracking-wide text-[#F5F5EF]">
              {t.parkName}
            </h2>
            <p className="mt-2 text-xs tracking-[0.2em] uppercase text-[#D9B56B]">
              {t.parkTagline}
            </p>
            <p className="mt-4 text-sm text-[#F5F5EF]/75 leading-relaxed max-w-md">
              {t.description}
            </p>

            {/* Language Selection */}
            <div className="mt-6 inline-flex items-center gap-1 p-1 rounded-xl bg-[#071B13] border border-white/10">
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  language === 'en'
                    ? 'bg-[#D9B56B] text-[#07100C]'
                    : 'text-[#F5F5EF]/75 hover:text-[#F5F5EF]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('si')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  language === 'si'
                    ? 'bg-[#D9B56B] text-[#07100C]'
                    : 'text-[#F5F5EF]/75 hover:text-[#F5F5EF]'
                }`}
              >
                සිංහල
              </button>
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs tracking-[0.2em] uppercase text-[#82966A] mb-4">
              {t.navTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F5F5EF]/80">
              <li>
                <a href="#home" className="hover:text-[#D9B56B] transition-colors">
                  {nav.home}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#D9B56B] transition-colors">
                  {nav.about}
                </a>
              </li>
              <li>
                <a href="#wildlife" className="hover:text-[#D9B56B] transition-colors">
                  {nav.wildlife}
                </a>
              </li>
              <li>
                <a href="#conservation" className="hover:text-[#D9B56B] transition-colors">
                  {nav.conservation}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs tracking-[0.2em] uppercase text-[#82966A] mb-4">
              {t.exploreTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F5F5EF]/80">
              <li>
                <a href="#sanctuary-3d" className="hover:text-[#D9B56B] transition-colors">
                  3D Sanctuary
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-[#D9B56B] transition-colors">
                  {nav.experience}
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#D9B56B] transition-colors">
                  {nav.gallery}
                </a>
              </li>
              <li>
                <a href="#explore" className="hover:text-[#D9B56B] transition-colors">
                  {nav.explore}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs tracking-[0.2em] uppercase text-[#82966A] mb-4">
              {t.visitorNoteTitle}
            </h3>
            <p className="text-xs sm:text-sm text-[#F5F5EF]/75 leading-relaxed">
              {t.visitorNoteBody}
            </p>
            <p className="mt-3 text-[11px] text-[#82966A] leading-relaxed">
              {t.photoAttributionNote}
            </p>
          </div>
        </div>

        {/* Rixora Studio Animated Signature */}
        <div className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-xs text-[#F5F5EF]/55 text-center sm:text-left">
            {t.copyright}
          </p>

          <motion.div
            initial={{ opacity: 0.75 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center sm:text-right"
          >
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#82966A]">
              {t.designedBy}
            </p>
            <p className="mt-1 font-editorial text-2xl sm:text-3xl font-semibold tracking-[0.18em] bg-gradient-to-r from-[#D9B56B] via-[#F5F5EF] to-[#D9B56B] bg-clip-text text-transparent">
              {t.studioName}
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};
