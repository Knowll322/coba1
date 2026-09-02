import React from 'react';
import { motion } from 'framer-motion';
import type { LookItem } from '../../types/lookbook';
import { useCursor } from '../../hooks/useCursor';
import { Eye, ArrowUpRight, Sparkles } from 'lucide-react';

interface LookCardProps {
  look: LookItem;
  onSelect: (look: LookItem) => void;
  onPlayClick?: () => void;
  aspectRatio?: 'tall' | 'square' | 'portrait';
  showExtendedSpecs?: boolean;
}

export const LookCard: React.FC<LookCardProps> = ({
  look,
  onSelect,
  onPlayClick,
  aspectRatio = 'tall',
}) => {
  const { setCursor, resetCursor } = useCursor();

  const aspectClass =
    aspectRatio === 'tall'
      ? 'aspect-[3/4.2]'
      : aspectRatio === 'portrait'
      ? 'aspect-[3/4]'
      : 'aspect-[4/5]';

  const hasVideo = Boolean(look.videoUrl);

  return (
    <motion.div
      onClick={() => {
        onPlayClick?.();
        onSelect(look);
      }}
      onMouseEnter={() => {
        onPlayClick?.();
        setCursor('view', 'VIEW');
      }}
      onMouseLeave={resetCursor}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col bg-charcoal/20 border border-current/15 p-3.5 backdrop-blur-sm cursor-pointer overflow-hidden transition-all duration-300 hover:border-current/50 hover:shadow-xl"
    >
      {/* Editorial Card Top Bar */}
      <div className="flex items-center justify-between border-b border-current/15 pb-2 mb-2.5 text-[11px] font-mono tracking-wider opacity-75">
        <div className="flex items-center gap-1.5 font-bold">
          {hasVideo && <span className="w-1.5 h-1.5 rounded-full bg-orangeRed animate-ping" />}
          <span>{look.lookNumber}</span>
        </div>
        <div className="flex items-center gap-2">
          {hasVideo && (
            <span className="text-[8px] uppercase tracking-widest px-1.5 py-0.5 border border-orangeRed/40 text-orangeRed font-bold bg-orangeRed/10">
              VIGNETTE BLOOM
            </span>
          )}
          <span className="text-[9px] uppercase tracking-widest opacity-80">{look.year}</span>
        </div>
      </div>

      {/* Media Container: Video if present, else Image */}
      <div className={`relative w-full ${aspectClass} overflow-hidden bg-black/40`}>
        {hasVideo ? (
          <div className="w-full h-full relative overflow-hidden">
            <video
              src={look.videoUrl}
              poster={look.videoPoster || look.image}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />
            {/* Live Indicator Overlay */}
            <div className="absolute top-2.5 left-2.5 bg-charcoal/85 backdrop-blur-md px-2 py-0.5 text-[8px] font-mono tracking-widest uppercase text-gold border border-gold/30 flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5" />
              <span>21ST.DEV ANIMATED</span>
            </div>
          </div>
        ) : (
          <motion.img
            src={look.image}
            alt={look.title}
            loading="lazy"
            className={`w-full h-full object-cover object-center transition-all duration-500 ease-out group-hover:scale-105 ${look.duotoneClass}`}
          />
        )}

        {/* Subtle Bottom Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none" />

        {/* Inspect Indicator Badge on Hover */}
        <div className="absolute bottom-3 right-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 flex items-center gap-1 bg-cream text-charcoal px-2.5 py-1 text-[10px] font-mono font-bold tracking-widest uppercase shadow-md">
          <Eye className="w-3 h-3" />
          <span>VIEW</span>
          <ArrowUpRight className="w-3 h-3" />
        </div>
      </div>

      {/* Editorial Details Bottom Area */}
      <div className="mt-3 flex flex-col justify-between flex-grow">
        <div>
          <h3 className="font-syne font-bold text-base tracking-tight uppercase leading-snug group-hover:text-gold transition-colors duration-200">
            {look.title}
          </h3>
        </div>

        {/* Minimal Material note */}
        <div className="mt-2.5 pt-2 border-t border-current/15 flex items-center justify-between text-[10px] font-mono opacity-70">
          <span className="uppercase text-[9px] tracking-wider opacity-60">MATERIAL</span>
          <span className="truncate max-w-[180px] text-right font-medium">{look.fabric.split('&')[0]}</span>
        </div>
      </div>
    </motion.div>
  );
};
