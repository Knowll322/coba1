import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { LookItem } from '../../types/lookbook';
import { LookCard } from '../shared/LookCard';
import { useCursor } from '../../hooks/useCursor';
import { Starburst, OrbitalRing } from '../shared/Starburst';
import { ArrowRight, Cpu, Layers } from 'lucide-react';

interface Chapter02TheMachineProps {
  looks: LookItem[];
  onSelectLook: (look: LookItem) => void;
  onPlayClick?: () => void;
}

export const Chapter02TheMachine: React.FC<Chapter02TheMachineProps> = ({
  looks,
  onSelectLook,
  onPlayClick,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { setCursor, resetCursor } = useCursor();

  const machineLooks = looks.filter((l) => l.chapter === 'machine');

  // Horizontal scroll transform based on vertical scroll through the 300vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Transform vertical progress (0 -> 1) to horizontal movement
  const x = useTransform(scrollYProgress, [0, 1], ['2%', '-65%']);

  return (
    <section
      id="machine-section"
      ref={containerRef}
      className="relative h-[280vh] w-full text-cream bg-orangeRed"
    >
      {/* Sticky Viewport Container */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-between overflow-hidden px-4 sm:px-8 md:px-12 py-16 sm:py-20 select-none">
        {/* Background Subtle Machinery Vectors */}
        <div className="absolute top-1/4 -right-16 opacity-15 pointer-events-none">
          <OrbitalRing size={600} color="#FAF6EE" />
        </div>
        <div className="absolute bottom-10 left-10 opacity-15 pointer-events-none">
          <Starburst size={260} points={24} color="#FAF6EE" speed={50} />
        </div>

        {/* Section Header Top Bar */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-cream/20 pb-3 text-xs font-mono tracking-widest uppercase">
          <div className="flex items-center gap-3">
            <span className="bg-cream text-orangeRed px-2 py-0.5 text-[10px] font-bold">
              CH.02
            </span>
            <span className="font-bold text-cream">THE MACHINE · BRUTALIST RUNWAY</span>
          </div>

          <div className="flex items-center gap-4 text-[10px] text-cream/80">
            <div className="flex items-center gap-1">
              <Cpu className="w-3.5 h-3.5" />
              <span>TECTONIC TAILORING</span>
            </div>
            <span className="hidden sm:inline">● HORIZONTAL RUNWAY TIMELINE</span>
          </div>
        </div>

        {/* Headline & Narrative Banner */}
        <div className="relative z-10 my-auto flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-xs font-mono tracking-[0.2em] text-cream/80 uppercase font-bold">
              STRUCTURAL ARMATURES // SILHOUETTES
            </span>
            <Starburst size={24} points={12} color="#F2C238" speed={20} />
          </div>
          
          <h2 className="font-syne font-black text-3xl sm:text-5xl md:text-6xl tracking-tight uppercase text-cream leading-none">
            ENGINEERED PROPORTIONS
          </h2>
          <p className="font-mono text-xs sm:text-sm text-cream/85 max-w-2xl mt-2">
            Scroll down to advance the runway horizontally. Razor-sharp pagoda shoulders, industrial Nomex interlinings, and vulcanized seams.
          </p>

          {/* Horizontal Drag & Scroll Track */}
          <div
            onMouseEnter={() => setCursor('drag', 'DRAG RUNWAY')}
            onMouseLeave={resetCursor}
            className="mt-6 sm:mt-8 w-full overflow-visible cursor-grab active:cursor-grabbing py-2"
          >
            <motion.div style={{ x }} className="flex gap-6 sm:gap-8 items-stretch w-max pr-24">
              {/* Introduction Editorial Billboard */}
              <div className="w-[280px] sm:w-[360px] flex flex-col justify-between bg-charcoal/40 border border-cream/25 p-6 backdrop-blur-md">
                <div>
                  <div className="text-[10px] font-mono tracking-widest text-gold uppercase mb-2">
                    EXOSKELETON STUDY
                  </div>
                  <h3 className="font-syne font-extrabold text-xl sm:text-2xl uppercase leading-tight text-cream">
                    BRUTALIST TAILORING
                  </h3>
                  <p className="mt-4 text-xs font-editorial italic text-cream/90 leading-relaxed">
                    "Clothing conceived not as mere drape, but as protective engineering. The body becomes an engine housing."
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-cream/20 flex items-center justify-between text-[10px] font-mono text-cream/70">
                  <div className="flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5 text-gold" />
                    <span>3 UNIQUE LOOKS</span>
                  </div>
                  <div className="flex items-center gap-1 text-gold font-bold">
                    <span>ADVANCE</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              </div>

              {/* Look Cards for Chapter 02 */}
              {machineLooks.map((look) => (
                <div key={look.id} className="w-[300px] sm:w-[380px] flex-shrink-0">
                  <LookCard
                    look={look}
                    onSelect={onSelectLook}
                    onPlayClick={onPlayClick}
                    aspectRatio="tall"
                    showExtendedSpecs={true}
                  />
                </div>
              ))}

              {/* Outro Transition Card */}
              <div className="w-[260px] sm:w-[320px] flex flex-col justify-center items-center text-center bg-charcoal/50 border border-cream/25 p-6 backdrop-blur-md">
                <Starburst size={48} points={16} color="#FAF6EE" speed={25} />
                <h4 className="font-syne font-black text-lg sm:text-xl uppercase mt-4 text-cream">
                  APPROACHING DEEP CURRENT
                </h4>
                <p className="text-[11px] font-mono text-cream/75 mt-2">
                  Prepare for fluid biomass silhouettes and abyssal teal gradients.
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Progress Bar & Navigation Prompt */}
        <div className="relative z-10 flex items-center justify-between border-t border-cream/20 pt-3 text-[11px] font-mono tracking-widest uppercase">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-cream animate-pulse" />
            <span>HORIZONTAL SCROLL SYNCHRONIZED</span>
          </div>

          <div className="flex items-center gap-4 text-cream/80">
            <span className="hidden sm:inline">CH.03 DEEP CURRENT IMMINENT</span>
            <span>02 / 04</span>
          </div>
        </div>
      </div>
    </section>
  );
};
