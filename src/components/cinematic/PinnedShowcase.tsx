import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useMotionProfile } from '../../context/MotionProfileContext';

interface PinnedShowcaseProps {
  children: React.ReactNode;
  className?: string;
  label?: string;
}

function ActivePinnedShowcase({
  children,
  className,
  label,
}: {
  children: React.ReactNode;
  className: string;
  label: string;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const trackX = useTransform(smooth, [0, 1], ['0%', '62%']);
  const driftY = useTransform(smooth, [0, 0.5, 1], [16, 0, -16]);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <motion.div style={{ y: driftY }} className="will-change-transform">
        {children}
      </motion.div>

      {/* Subtle Scroll-Linked Horizontal Showcase Track */}
      <div
        aria-hidden="true"
        className="mx-auto mt-6 hidden max-w-[1440px] items-center gap-4 px-5 sm:px-8 md:px-10 lg:flex lg:px-12"
      >
        <span className="shrink-0 text-[10px] font-bold uppercase tracking-[0.22em] text-neutral-500 light:text-slate-500">
          {label}
        </span>
        <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-white/10 light:bg-slate-900/10">
          <motion.div
            style={{ x: trackX }}
            className="h-full w-[38%] rounded-full bg-gradient-to-r from-[#E50914] via-rose-500 to-transparent light:from-[#DC2626]"
          />
        </div>
      </div>
    </div>
  );
}

/**
 * Scroll-linked horizontal showcase rail enhancement (#08).
 * Enhances desktop fine-pointer browsing with a subtle horizontal progress rail
 * and gentle depth glide without hijacking native wheel scrolling or hiding
 * any items on mobile, touch, lite, or reduced-motion devices.
 */
export default function PinnedShowcase({
  children,
  className = '',
  label = 'Portfolio Showcase Progress',
}: PinnedShowcaseProps) {
  const { tokens, isFinePointer, isTouchDevice } = useMotionProfile();

  const enhanced =
    tokens.enablePinnedScroll && isFinePointer && !isTouchDevice;

  if (!enhanced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <ActivePinnedShowcase className={className} label={label}>
      {children}
    </ActivePinnedShowcase>
  );
}
