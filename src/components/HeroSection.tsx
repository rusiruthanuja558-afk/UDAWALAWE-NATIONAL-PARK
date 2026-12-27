import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, Compass, Trees } from 'lucide-react';
import type { TranslationContent } from '../data/translations';
import { AUTHENTIC_PHOTOS } from '../data/wildlifeData';
import { PhotoCreditBadge } from './PhotoCreditBadge';

interface HeroSectionProps {
  t: TranslationContent['hero'];
}

export const HeroSection: React.FC<HeroSectionProps> = ({ t }) => {
  const bgRef = useRef<HTMLImageElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  const heroPhoto = AUTHENTIC_PHOTOS.asianElephantScrub;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { scale: 1.08 },
          { scale: 1.0, duration: 14, ease: 'power1.out' }
        );
      }
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.children,
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.1, ease: 'power3.out', delay: 0.15 }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      aria-label={t.title}
      className="relative min-h-screen flex items-end pb-10 sm:pb-14 pt-28 overflow-hidden bg-[#07100C]"
    >
      {/* Full-screen authentic Udawalawe wildlife photography backdrop */}
      <div className="absolute inset-0 overflow-hidden bg-gradient-to-br from-[#071B13] via-[#164B35]/30 to-[#07100C]">
        <img
          ref={bgRef}
          src={heroPhoto.src}
          alt={heroPhoto.alt}
          className="w-full h-full object-cover object-[50%_85%]"
        />
        {/* Measured bottom-left weighted scrims ensuring WCAG AA text contrast while keeping the elephant vivid */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#07100C]/95 via-[#07100C]/30 to-[#07100C]/15"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#07100C]/85 via-[#07100C]/30 to-transparent"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div ref={contentRef} className="max-w-lg">
          <p className="text-xs sm:text-sm tracking-[0.26em] uppercase text-[#D9B56B] font-medium mb-2.5">
            {t.eyebrow}
          </p>

          <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-[0.06em] text-[#F5F5EF] leading-[0.98]">
            {t.title}
          </h1>

          <p className="mt-2.5 font-editorial italic text-xl sm:text-2xl text-[#D9B56B]">
            {t.tagline}
          </p>

          <p className="mt-2 text-sm sm:text-base text-[#F5F5EF]/90 font-medium">
            {t.secondaryTagline}
          </p>

          <p className="mt-2 text-xs sm:text-sm text-[#F5F5EF]/75 max-w-md leading-relaxed">
            {t.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3.5">
            <a
              href="#sanctuary-3d"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#D9B56B] text-[#07100C] text-sm font-semibold tracking-wide hover:bg-[#e4c481] transition-colors whitespace-nowrap shrink-0 shadow-lg"
            >
              <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.ctaPrimary}</span>
            </a>

            <a
              href="#about"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl glass-card-light text-[#F5F5EF] text-sm font-medium tracking-wide hover:bg-white/15 hover:border-[#D9B56B]/50 transition-colors whitespace-nowrap shrink-0"
            >
              <Trees className="w-4 h-4 text-[#D9B56B] shrink-0" aria-hidden="true" />
              <span>{t.ctaSecondary}</span>
            </a>
          </div>

          <div className="mt-4">
            <PhotoCreditBadge credit={heroPhoto} />
          </div>
        </div>
      </div>

      {/* Animated scroll indicator */}
      <a
        href="#sanctuary-3d"
        aria-label={t.scrollPrompt}
        className="hidden sm:flex flex-col items-center gap-2 absolute bottom-8 right-8 z-10 text-[#F5F5EF]/70 hover:text-[#D9B56B] transition-colors"
      >
        <span className="text-[11px] tracking-[0.22em] uppercase">{t.scrollPrompt}</span>
        <ArrowDown className="w-4 h-4 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
};
