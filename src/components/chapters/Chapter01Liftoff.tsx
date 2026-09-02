import React from 'react';
import { motion } from 'framer-motion';
import { Starburst, OrbitalRing } from '../shared/Starburst';
import type { LookItem } from '../../types/lookbook';
import { LookCard } from '../shared/LookCard';
import { ArrowDown, Radio, Sparkles } from 'lucide-react';

interface Chapter01LiftoffProps {
  looks: LookItem[];
  onSelectLook: (look: LookItem) => void;
  onNavigateTo: (sectionId: string) => void;
  onPlayClick?: () => void;
}

export const Chapter01Liftoff: React.FC<Chapter01LiftoffProps> = ({
  looks,
  onSelectLook,
  onNavigateTo,
  onPlayClick,
}) => {
  const liftoffLooks = looks.filter((l) => l.chapter === 'liftoff');

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-between pt-24 sm:pt-28 pb-16 px-4 sm:px-6 md:px-12 text-charcoal overflow-hidden select-none"
    >
      {/* Background Graphic Elements */}
      <div className="absolute -top-24 -right-24 opacity-25 pointer-events-none">
        <OrbitalRing size={480} color="#1A1A1A" />
      </div>
      <div className="absolute top-1/3 -left-20 opacity-20 pointer-events-none">
        <OrbitalRing size={320} color="#1A1A1A" />
      </div>

      {/* Top Edition Meta Tag Line */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-charcoal/20 pb-3 text-xs font-mono tracking-widest uppercase opacity-85">
        <div className="flex items-center gap-3">
          <span className="bg-charcoal text-gold px-2 py-0.5 text-[10px] font-bold">
            CH.01
          </span>
          <span className="font-bold">LIFTOFF · SOLAR PROTOCOL</span>
        </div>
        <div className="hidden md:flex items-center gap-6 text-[10px]">
          <span>LAT 34°03'N · LON 118°14'W</span>
          <span>SOLAR FLUX: 1361 W/m²</span>
          <span className="font-bold text-orangeRed">EDITION: 2026.01</span>
        </div>
      </div>

      {/* Centerpiece: Hero Headline with Color Curtain Mask Reveal */}
      <div className="relative z-10 my-8 sm:my-14 max-w-7xl mx-auto w-full">
        {/* Sub-header badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center gap-2 mb-3 sm:mb-4"
        >
          <div className="w-6 h-[1.5px] bg-charcoal" />
          <span className="text-xs sm:text-sm font-mono tracking-[0.25em] uppercase font-bold text-charcoal/90">
            AUTUMN / WINTER 2026 LOOKBOOK
          </span>
          <Starburst size={20} points={8} color="#E54B2A" speed={15} />
        </motion.div>

        {/* Main Giant Bungee Shade & Syne Headline */}
        <div className="overflow-hidden py-1">
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{
              duration: 1.1,
              ease: [0.16, 1, 0.3, 1],
              delay: 0.3,
            }}
          >
            <h1 className="font-bungee text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] tracking-tight leading-[0.88] text-charcoal drop-shadow-sm uppercase">
              LIFTOFF
            </h1>
          </motion.div>
        </div>

        <div className="overflow-hidden py-1 -mt-1 sm:-mt-3">
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{
              duration: 1.1,
              ease: [0.16, 1, 0.3, 1],
              delay: 0.45,
            }}
            className="flex flex-wrap items-baseline justify-between gap-4"
          >
            <h2 className="font-syne font-black text-3xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tighter uppercase text-charcoal/90">
              SOLARIS TRANSMISSION
            </h2>
            <div className="flex items-center gap-3">
              <Starburst size={48} points={16} color="#1A1A1A" speed={30} />
              <div className="hidden lg:block text-right text-[11px] font-mono leading-tight opacity-75">
                <div>SPECULATIVE COUTURE</div>
                <div className="font-bold">VOL. II · FIRST DISPATCH</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Editorial Subtitle & Lead Paragraph */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="mt-6 sm:mt-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
        >
          <p className="md:col-span-6 text-sm sm:text-base md:text-lg font-editorial italic text-charcoal/90 leading-relaxed">
            "Before the machine ignited, humanity looked upward and translated solar radiation into golden silhouettes. Chapter 01 establishes the foundational energy of the voyage."
          </p>

          <div className="md:col-span-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t md:border-t-0 md:border-l border-charcoal/25 pt-4 md:pt-0 md:pl-6">
            <div className="text-xs font-mono text-charcoal/80 space-y-1">
              <div className="flex items-center gap-2">
                <Radio className="w-3.5 h-3.5 text-orangeRed animate-pulse" />
                <span className="font-bold">BROADCAST SIGNAL ACTIVE</span>
              </div>
              <p className="text-[11px] opacity-75">
                Explore the duality of structured armor and celestial flowing mantles.
              </p>
            </div>

            <button
              onClick={() => {
                onPlayClick?.();
                onNavigateTo('machine-section');
              }}
              className="group relative inline-flex items-center gap-3 bg-charcoal text-cream px-6 py-3 text-xs font-mono tracking-widest uppercase font-bold hover:bg-orangeRed transition-colors duration-300 shadow-xl"
            >
              <span>ENTER CHAPTER 02</span>
              <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Featured Looks Grid for Chapter 01 */}
      <div className="relative z-10 mt-6 sm:mt-10 max-w-7xl mx-auto w-full">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-charcoal/20">
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase font-bold">
            <Sparkles className="w-3.5 h-3.5 text-charcoal" />
            <span>PRIMARY CAMPAIGN VISUALS</span>
          </div>
          <span className="text-[10px] font-mono opacity-70">CLICK ANY CARD TO INSPECT</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
          {liftoffLooks.map((look) => (
            <LookCard
              key={look.id}
              look={look}
              onSelect={onSelectLook}
              onPlayClick={onPlayClick}
              aspectRatio="portrait"
              showExtendedSpecs={true}
            />
          ))}
        </div>
      </div>

      {/* Bottom Scroll Prompt Bar */}
      <div className="relative z-10 mt-12 pt-4 border-t border-charcoal/20 flex items-center justify-between text-[11px] font-mono tracking-widest uppercase opacity-75">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-charcoal" />
          <span>SCROLL DOWN TO TRIGGER CHAPTER 02</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden sm:inline">IGNITION // ORANGE-RED AHEAD</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </div>
      </div>
    </section>
  );
};
