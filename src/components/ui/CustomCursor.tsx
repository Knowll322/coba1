import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useCursor } from '../../hooks/useCursor';

export const CustomCursor: React.FC = () => {
  const { cursorMode, cursorLabel } = useCursor();
  const [isVisible, setIsVisible] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth springs for magnetic lag
  const springX = useSpring(mouseX, { stiffness: 450, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 450, damping: 30 });

  const dotSpringX = useSpring(mouseX, { stiffness: 900, damping: 40 });
  const dotSpringY = useSpring(mouseY, { stiffness: 900, damping: 40 });

  useEffect(() => {
    // Check if device is touch only
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouch(true);
      return;
    }

    document.body.classList.add('custom-cursor-active');

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [mouseX, mouseY, isVisible]);

  if (isTouch || !isVisible) return null;

  const isExpanded = cursorMode === 'view' || cursorMode === 'drag' || cursorMode === 'expand';

  return (
    <>
      {/* Central precise dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-cream rounded-full pointer-events-none z-[10000] mix-blend-difference"
        style={{
          x: dotSpringX,
          y: dotSpringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />

      {/* Dynamic Magnetic Outer Ring */}
      <motion.div
        className={`fixed top-0 left-0 rounded-full pointer-events-none z-[9999] flex items-center justify-center transition-colors duration-200 ${
          cursorMode === 'view'
            ? 'bg-charcoal text-gold border border-gold shadow-2xl shadow-gold/20'
            : cursorMode === 'drag'
            ? 'bg-orangeRed text-cream border border-cream shadow-xl'
            : cursorMode === 'expand'
            ? 'bg-magenta text-cream border border-cream'
            : 'border border-cream/50 bg-transparent'
        }`}
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isExpanded ? 84 : 32,
          height: isExpanded ? 84 : 32,
          scale: isExpanded ? 1 : cursorMode === 'link' ? 1.5 : 1,
        }}
        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
      >
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="text-[10px] font-mono tracking-widest font-bold uppercase text-center px-1 leading-tight flex flex-col items-center justify-center"
          >
            <span>{cursorLabel || (cursorMode === 'view' ? 'VIEW' : cursorMode === 'drag' ? 'DRAG ↔' : 'INSPECT')}</span>
            <span className="text-[7px] tracking-tighter opacity-70 mt-0.5">● ECO II</span>
          </motion.div>
        )}
      </motion.div>
    </>
  );
};
