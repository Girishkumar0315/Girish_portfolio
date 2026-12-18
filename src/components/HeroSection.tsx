import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { RESUME_INFO } from '../data/portfolioData';
import {
  Linkedin,
  Github,
  Mail,
  ArrowUpRight,
  Menu,
  X,
  Play,
} from 'lucide-react';

interface HeroSectionProps {
  onOpenContact?: () => void;
  onReplayIntro?: () => void;
  isIntroOpening?: boolean;
}

const ATTACHED_HERO_IMAGE =
  '/assets/aistudio/WhatsApp_Image_2026-12-18_at_3.46.22_PM_9ce04d06.jpeg';

const smoothScrollToHash = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
  if (!href.startsWith('#')) return;
  const target = document.querySelector(href);
  if (!target) return;
  e.preventDefault();
  const lenis = (window as unknown as {
    lenis?: { scrollTo: (t: Element | string | number, opts?: object) => void };
  }).lenis;
  if (lenis) {
    lenis.scrollTo(target, {
      duration: 1.35,
      easing: (t: number) => 1 - Math.pow(1 - t, 4),
    });
  } else {
    target.scrollIntoView({ behavior: 'smooth' });
  }
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  onReplayIntro,
  isIntroOpening = true,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  // GPU-composited spring-damped 3D tilt (zero React re-renders on mousemove)
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 160, damping: 24, mass: 0.5 });
  const rotateY = useSpring(rawRotateY, { stiffness: 160, damping: 24, mass: 0.5 });

  const menuTabs = [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Training', href: '#training' },
    { label: 'Certificates & Achievements', href: '#certificates' },
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    if (menuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuOpen]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(x * 10);
    rawRotateX.set(-y * 10);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-x-clip bg-[#0C0C0C] select-none"
      style={{ overflowX: 'clip' }}
    >
      {/* 1. TOP NAVBAR */}
      <motion.nav
        initial={{ opacity: 0, y: -14 }}
        animate={isIntroOpening ? { opacity: 1, y: 0 } : { opacity: 0, y: -14 }}
        transition={{ duration: 0.95, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        style={{ willChange: 'transform, opacity' }}
        className="relative z-30 flex w-full items-center justify-between px-6 pt-6 sm:px-10 md:px-14 lg:px-16 md:pt-8"
        id="navbar"
      >
        <div className="flex items-center" id="brand-header">
          <a
            href="#hero"
            onClick={(e) => smoothScrollToHash(e, '#hero')}
            className="text-xs sm:text-sm md:text-base font-bold uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-300 hover:opacity-75"
            id="brand-name-link"
          >
            BATCHU GIRISH KUMAR <span className="text-[#D7E2EA]/40 font-light mx-1 sm:mx-1.5">|</span> PORTFOLIO
          </a>
        </div>

        <div className="relative flex items-center gap-2.5 sm:gap-3.5" id="nav-actions" ref={menuRef}>
          <a
            id="nav-contact-button"
            href="#contact"
            onClick={(e) => smoothScrollToHash(e, '#contact')}
            className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 sm:px-5 sm:py-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#D7E2EA] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-white/10 hover:border-white/40 active:scale-95 shadow-sm"
          >
            <span>Contact Me</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
          </a>

          <button
            id="nav-three-lines-button"
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-white/20 bg-[#141414]/90 text-[#D7E2EA] backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-white/40 hover:bg-white/10 hover:text-white active:scale-95 cursor-pointer shadow-md"
          >
            <motion.span
              animate={{ rotate: menuOpen ? 90 : 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center justify-center"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </motion.span>
          </button>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="absolute top-full right-0 mt-3 w-56 sm:w-64 rounded-2xl border border-white/15 bg-[#141414]/95 p-2 shadow-2xl backdrop-blur-xl z-50 flex flex-col gap-1 origin-top-right"
                id="three-lines-menu-dropdown"
              >
                <div className="px-3 py-1.5 text-[10px] font-mono tracking-widest uppercase text-[#D7E2EA]/50 border-b border-white/10 mb-1">
                  Navigation
                </div>
                {menuTabs.map((tab) => (
                  <a
                    key={tab.label}
                    href={tab.href}
                    id={`menu-item-${tab.label.toLowerCase()}`}
                    onClick={(e) => {
                      setMenuOpen(false);
                      smoothScrollToHash(e, tab.href);
                    }}
                    className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-medium uppercase tracking-wider text-[#D7E2EA] transition-all duration-200 hover:bg-white/10 hover:text-white group"
                  >
                    <span>{tab.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-40 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ))}

                {onReplayIntro && (
                  <div className="pt-1 mt-1 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onReplayIntro();
                      }}
                      className="w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-medium uppercase tracking-wider text-[#00E676] hover:bg-[#00E676]/10 transition-all duration-200 cursor-pointer group"
                    >
                      <span className="flex items-center gap-2">
                        <Play className="h-3.5 w-3.5 fill-current" />
                        <span>Replay Launch Intro</span>
                      </span>
                      <span className="text-[10px] font-mono opacity-60">LAUNCH</span>
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>

      {/* 2. SPLIT HERO CONTENT */}
      <div className="relative z-10 flex-1 flex flex-col md:flex-row items-center justify-between px-6 sm:px-10 md:px-14 lg:px-16 py-6 md:py-2 gap-8 md:gap-12 w-full max-w-[1720px] mx-auto my-auto">
        {/* LEFT COLUMN: NAME & IDENTITY */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={isIntroOpening ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
          transition={{ duration: 1.0, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          style={{ willChange: 'transform, opacity' }}
          className="w-full md:w-3/5 lg:w-7/12 flex flex-col items-start text-left justify-center"
        >
          <h1
            className="hero-heading font-black uppercase tracking-tight text-white leading-[0.92] text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[7.5rem] select-none"
            id="hero-heading-text"
          >
            Hi, i&apos;m<br />
            <span className="bg-gradient-to-r from-white via-[#00E676] to-[#B600A8] bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(0,230,118,0.25)]">
              BATCHU GIRISH KUMAR
            </span>
          </h1>

          <div className="mt-4 sm:mt-5 flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#00E676] animate-pulse" />
            <span className="text-base sm:text-lg md:text-xl font-mono uppercase tracking-widest text-[#00E676] font-bold">
              Data Analyst • Data Science
            </span>
          </div>

          <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href="#projects"
              onClick={(e) => smoothScrollToHash(e, '#projects')}
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#00E676] to-[#00c965] text-black font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(0,230,118,0.35)] cursor-pointer"
            >
              Explore Projects ↗
            </a>

            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
              <a
                href={RESUME_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 text-[#D7E2EA]/70 hover:text-white transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={RESUME_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 text-[#D7E2EA]/70 hover:text-white transition-colors duration-200"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${RESUME_INFO.email}`}
                className="p-1.5 text-[#D7E2EA]/70 hover:text-white transition-colors duration-200"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: EXACT ATTACHED IMAGE AS-IS */}
        <motion.div
          initial={{ opacity: 0, x: 20, scale: 0.975 }}
          animate={
            isIntroOpening
              ? { opacity: 1, x: 0, scale: 1 }
              : { opacity: 0, x: 20, scale: 0.975 }
          }
          transition={{ duration: 1.05, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          style={{ willChange: 'transform, opacity' }}
          className="w-full md:w-2/5 lg:w-5/12 flex items-center justify-center md:justify-end"
        >
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ perspective: 1100 }}
            className="relative w-full max-w-[320px] sm:max-w-[350px] md:max-w-[360px] lg:max-w-[390px]"
          >
            {/* Subtle Ambient Backlight Glow behind frame */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#00E676]/15 via-[#b600a8]/12 to-transparent rounded-[2.5rem] blur-2xl pointer-events-none" />

            {/* Spring-damped 3D Tilting Frame — Exact image untouched with zero overlays */}
            <motion.div
              style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
                willChange: 'transform',
              }}
              className="relative w-full rounded-[2rem] overflow-hidden border border-white/15 bg-[#121216] shadow-[0_24px_60px_rgba(0,0,0,0.85)] flex flex-col"
            >
              {/* Exact Attached Image — No filters, no tint, no vignette, no crop */}
              <img
                src={ATTACHED_HERO_IMAGE}
                alt="Batchu Girish Kumar"
                className="w-full h-auto block select-none"
                referrerPolicy="no-referrer"
              />

              {/* Clean Caption Strip Below Image (does not overlap or affect the image) */}
              <div className="relative z-10 px-5 py-4 bg-[#121216] border-t border-white/10 flex flex-col gap-0.5">
                <h3 className="text-base sm:text-lg md:text-xl font-black text-white uppercase tracking-tight">
                  BATCHU GIRISH KUMAR
                </h3>
                <p className="text-xs text-[#D7E2EA]/80 font-mono tracking-wide">
                  B.Tech CSE • Lovely Professional University
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* 3. BOTTOM BAR */}
      <div className="relative z-20 flex w-full items-end justify-end px-6 pb-6 sm:px-10 sm:pb-8 md:px-14 lg:px-16 md:pb-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isIntroOpening ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.85, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="text-right text-[11px] font-mono tracking-widest text-[#D7E2EA]/40 uppercase hidden sm:block"
        >
          SCROLL TO EXPLORE ↓
        </motion.div>
      </div>
    </section>
  );
};
