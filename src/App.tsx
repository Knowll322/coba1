import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { LOOKS_DATA } from './data/lookbookData';
import type { LookItem, ChapterId } from './types/lookbook';
import { useSoundEffects } from './hooks/useSoundEffects';
import { CursorProvider } from './hooks/useCursor';
import { CustomCursor } from './components/ui/CustomCursor';
import { Navbar } from './components/navigation/Navbar';
import { ModalLook } from './components/ui/ModalLook';
import { Chapter01Liftoff } from './components/chapters/Chapter01Liftoff';
import { Chapter02TheMachine } from './components/chapters/Chapter02TheMachine';
import { Chapter03DeepCurrent } from './components/chapters/Chapter03DeepCurrent';
import { Chapter04Transmission } from './components/chapters/Chapter04Transmission';

export function App() {
  const [selectedLook, setSelectedLook] = useState<LookItem | null>(null);
  const [activeChapter, setActiveChapter] = useState<ChapterId>('liftoff');

  const { isMuted, toggleMute, playClick, playSweep } = useSoundEffects();

  // Scroll Progress across entire page for dynamic background color morphing
  const { scrollYProgress } = useScroll();

  // Background Color transitions smoothly: Gold (#F2C238) -> OrangeRed (#E54B2A) -> DeepTeal (#1F7275) -> Charcoal (#1A1A1A)
  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.22, 0.58, 0.88],
    ['#F2C238', '#E54B2A', '#1F7275', '#1A1A1A']
  );

  // Determine active chapter based on scroll position
  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      if (latest < 0.22) {
        setActiveChapter('liftoff');
      } else if (latest < 0.58) {
        setActiveChapter('machine');
      } else if (latest < 0.88) {
        setActiveChapter('current');
      } else {
        setActiveChapter('transmission');
      }
    });
  }, [scrollYProgress]);

  const handleSelectLook = (look: LookItem) => {
    playSweep('open');
    setSelectedLook(look);
  };

  const handleNavigateTo = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <CursorProvider>
      {/* Dynamic Background Container with Framer Motion Color Morphing */}
      <motion.div
        style={{ backgroundColor }}
        className="relative min-h-screen w-full transition-colors duration-200"
      >
        {/* Film grain and noise overlay */}
        <div className="noise-overlay" />
        <div className="fixed inset-0 scanlines pointer-events-none z-40 opacity-30" />

        {/* Interactive Custom Cursor */}
        <CustomCursor />

        {/* Editorial Top Navigation */}
        <Navbar
          activeChapter={activeChapter}
          isMuted={isMuted}
          onToggleSound={toggleMute}
          onNavigateTo={handleNavigateTo}
          onPlayClick={playClick}
        />

        {/* Main Lookbook Chapters Flow */}
        <main className="relative z-10">
          {/* Chapter 01: LIFTOFF (Solar Gold) */}
          <Chapter01Liftoff
            looks={LOOKS_DATA}
            onSelectLook={handleSelectLook}
            onNavigateTo={handleNavigateTo}
            onPlayClick={playClick}
          />

          {/* Chapter 02: THE MACHINE (Orange-Red Horizontal Runway) */}
          <Chapter02TheMachine
            looks={LOOKS_DATA}
            onSelectLook={handleSelectLook}
            onPlayClick={playClick}
          />

          {/* Chapter 03: DEEP CURRENT (Oceanic Teal Staggered Spread) */}
          <Chapter03DeepCurrent
            looks={LOOKS_DATA}
            onSelectLook={handleSelectLook}
            onPlayClick={playClick}
          />

          {/* Chapter 04: TRANSMISSION (Cosmic Charcoal Manifesto & Frequency Terminal) */}
          <Chapter04Transmission
            onPlayClick={playClick}
            onPlaySweep={playSweep}
          />
        </main>

        {/* Fullscreen Look Inspector Modal */}
        <ModalLook
          look={selectedLook}
          allLooks={LOOKS_DATA}
          onClose={() => setSelectedLook(null)}
          onSelectLook={handleSelectLook}
          onPlaySweep={playSweep}
          onPlayClick={playClick}
        />
      </motion.div>
    </CursorProvider>
  );
}

export default App;
