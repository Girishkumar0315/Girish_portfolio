import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';

interface LaunchingAnimationProps {
  onOpeningStart?: () => void;
  onComplete: () => void;
}

const COLUMNS = [0, 1, 2, 3, 4];

export const LaunchingAnimation: React.FC<LaunchingAnimationProps> = ({
  onOpeningStart,
  onComplete,
}) => {
  const [isOpening, setIsOpening] = useState(false);
  const completedRef = useRef(false);

  const openAperture = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setIsOpening(true);
    onOpeningStart?.();

    // Unmount cleanly only after the outermost black-glass blades finish clearing
    setTimeout(() => {
      onComplete();
    }, 1180);
  }, [onComplete, onOpeningStart]);

  useEffect(() => {
    const timer = setTimeout(() => {
      openAperture();
    }, 2450);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        openAperture();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [openAperture]);

  const firstWord = 'BATCHU'.split('');
  const secondWord = 'GIRISH'.split('');
  const thirdWord = 'KUMAR'.split('');

  // Center-outward stagger for the 5 smoked black-glass panels
  const getBladeExitConfig = (colIdx: number) => {
    const distanceFromCenter = Math.abs(colIdx - 2);
    const direction = colIdx % 2 === 0 ? '-103%' : '103%';
    return {
      y: direction,
      delay: distanceFromCenter * 0.075,
    };
  };

  return (
    <div
      className={`fixed inset-0 z-[9999] select-none overflow-hidden ${
        isOpening ? 'pointer-events-none' : 'pointer-events-auto cursor-pointer'
      }`}
      onClick={openAperture}
      aria-label="Portfolio launch intro — click or press Escape to enter"
    >
      {/* SMOKED BLACK GLASS 5-PANEL OPENING */}
      <div className="absolute inset-0 z-20 grid grid-cols-5">
        {COLUMNS.map((colIdx) => {
          const exitCfg = getBladeExitConfig(colIdx);
          return (
            <motion.div
              key={colIdx}
              initial={{ y: '0%' }}
              animate={
                isOpening
                  ? { y: exitCfg.y }
                  : { y: '0%' }
              }
              transition={{
                duration: 0.98,
                delay: isOpening ? exitCfg.delay : 0,
                ease: [0.76, 0, 0.24, 1],
              }}
              style={{
                willChange: 'transform',
                backfaceVisibility: 'hidden',
                transform: 'translateZ(0)',
              }}
              className="relative h-full w-full bg-[#050508]/72 backdrop-blur-2xl border-r border-white/[0.06] last:border-r-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] overflow-hidden"
            >
              {/* Soft Smoked-Glass Specular Sheen */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.045] via-transparent to-black/45" />

              {/* Frosted Glass Leading Edge Highlight while parting */}
              <div
                className={`pointer-events-none absolute inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-opacity duration-300 ${
                  isOpening ? 'opacity-100' : 'opacity-0'
                } ${colIdx % 2 === 0 ? 'bottom-0' : 'top-0'}`}
              />
            </motion.div>
          );
        })}
      </div>

      {/* CENTER STAGE: CLEAN SEAM-EMERGING KINETIC TYPOGRAPHY */}
      <div className="absolute inset-0 z-40 flex flex-col items-center justify-center p-6 text-center pointer-events-none">
        <motion.div
          animate={
            isOpening
              ? { scale: 1.035, opacity: 0, y: -10 }
              : { scale: 1, opacity: 1, y: 0 }
          }
          transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
          style={{
            willChange: 'transform, opacity',
            backfaceVisibility: 'hidden',
          }}
          className="flex flex-col items-center justify-center"
        >
          {/* UPPER LINE: BATCHU GIRISH — rises smoothly above the center seam */}
          <div className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black uppercase tracking-tight font-['Kanit',sans-serif] leading-none text-center flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-7">
            {/* BATCHU */}
            <span className="flex overflow-hidden py-1">
              {firstWord.map((letter, index) => (
                <motion.span
                  key={`bw-${index}`}
                  initial={{ y: '115%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.85,
                    delay: 0.1 + index * 0.032,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ willChange: 'transform, opacity' }}
                  className="inline-block text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)]"
                >
                  {letter}
                </motion.span>
              ))}
            </span>

            {/* GIRISH */}
            <span className="flex overflow-hidden py-1">
              {secondWord.map((letter, index) => (
                <motion.span
                  key={`gw-${index}`}
                  initial={{ y: '115%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.85,
                    delay: 0.28 + index * 0.032,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ willChange: 'transform, opacity' }}
                  className="inline-block text-[#00E676] drop-shadow-[0_0_24px_rgba(0,230,118,0.35)]"
                >
                  {letter}
                </motion.span>
              ))}
            </span>
          </div>

          {/* CENTER HORIZON SEAM WITH SILKY LIGHT SWEEP */}
          <div className="relative my-3 sm:my-5 md:my-6 w-52 sm:w-80 md:w-[26rem] h-[2px] overflow-hidden">
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.95, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              style={{ willChange: 'transform, opacity' }}
              className="w-full h-full bg-gradient-to-r from-transparent via-[#00E676] to-transparent"
            />
            <motion.div
              initial={{ x: '-100%', opacity: 0 }}
              animate={{ x: '220%', opacity: [0, 1, 0] }}
              transition={{ duration: 1.25, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white to-transparent"
            />
          </div>

          {/* LOWER LINE: KUMAR — unfolds smoothly downward from the center seam */}
          <div className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black uppercase tracking-tight font-['Kanit',sans-serif] leading-none text-center flex items-center justify-center">
            <span className="flex overflow-hidden py-1">
              {thirdWord.map((letter, index) => (
                <motion.span
                  key={`kw-${index}`}
                  initial={{ y: '-115%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.85,
                    delay: 0.45 + index * 0.035,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ willChange: 'transform, opacity' }}
                  className="inline-block bg-gradient-to-r from-[#00E676] via-white to-white bg-clip-text text-transparent"
                >
                  {letter}
                </motion.span>
              ))}
            </span>
          </div>

          {/* SPECIALIZATION & CREDENTIALS (Exact details preserved) */}
          <div className="mt-5 sm:mt-7 flex flex-col items-center gap-2.5 select-none">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.68, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-2 text-xs sm:text-sm font-mono tracking-widest uppercase text-white/90 font-semibold"
            >
              <span>B.Tech CSE</span>
              <span className="text-[#00E676]">•</span>
              <span>Data Science</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.88, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center px-4 py-1 rounded-full bg-[#00E676]/10 border border-[#00E676]/30 backdrop-blur-md text-xs sm:text-sm font-mono tracking-widest uppercase text-[#00E676] font-bold"
            >
              <span>Data Analyst</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
