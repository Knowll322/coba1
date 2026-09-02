import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { Starburst } from '../shared/Starburst';

interface NavbarProps {
  activeChapter: string;
  isMuted: boolean;
  onToggleSound: () => void;
  onNavigateTo: (sectionId: string) => void;
  onPlayClick?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeChapter,
  isMuted,
  onToggleSound,
  onNavigateTo,
  onPlayClick,
}) => {
  const [time, setTime] = useState<string>('');
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-US', {
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }) + ' UTC'
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getChapterName = () => {
    switch (activeChapter) {
      case 'liftoff':
        return 'CH.01 // LIFTOFF';
      case 'machine':
        return 'CH.02 // THE MACHINE';
      case 'current':
        return 'CH.03 // DEEP CURRENT';
      case 'transmission':
        return 'CH.04 // TRANSMISSION';
      default:
        return 'CH.01 // LIFTOFF';
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-[800] transition-all duration-500 ${
        isScrolled
          ? 'bg-charcoal/85 backdrop-blur-md border-b border-cream/15 py-3'
          : 'bg-gradient-to-b from-charcoal/70 via-charcoal/30 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 flex items-center justify-between">
        {/* Left: Brand Identity & Chapter Indicator */}
        <div className="flex items-center gap-4 sm:gap-6">
          <button
            onClick={() => {
              onPlayClick?.();
              onNavigateTo('hero');
            }}
            className="flex items-center gap-2 group text-left"
          >
            <Starburst size={22} points={8} color="#FAF6EE" speed={20} />
            <div className="flex flex-col">
              <span className="font-syne font-extrabold text-sm sm:text-base tracking-tighter text-cream group-hover:text-gold transition-colors">
                ECO II
              </span>
              <span className="text-[8px] font-mono tracking-widest uppercase text-cream/60">
                LOOKBOOK // 2026
              </span>
            </div>
          </button>

          {/* Active Chapter Live Tag */}
          <div className="hidden sm:flex items-center gap-2 border-l border-cream/20 pl-4 py-1">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-ping" />
            <span className="text-[10px] font-mono tracking-widest text-gold uppercase font-bold">
              {getChapterName()}
            </span>
          </div>
        </div>

        {/* Center: Minimal Navigation Links (Lookbook · Story · Contact · ASCII Studio) */}
        <nav className="flex items-center gap-4 sm:gap-7 font-mono text-xs tracking-widest uppercase font-semibold">
          <button
            onClick={() => {
              onPlayClick?.();
              onNavigateTo('machine-section');
            }}
            className="text-cream/80 hover:text-gold transition-colors relative py-1"
          >
            <span>Lookbook</span>
          </button>

          <button
            onClick={() => {
              onPlayClick?.();
              onNavigateTo('story-section');
            }}
            className="text-cream/80 hover:text-gold transition-colors relative py-1"
          >
            <span>Story</span>
          </button>

          <button
            onClick={() => {
              onPlayClick?.();
              onNavigateTo('transmission-section');
            }}
            className="text-cream/80 hover:text-gold transition-colors relative py-1"
          >
            <span>Contact</span>
          </button>
        </nav>

        {/* Right: Audio Synthesis Control & System Time */}
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="hidden md:flex flex-col items-end text-[9px] font-mono text-cream/60">
            <span className="text-cream font-bold">{time}</span>
            <span className="tracking-tighter text-[8px] opacity-70">ORBITAL BEACON</span>
          </div>

          <button
            onClick={() => {
              onToggleSound();
            }}
            title={isMuted ? 'Activate Atmospheric Audio' : 'Mute Atmospheric Audio'}
            className={`p-2 border transition-all duration-300 flex items-center gap-1.5 text-xs font-mono rounded-none ${
              !isMuted
                ? 'border-gold text-gold bg-gold/10 shadow-lg shadow-gold/20'
                : 'border-cream/30 text-cream/70 hover:border-cream hover:text-cream'
            }`}
          >
            {!isMuted ? (
              <>
                <Volume2 className="w-3.5 h-3.5 animate-pulse" />
                <span className="hidden sm:inline text-[9px] tracking-widest uppercase font-bold">AUDIO ON</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5" />
                <span className="hidden sm:inline text-[9px] tracking-widest uppercase">SOUND OFF</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
