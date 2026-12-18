import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { MARQUEE_IMAGES } from '../data/portfolioData';

export const MarqueeSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const half = Math.ceil(MARQUEE_IMAGES.length / 2);
  const row1Images = MARQUEE_IMAGES.slice(0, half);
  const row2Images = MARQUEE_IMAGES.slice(half);

  const tripledRow1 = [...row1Images, ...row1Images, ...row1Images, ...row1Images];
  const tripledRow2 = [...row2Images, ...row2Images, ...row2Images, ...row2Images];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Spring-damped scroll progress removes any wheel/trackpad steppiness
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.45,
  });

  const row1X = useTransform(smoothProgress, [0, 1], [-260, 140]);
  const row2X = useTransform(smoothProgress, [0, 1], [140, -260]);

  return (
    <section
      ref={sectionRef}
      id="marquee"
      className="relative w-full overflow-hidden bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 select-none"
    >
      <div className="flex flex-col gap-3">
        {/* ROW 1: Moves RIGHT on scroll */}
        <div className="overflow-hidden w-full">
          <motion.div
            style={{
              x: row1X,
              willChange: 'transform',
            }}
            className="flex gap-3 whitespace-nowrap"
          >
            {tripledRow1.map((src, index) => (
              <div
                key={`r1-${index}`}
                className="relative h-[270px] w-[420px] flex-shrink-0 overflow-hidden rounded-2xl bg-[#141414] border border-white/5 shadow-2xl group"
              >
                <img
                  src={src}
                  alt={`Creative 3D preview ${index + 1}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover rounded-2xl pointer-events-none transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
              </div>
            ))}
          </motion.div>
        </div>

        {/* ROW 2: Moves LEFT on scroll */}
        <div className="overflow-hidden w-full">
          <motion.div
            style={{
              x: row2X,
              willChange: 'transform',
            }}
            className="flex gap-3 whitespace-nowrap"
          >
            {tripledRow2.map((src, index) => (
              <div
                key={`r2-${index}`}
                className="relative h-[270px] w-[420px] flex-shrink-0 overflow-hidden rounded-2xl bg-[#141414] border border-white/5 shadow-2xl group"
              >
                <img
                  src={src}
                  alt={`Creative 3D preview row 2 ${index + 1}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover rounded-2xl pointer-events-none transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
