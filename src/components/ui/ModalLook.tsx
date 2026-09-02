import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { LookItem } from '../../types/lookbook';
import { X, ChevronLeft, ChevronRight, Compass } from 'lucide-react';
import { Starburst } from '../shared/Starburst';

interface ModalLookProps {
  look: LookItem | null;
  allLooks: LookItem[];
  onClose: () => void;
  onSelectLook: (look: LookItem) => void;
  onPlaySweep?: (type: 'open' | 'close' | 'chapter') => void;
  onPlayClick?: () => void;
}

export const ModalLook: React.FC<ModalLookProps> = ({
  look,
  allLooks,
  onClose,
  onSelectLook,
  onPlaySweep,
  onPlayClick,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!look) return;
      if (e.key === 'Escape') {
        onPlaySweep?.('close');
        onClose();
      } else if (e.key === 'ArrowRight') {
        const currentIndex = allLooks.findIndex((l) => l.id === look.id);
        const nextIndex = (currentIndex + 1) % allLooks.length;
        onPlayClick?.();
        onSelectLook(allLooks[nextIndex]);
      } else if (e.key === 'ArrowLeft') {
        const currentIndex = allLooks.findIndex((l) => l.id === look.id);
        const prevIndex = (currentIndex - 1 + allLooks.length) % allLooks.length;
        onPlayClick?.();
        onSelectLook(allLooks[prevIndex]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [look, allLooks, onClose, onSelectLook, onPlaySweep, onPlayClick]);

  if (!look) return null;

  const currentIndex = allLooks.findIndex((l) => l.id === look.id);
  const handlePrev = () => {
    const prev = (currentIndex - 1 + allLooks.length) % allLooks.length;
    onPlayClick?.();
    onSelectLook(allLooks[prev]);
  };
  const handleNext = () => {
    const next = (currentIndex + 1) % allLooks.length;
    onPlayClick?.();
    onSelectLook(allLooks[next]);
  };

  const hasVideo = Boolean(look.videoUrl);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[1000] flex items-center justify-center p-3 sm:p-6 md:p-8 overflow-y-auto bg-charcoal/95 backdrop-blur-2xl">
        {/* Backdrop click */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            onPlaySweep?.('close');
            onClose();
          }}
          className="absolute inset-0 cursor-pointer"
        />

        {/* Clean Luxury Atelier Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-5xl bg-[#131313] border border-cream/15 text-cream shadow-2xl overflow-hidden my-auto flex flex-col max-h-[92vh]"
        >
          {/* Clean Top Header Bar */}
          <div className="flex items-center justify-between px-4 sm:px-8 py-3.5 border-b border-cream/10 bg-[#161616]">
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              <span className="text-xs font-mono tracking-widest uppercase font-semibold text-cream/90">
                ARCHIVE SPECIFICATION <span className="text-cream/40">//</span> {look.lookNumber}
              </span>
            </div>

            {/* Top Right: Clean Close Button Only */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  onPlaySweep?.('close');
                  onClose();
                }}
                className="text-xs font-mono tracking-widest uppercase text-cream/60 hover:text-cream transition-colors flex items-center gap-1.5 px-2 py-1 hover:bg-cream/10"
                aria-label="Close"
              >
                <span>CLOSE</span>
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 2-Column Clean Editorial Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 overflow-y-auto flex-grow">
            {/* Left Column: Photo or Looping Video */}
            <div className="md:col-span-6 relative bg-black/50 min-h-[380px] md:min-h-[540px] flex items-center justify-center p-4 sm:p-6 overflow-hidden border-b md:border-b-0 md:border-r border-cream/10">
              {hasVideo ? (
                <div className="w-full h-[460px] md:h-[540px] relative overflow-hidden rounded bg-black flex items-center justify-center">
                  <video
                    src={look.videoUrl}
                    poster={look.videoPoster || look.image}
                    className="w-full h-full object-contain"
                    autoPlay
                    muted
                    loop
                    playsInline
                  />
                  <div className="absolute top-3 left-3 bg-charcoal/85 backdrop-blur-md px-2.5 py-1 text-[8px] font-mono tracking-widest text-magenta uppercase border border-magenta/40">
                    21ST.DEV // OFFICIAL MOTION RENDER
                  </div>
                </div>
              ) : (
                <motion.img
                  key={look.id}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  src={look.highResImage || look.image}
                  alt={look.title}
                  className={`w-full h-full max-h-[580px] object-cover object-center ${look.duotoneClass}`}
                />
              )}

              {/* Minimal floating Starburst accent for photo */}
              {!hasVideo && (
                <div className="absolute top-6 right-6 opacity-60 pointer-events-none">
                  <Starburst size={32} points={12} color="#FAF6EE" speed={25} />
                </div>
              )}

              {/* Bottom Stamp */}
              <div className="absolute bottom-5 left-5 bg-charcoal/85 backdrop-blur-md px-3 py-1 text-[8px] font-mono tracking-widest uppercase text-cream/70 border border-cream/15">
                {look.year} · {look.specs.edition}
              </div>
            </div>

            {/* Right Column: Full Complete Information with Clean Typography */}
            <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6 bg-[#131313] overflow-y-auto">
              <div className="space-y-5">
                {/* Coordinates & Look Header */}
                <div>
                  <div className="flex items-center gap-2 text-[10px] font-mono text-gold tracking-widest uppercase mb-1">
                    <Compass className="w-3 h-3" />
                    <span>{look.coordinates}</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-syne font-bold uppercase tracking-tight text-cream leading-tight">
                    {look.title}
                  </h2>

                  <p className="text-xs font-mono text-cream/60 mt-1 uppercase tracking-wider">
                    {look.subtitle}
                  </p>
                </div>

                {/* Editorial Narrative Text */}
                <p className="text-sm font-editorial italic text-cream/85 leading-relaxed border-l-2 border-gold/60 pl-3.5 py-0.5">
                  "{look.editorialText}"
                </p>

                {/* All Specifications Clean Grid */}
                <div className="pt-2 border-t border-cream/10 space-y-2">
                  <div className="text-[9px] font-mono tracking-[0.2em] text-cream/40 uppercase font-bold">
                    SPECIFICATIONS
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs font-mono">
                    <div className="py-1 border-b border-cream/5">
                      <span className="text-[9px] text-cream/40 uppercase block tracking-wider">FABRIC</span>
                      <span className="text-cream font-medium text-[11px] block leading-snug">{look.fabric}</span>
                    </div>

                    <div className="py-1 border-b border-cream/5">
                      <span className="text-[9px] text-cream/40 uppercase block tracking-wider">SILHOUETTE</span>
                      <span className="text-cream font-medium text-[11px] block leading-snug">{look.silhouetteType}</span>
                    </div>

                    <div className="py-1 border-b border-cream/5">
                      <span className="text-[9px] text-cream/40 uppercase block tracking-wider">WEIGHT</span>
                      <span className="text-cream font-medium text-[11px] block leading-snug">{look.specs.weight}</span>
                    </div>

                    <div className="py-1 border-b border-cream/5">
                      <span className="text-[9px] text-cream/40 uppercase block tracking-wider">CLIMATE INDEX</span>
                      <span className="text-cream font-medium text-[11px] block leading-snug">{look.specs.temperatureIndex}</span>
                    </div>

                    <div className="py-1 border-b border-cream/5">
                      <span className="text-[9px] text-cream/40 uppercase block tracking-wider">STRUCTURAL GRADE</span>
                      <span className="text-cream font-medium text-[11px] block leading-snug">{look.specs.structureRating}</span>
                    </div>

                    <div className="py-1 border-b border-cream/5">
                      <span className="text-[9px] text-gold uppercase block tracking-wider font-bold">EDITION</span>
                      <span className="text-gold font-medium text-[11px] block leading-snug">{look.specs.edition}</span>
                    </div>
                  </div>
                </div>

                {/* Construction Highlights */}
                <div className="pt-2 border-t border-cream/10 space-y-2">
                  <div className="text-[9px] font-mono tracking-[0.2em] text-cream/40 uppercase font-bold">
                    CONSTRUCTION HIGHLIGHTS
                  </div>

                  <ul className="space-y-1 text-[11px] font-mono text-cream/75">
                    {look.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-gold font-bold">0{idx + 1}.</span>
                        <span className="leading-snug">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom Look Switcher Controls */}
              <div className="pt-4 border-t border-cream/10 flex items-center justify-between">
                <span className="text-xs font-mono text-cream/50 tracking-widest uppercase">
                  LOOK <span className="text-gold font-bold">{currentIndex + 1}</span> / {allLooks.length}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrev}
                    className="px-3 py-1 border border-cream/20 hover:border-gold hover:text-gold transition-colors text-xs font-mono tracking-wider uppercase flex items-center gap-1"
                    aria-label="Previous Look"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>PREV</span>
                  </button>
                  <button
                    onClick={handleNext}
                    className="px-3 py-1 border border-cream/20 hover:border-gold hover:text-gold transition-colors text-xs font-mono tracking-wider uppercase flex items-center gap-1"
                  >
                    <span>NEXT</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
