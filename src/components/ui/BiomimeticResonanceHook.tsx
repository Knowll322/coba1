import React, { useState } from 'react';
import type { LookItem } from '../../types/lookbook';
import { Maximize2, ArrowUpRight } from 'lucide-react';
import { Starburst } from '../shared/Starburst';

interface BiomimeticResonanceHookProps {
  look: LookItem;
  onSelectLook: (look: LookItem) => void;
  onPlayClick?: () => void;
}

export const BiomimeticResonanceHook: React.FC<BiomimeticResonanceHookProps> = ({
  look,
  onSelectLook,
  onPlayClick,
}) => {
  const [isHovered, setIsHovered] = useState<boolean>(false);

  return (
    <div className="relative my-8 sm:my-14">
      {/* Ambient Bioluminescent Halo */}
      <div className="absolute -top-20 -left-20 w-80 h-80 bg-magenta/15 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-teal-500/15 rounded-full blur-[90px] pointer-events-none" />

      {/* Main Hydro-Resonance Capsule Container */}
      <div
        onClick={() => {
          onPlayClick?.();
          onSelectLook(look);
        }}
        className="relative bg-[#0b1718]/90 border border-cream/15 rounded-3xl p-5 sm:p-8 md:p-10 shadow-2xl backdrop-blur-xl overflow-hidden transition-all duration-500 hover:border-gold/40 cursor-pointer group"
      >
        {/* Subtle Architectural Corner Accents */}
        <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-gold/50 rounded-tl-lg pointer-events-none" />
        <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-gold/50 rounded-tr-lg pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-gold/50 rounded-bl-lg pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-gold/50 rounded-br-lg pointer-events-none" />

        {/* Ambient Starburst */}
        <div className="absolute top-5 right-7 opacity-20 pointer-events-none">
          <Starburst size={40} points={12} color="#E8C374" speed={30} />
        </div>

        {/* Minimal Top Header Bar */}
        <div className="relative z-10 flex items-center justify-between pb-4 mb-6 border-b border-cream/10 text-xs font-mono">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-magenta animate-pulse" />
            <span className="font-bold tracking-widest text-cream uppercase">
              {look.lookNumber} <span className="text-cream/30">//</span> {look.title}
            </span>
          </div>

          <div className="text-[10px] text-cream/60 tracking-widest uppercase font-mono">
            {look.coordinates}
          </div>
        </div>

        {/* 2-Column Clean Editorial Grid */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* LEFT: Cinematic Fluid Viewport (7 Cols) */}
          <div
            className="lg:col-span-7 relative min-h-[360px] sm:min-h-[440px] md:min-h-[480px] bg-black/80 rounded-2xl overflow-hidden border border-cream/15 shadow-xl flex items-center justify-center group/viewport"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* The 21st.dev Motion Video Render */}
            <video
              src={look.videoUrl}
              poster={look.videoPoster || look.image}
              className="w-full h-full object-contain transition-transform duration-700 ease-out group-hover:scale-105"
              autoPlay
              muted
              loop
              playsInline
            />

            {/* Glowing Liquid Edge Shadow */}
            <div className="absolute inset-0 shadow-[inset_0_0_40px_rgba(11,23,24,0.85)] pointer-events-none" />

            {/* Hover Expand Overlay */}
            <div
              className={`absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center transition-opacity duration-300 pointer-events-none ${
                isHovered ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div className="bg-magenta text-cream px-5 py-2.5 text-xs font-mono font-bold tracking-widest uppercase flex items-center gap-2 shadow-2xl scale-105 border border-white/20">
                <Maximize2 className="w-4 h-4" />
                <span>EXPAND ARCHIVE</span>
              </div>
            </div>

            {/* Bottom Meta Bar */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between bg-charcoal/85 backdrop-blur-md px-3.5 py-1.5 text-[9px] font-mono tracking-widest border border-cream/15 text-cream/80">
              <span className="text-gold font-bold">{look.specs.edition}</span>
              <span className="flex items-center gap-1 text-cream/60">
                <span>CLICK TO VIEW</span>
                <ArrowUpRight className="w-3 h-3 text-gold" />
              </span>
            </div>
          </div>

          {/* RIGHT: Pure Elegant Editorial Identity (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-5">
            <div>
              {/* Title */}
              <h3 className="font-syne font-black text-3xl sm:text-5xl uppercase tracking-tight text-cream leading-tight">
                {look.title}
              </h3>

              <p className="text-xs font-mono text-magenta mt-1.5 uppercase tracking-wider font-semibold">
                {look.subtitle}
              </p>

              {/* Poetic Narrative Quote */}
              <p className="mt-4 text-sm sm:text-base font-editorial italic text-cream/90 leading-relaxed border-l-2 border-gold/60 pl-4 py-1">
                "{look.editorialText}"
              </p>
            </div>

            {/* Clean subtle hint */}
            <div className="pt-2 flex items-center gap-2 text-xs font-mono text-cream/50 group-hover:text-gold transition-colors uppercase tracking-widest">
              <span>EXPLORE FULL ATELIER ARCHIVE</span>
              <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
