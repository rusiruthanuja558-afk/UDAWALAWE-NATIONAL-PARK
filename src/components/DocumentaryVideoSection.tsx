import React, { useEffect, useRef, useState } from 'react';
import { Maximize2, Minimize2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import type { TranslationContent } from '../data/translations';
import { AUTHENTIC_PHOTOS } from '../data/wildlifeData';
import { formatTimecode } from '../utils/parkLogic';
import { PhotoCreditBadge } from './PhotoCreditBadge';

interface DocumentaryVideoSectionProps {
  t: TranslationContent['video'];
}

const CHAPTER_PHOTOS = [
  AUTHENTIC_PHOTOS.heroMotherCalf,
  AUTHENTIC_PHOTOS.reservoirPanorama,
  AUTHENTIC_PHOTOS.waterBuffalo,
  AUTHENTIC_PHOTOS.safariTrack,
];

const CHAPTER_DURATION = 15; // seconds per chapter

export const DocumentaryVideoSection: React.FC<DocumentaryVideoSectionProps> = ({ t }) => {
  const playerWrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  const [chapterIdx, setChapterIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const stateRef = useRef({ chapterIdx, isPlaying, elapsed });
  stateRef.current = { chapterIdx, isPlaying, elapsed };

  // Preload chapter documentary photographs and trigger initial frame draw
  const [imagesVersion, setImagesVersion] = useState(0);
  useEffect(() => {
    imagesRef.current = CHAPTER_PHOTOS.map((photo) => {
      const img = new Image();
      img.onload = () => setImagesVersion((v) => v + 1);
      img.src = photo.src;
      return img;
    });
  }, []);

  // Subtle Web Audio nature wind ambience when user enables sound
  const toggleSound = () => {
    if (isMuted) {
      try {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!audioCtxRef.current && AudioCtx) {
          const ctx = new AudioCtx();
          const bufferSize = ctx.sampleRate * 2;
          const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
          const output = noiseBuffer.getChannelData(0);
          let lastOut = 0;
          for (let i = 0; i < bufferSize; i++) {
            const white = Math.random() * 2 - 1;
            output[i] = (lastOut + 0.02 * white) / 1.02;
            lastOut = output[i];
          }
          const whiteNoise = ctx.createBufferSource();
          whiteNoise.buffer = noiseBuffer;
          whiteNoise.loop = true;

          const filter = ctx.createBiquadFilter();
          filter.type = 'lowpass';
          filter.frequency.value = 340;

          const gain = ctx.createGain();
          gain.gain.value = 0.18;

          whiteNoise.connect(filter);
          filter.connect(gain);
          gain.connect(ctx.destination);
          whiteNoise.start(0);

          audioCtxRef.current = ctx;
          gainNodeRef.current = gain;
        }
        if (audioCtxRef.current?.state === 'suspended') {
          void audioCtxRef.current.resume();
        }
        if (gainNodeRef.current) {
          gainNodeRef.current.gain.value = 0.18;
        }
        setIsMuted(false);
      } catch {
        setIsMuted(true);
      }
    } else {
      if (gainNodeRef.current) {
        gainNodeRef.current.gain.value = 0;
      }
      setIsMuted(true);
    }
  };

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  // Render a single documentary frame cleanly
  const paintCanvasFrame = (curChapter: number, curElapsed: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.fillStyle = '#07100C';
    ctx.fillRect(0, 0, w, h);

    const img = imagesRef.current[curChapter];
    if (img && img.complete && img.naturalWidth > 0) {
      const progress = curElapsed / CHAPTER_DURATION;
      const scale = 1.02 + progress * 0.1;
      const panX = (progress - 0.5) * 28 * (curChapter % 2 === 0 ? 1 : -1);
      const panY = (progress - 0.5) * 14;

      const imgAspect = img.naturalWidth / img.naturalHeight;
      const canvasAspect = w / h;
      let drawW = w;
      let drawH = h;
      if (imgAspect > canvasAspect) {
        drawH = h * scale;
        drawW = drawH * imgAspect;
      } else {
        drawW = w * scale;
        drawH = drawW / imgAspect;
      }
      const dx = (w - drawW) / 2 + panX;
      const dy = (h - drawH) / 2 + panY;

      ctx.drawImage(img, dx, dy, drawW, drawH);
    }

    const vig = ctx.createLinearGradient(0, 0, 0, h);
    vig.addColorStop(0, 'rgba(7, 16, 12, 0.45)');
    vig.addColorStop(0.3, 'rgba(7, 16, 12, 0.05)');
    vig.addColorStop(0.75, 'rgba(7, 16, 12, 0.15)');
    vig.addColorStop(1, 'rgba(7, 16, 12, 0.8)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);
  };

  // Paint on-demand whenever chapter, scrubber, or image load state changes
  useEffect(() => {
    paintCanvasFrame(chapterIdx, elapsed);
  }, [chapterIdx, elapsed, imagesVersion]);

  // Paced timer loop only while actively playing (~20fps for smooth low-CPU motion)
  useEffect(() => {
    if (!isPlaying) return;
    let lastTs = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      const dt = Math.min((now - lastTs) / 1000, 0.2);
      lastTs = now;

      let nextElapsed = stateRef.current.elapsed + dt;
      let nextChapter = stateRef.current.chapterIdx;
      if (nextElapsed >= CHAPTER_DURATION) {
        nextElapsed = 0;
        nextChapter = (nextChapter + 1) % CHAPTER_PHOTOS.length;
        setChapterIdx(nextChapter);
      }
      setElapsed(nextElapsed);
      paintCanvasFrame(nextChapter, nextElapsed);
    }, 50);

    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const toggleFullscreen = async () => {
    const wrapper = playerWrapperRef.current;
    if (!wrapper) return;
    if (!document.fullscreenElement) {
      try {
        await wrapper.requestFullscreen();
        setIsFullscreen(true);
      } catch {
        setIsFullscreen((prev) => !prev);
      }
    } else {
      try {
        await document.exitFullscreen();
      } catch {
        // ignore
      }
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const activeChapter = t.chapters[chapterIdx] ?? t.chapters[0];
  const activePhoto = CHAPTER_PHOTOS[chapterIdx] ?? CHAPTER_PHOTOS[0];

  return (
    <section
      aria-labelledby="video-heading"
      className="py-20 lg:py-28 bg-[#07100C] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs tracking-[0.22em] uppercase text-[#D9B56B] mb-3">
            {t.eyebrow}
          </p>
          <h2
            id="video-heading"
            className="font-editorial text-4xl sm:text-5xl font-semibold text-[#F5F5EF]"
          >
            {t.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#F5F5EF]/75 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Documentary Reel Player */}
          <div
            ref={playerWrapperRef}
            className={`lg:col-span-8 relative rounded-2xl overflow-hidden border border-white/15 bg-[#071B13] flex flex-col justify-between ${
              isFullscreen ? 'fixed inset-0 z-50 rounded-none' : ''
            }`}
          >
            <div className="relative aspect-[16/9] w-full bg-[#07100C]">
              <canvas
                ref={canvasRef}
                width={1280}
                height={720}
                data-testid="documentary-cinema-canvas"
                className="w-full h-full object-cover block"
              />

              {/* Center Play/Pause overlay button when paused */}
              {!isPlaying && (
                <button
                  type="button"
                  onClick={() => setIsPlaying(true)}
                  aria-label={t.play}
                  className="absolute inset-0 flex items-center justify-center bg-black/25 hover:bg-black/15 transition-colors cursor-pointer group"
                >
                  <span className="w-16 h-16 rounded-full bg-[#D9B56B] text-[#07100C] flex items-center justify-center shadow-2xl group-hover:scale-105 transition-transform">
                    <Play className="w-6 h-6 ml-0.5" fill="currentColor" />
                  </span>
                </button>
              )}

              {/* Active Photo Credit */}
              <div className="absolute top-3.5 right-4 bg-[#07100C]/75 rounded-lg px-2.5 py-1 border border-white/10">
                <PhotoCreditBadge credit={activePhoto} compact />
              </div>

              {/* Caption overlay */}
              <div className="pointer-events-none absolute bottom-16 left-5 right-5">
                <p className="font-editorial text-xl sm:text-2xl text-[#F5F5EF]">
                  {activeChapter.title}
                </p>
                <p className="text-xs sm:text-sm text-[#F5F5EF]/80 mt-0.5">
                  {activeChapter.caption}
                </p>
              </div>

              {/* Player Transport Controls */}
              <div className="absolute bottom-0 inset-x-0 bg-[#07100C]/90 border-t border-white/10 px-4 py-3 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  aria-label={isPlaying ? t.pause : t.play}
                  className="p-2 rounded-lg bg-[#D9B56B] text-[#07100C] hover:bg-[#e5c583] transition-colors cursor-pointer shrink-0"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>

                <input
                  type="range"
                  min={0}
                  max={CHAPTER_DURATION}
                  step={0.1}
                  value={elapsed}
                  aria-label="Timeline scrubber"
                  onChange={(e) => setElapsed(Number(e.target.value))}
                  className="flex-1 accent-[#D9B56B] cursor-pointer"
                />

                <span className="text-xs font-mono tabular-nums text-[#F5F5EF]/80 shrink-0">
                  {formatTimecode(elapsed)} / {formatTimecode(CHAPTER_DURATION)}
                </span>

                <button
                  type="button"
                  onClick={toggleSound}
                  aria-label={isMuted ? t.unmute : t.mute}
                  className="p-2 rounded-lg border border-white/15 text-[#F5F5EF] hover:border-[#D9B56B] hover:text-[#D9B56B] transition-colors cursor-pointer shrink-0"
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>

                <button
                  type="button"
                  onClick={toggleFullscreen}
                  aria-label={isFullscreen ? t.exitFullscreen : t.fullscreen}
                  className="p-2 rounded-lg border border-white/15 text-[#F5F5EF] hover:border-[#D9B56B] hover:text-[#D9B56B] transition-colors cursor-pointer shrink-0"
                >
                  {isFullscreen ? (
                    <Minimize2 className="w-4 h-4" />
                  ) : (
                    <Maximize2 className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Documentary Chapters */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <p className="text-xs uppercase tracking-[0.2em] text-[#82966A] mb-1">
              {t.chaptersLabel}
            </p>
            {t.chapters.map((chap, idx) => {
              const active = idx === chapterIdx;
              return (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => {
                    setChapterIdx(idx);
                    setElapsed(0);
                    setIsPlaying(true);
                  }}
                  className={`text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#164B35]/65 border-[#D9B56B]'
                      : 'glass-card-light hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-editorial text-xl font-semibold text-[#F5F5EF]">
                      {chap.title}
                    </span>
                    <span className="text-xs font-mono tabular-nums text-[#D9B56B] shrink-0">
                      {chap.durationLabel}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-[#F5F5EF]/75 leading-relaxed">
                    {chap.caption}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
