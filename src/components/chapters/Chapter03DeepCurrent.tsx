import React from 'react';
import type { LookItem } from '../../types/lookbook';
import { LookCard } from '../shared/LookCard';
import { BiomimeticResonanceHook } from '../ui/BiomimeticResonanceHook';
import { Starburst, OrbitalRing } from '../shared/Starburst';
import { Waves, Sparkles, Droplets } from 'lucide-react';

interface Chapter03DeepCurrentProps {
  looks: LookItem[];
  onSelectLook: (look: LookItem) => void;
  onPlayClick?: () => void;
}

export const Chapter03DeepCurrent: React.FC<Chapter03DeepCurrentProps> = ({
  looks,
  onSelectLook,
  onPlayClick,
}) => {
  const currentLooks = looks.filter((l) => l.chapter === 'current');
  const look06 = currentLooks[0]; // Look 06: THE SIREN ROBE
  const otherLooks = currentLooks.slice(1); // Look 07 & 08

  return (
    <section
      id="current-section"
      className="relative min-h-screen w-full bg-deepTeal text-cream py-20 sm:py-28 px-4 sm:px-6 md:px-12 select-none overflow-hidden"
    >
      {/* Background Graphic Rings & Waves */}
      <div className="absolute top-10 -left-32 opacity-15 pointer-events-none">
        <OrbitalRing size={600} color="#FAF6EE" />
      </div>
      <div className="absolute bottom-20 -right-20 opacity-20 pointer-events-none">
        <Starburst size={380} points={20} color="#E63988" speed={45} />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Chapter Header Banner */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-cream/20 pb-3 text-xs font-mono tracking-widest uppercase">
          <div className="flex items-center gap-3">
            <span className="bg-magenta text-cream px-2.5 py-0.5 text-[10px] font-bold">
              CH.03
            </span>
            <span className="font-bold text-cream">DEEP CURRENT · HYDRO-DYNAMICS</span>
          </div>

          <div className="flex items-center gap-4 text-[10px] text-cream/70 font-mono">
            <span className="hidden sm:inline">BIOMIMETIC ARCHIVE</span>
            <span>DEPTH: -6800M // HADAL DRIFT</span>
          </div>
        </div>

        {/* Headline and Asymmetric Editorial Introduction */}
        <div className="my-10 sm:my-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2 mb-3">
              <Waves className="w-4 h-4 text-magenta animate-pulse" />
              <span className="text-xs font-mono tracking-[0.2em] uppercase font-bold text-magenta">
                BIOMIMETIC SILHOUETTE DYNAMICS
              </span>
            </div>

            <h2 className="font-syne font-black text-4xl sm:text-6xl md:text-7xl uppercase tracking-tight leading-none text-cream">
              FLUID RESONANCE
            </h2>

            <p className="mt-4 text-base sm:text-lg font-editorial italic text-cream/90 max-w-2xl leading-relaxed">
              "When the rigid machine plunges into the abyss, pressure transforms armor into cascading silk. Weightless organzas respond to every underwater pressure wave."
            </p>
          </div>

          <div className="lg:col-span-4 bg-charcoal/30 border border-cream/15 p-6 backdrop-blur-md">
            <div className="flex items-center justify-between text-[10px] font-mono text-cream/60 pb-2 border-b border-cream/10">
              <span>MEMBRANE ARCHIVE</span>
              <span className="text-gold font-bold">VOL. III</span>
            </div>
            <p className="mt-3 text-xs font-mono text-cream/80 leading-relaxed">
              Featuring 14-meter continuous bias-cut Habotai silks, hydrochromic reactive pigments, and fluid biomimetic drape.
            </p>
            <div className="mt-4 flex items-center justify-between text-[10px] font-mono text-cream/60 uppercase">
              <span className="flex items-center gap-1 text-gold">
                <Sparkles className="w-3 h-3" />
                <span>3 SILHOUETTES</span>
              </span>
              <span>ATELIER NUMBERED</span>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* HAUTE-COUTURE BIOMIMETIC RESONANCE HOOK: LOOK 06 CENTERPIECE */}
        {/* ========================================================================= */}
        {look06 && (
          <BiomimeticResonanceHook
            look={look06}
            onSelectLook={onSelectLook}
            onPlayClick={onPlayClick}
          />
        )}

        {/* Secondary Looks Grid (Look 07 & Look 08) */}
        <div className="mt-12 pt-8 border-t border-cream/20">
          <div className="flex items-center justify-between mb-6 pb-2 border-b border-cream/15 text-xs font-mono tracking-widest uppercase">
            <div className="flex items-center gap-2 text-cream/80 font-bold">
              <Droplets className="w-3.5 h-3.5 text-magenta" />
              <span>COMPANION BIOMIMETIC SILHOUETTES</span>
            </div>
            <span className="text-[10px] text-cream/50">LOOKS 07 & 08</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {otherLooks.map((look) => (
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

        {/* Bottom Section Sign-off */}
        <div className="mt-20 pt-6 border-t border-cream/20 flex flex-wrap items-center justify-between gap-4 text-xs font-mono tracking-widest uppercase">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-magenta" />
            <span>CHAPTER 03 COMPLETE</span>
          </div>

          <div className="flex items-center gap-2 text-cream/70">
            <span>TRANSITIONING TO CHAPTER 04 // TRANSMISSION</span>
            <Starburst size={20} points={8} color="#E63988" speed={15} />
          </div>
        </div>
      </div>
    </section>
  );
};
