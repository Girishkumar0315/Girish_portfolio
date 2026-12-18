import React, { useRef, useEffect, useCallback } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface MagnetProps {
  children: React.ReactNode;
  padding?: number;
  strength?: number;
  className?: string;
}

export const Magnet: React.FC<MagnetProps> = ({
  children,
  padding = 150,
  strength = 3,
  className = '',
}) => {
  const magnetRef = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 210, damping: 22, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 210, damping: 22, mass: 0.45 });

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!magnetRef.current) return;
      const rect = magnetRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const isWithinRange =
        e.clientX >= rect.left - padding &&
        e.clientX <= rect.right + padding &&
        e.clientY >= rect.top - padding &&
        e.clientY <= rect.bottom + padding;

      if (isWithinRange) {
        rawX.set((e.clientX - centerX) / strength);
        rawY.set((e.clientY - centerY) / strength);
      } else {
        rawX.set(0);
        rawY.set(0);
      }
    },
    [padding, strength, rawX, rawY]
  );

  const handleMouseLeaveWindow = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeaveWindow);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeaveWindow);
    };
  }, [handleMouseMove, handleMouseLeaveWindow]);

  return (
    <motion.div
      ref={magnetRef}
      style={{
        x,
        y,
        willChange: 'transform',
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
