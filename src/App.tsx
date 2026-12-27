import React, { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { translations, type Language } from './data/translations';
import { CinematicIntro } from './components/CinematicIntro';
import { GlassNavbar } from './components/GlassNavbar';
import { HeroSection } from './components/HeroSection';
import { Udawalawe3DScene } from './components/Udawalawe3DScene';
import { DiscoverSection } from './components/DiscoverSection';
import { WildlifeSection } from './components/WildlifeSection';
import { GallerySection } from './components/GallerySection';
import { SafariSection } from './components/SafariSection';
import { ReservoirSection } from './components/ReservoirSection';
import { ConservationSection } from './components/ConservationSection';
import { InteractiveMapSection } from './components/InteractiveMapSection';
import { DocumentaryVideoSection } from './components/DocumentaryVideoSection';
import { FooterSection } from './components/FooterSection';

const LANG_STORAGE_KEY = 'udawalawe-lang';

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'si' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

function shouldSkipIntroOnLoad(): boolean {
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') return true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  } catch {
    // ignore
  }
  return false;
}

export default function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [showIntro, setShowIntro] = useState<boolean>(() => !shouldSkipIntroOnLoad());

  const t = translations[language];

  const handleLanguageChange = (nextLang: Language) => {
    setLanguage(nextLang);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    document.documentElement.lang = language === 'si' ? 'si' : 'en';
  }, [language]);

  return (
    <div className="min-h-screen bg-[#071B13] text-[#F5F5EF] selection:bg-[#D9B56B]/30">
      <AnimatePresence>
        {showIntro && (
          <CinematicIntro t={t.intro} onComplete={() => setShowIntro(false)} />
        )}
      </AnimatePresence>

      <GlassNavbar
        t={t.nav}
        language={language}
        onLanguageChange={handleLanguageChange}
      />

      <main>
        <HeroSection t={t.hero} />
        <Udawalawe3DScene t={t.world3d} />
        <DiscoverSection t={t.discover} />
        <WildlifeSection t={t.wildlife} language={language} />
        <GallerySection t={t.gallery} language={language} />
        <SafariSection t={t.safari} />
        <ReservoirSection t={t.reservoir} />
        <ConservationSection t={t.conservation} />
        <InteractiveMapSection t={t.map} />
        <DocumentaryVideoSection t={t.video} />
      </main>

      <FooterSection
        t={t.footer}
        nav={t.nav}
        language={language}
        onLanguageChange={handleLanguageChange}
      />
    </div>
  );
}
