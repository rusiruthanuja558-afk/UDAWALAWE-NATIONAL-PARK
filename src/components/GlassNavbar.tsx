import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { Language, TranslationContent } from '../data/translations';

interface GlassNavbarProps {
  t: TranslationContent['nav'];
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

const NAV_LINKS: Array<{ id: string; key: keyof Omit<TranslationContent['nav'], 'brand' | 'menuOpen' | 'menuClose'> }> = [
  { id: 'home', key: 'home' },
  { id: 'about', key: 'about' },
  { id: 'wildlife', key: 'wildlife' },
  { id: 'experience', key: 'experience' },
  { id: 'gallery', key: 'gallery' },
  { id: 'conservation', key: 'conservation' },
  { id: 'explore', key: 'explore' },
  { id: 'contact', key: 'contact' },
];

export const GlassNavbar: React.FC<GlassNavbarProps> = ({
  t,
  language,
  onLanguageChange,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      const scrollPos = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(NAV_LINKS[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'py-2 px-3 sm:px-6' : 'py-3 px-3 sm:px-6'
      }`}
    >
      <div
        className={`max-w-7xl mx-auto h-14 px-4 sm:px-6 rounded-2xl flex items-center justify-between gap-4 lg:gap-8 transition-all duration-300 ${
          scrolled
            ? 'glass-surface shadow-2xl'
            : 'bg-[#07100C]/55 backdrop-blur-md border border-white/10'
        }`}
      >
        {/* Zone 1: Single-element wordmark */}
        <a
          href="#home"
          className="font-editorial text-xl sm:text-2xl font-semibold tracking-[0.14em] text-[#F5F5EF] hover:text-[#D9B56B] transition-colors whitespace-nowrap shrink-0"
        >
          {t.brand}
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-6 text-[13px] font-medium"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-[#D9B56B]'
                    : 'text-[#F5F5EF]/80 hover:text-[#F5F5EF]'
                }`}
              >
                {t[link.key]}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#D9B56B] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher + Mobile Menu Button */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center p-0.5 rounded-lg bg-[#07100C]/70 border border-white/15"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={language === 'en'}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                language === 'en'
                  ? 'bg-[#D9B56B] text-[#07100C]'
                  : 'text-[#F5F5EF]/80 hover:text-[#F5F5EF]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('si')}
              aria-pressed={language === 'si'}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                language === 'si'
                  ? 'bg-[#D9B56B] text-[#07100C]'
                  : 'text-[#F5F5EF]/80 hover:text-[#F5F5EF]'
              }`}
            >
              සිං
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.menuClose : t.menuOpen}
            className="lg:hidden p-2 rounded-lg text-[#F5F5EF] hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden mt-2 max-w-7xl mx-auto rounded-2xl glass-surface p-4 shadow-2xl">
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={handleNavClick}
                className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeId === link.id
                    ? 'bg-[#D9B56B]/20 text-[#D9B56B]'
                    : 'text-[#F5F5EF]/85 hover:bg-white/5'
                }`}
              >
                {t[link.key]}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
