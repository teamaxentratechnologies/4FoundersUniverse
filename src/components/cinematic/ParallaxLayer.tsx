import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useMotionProfile } from '../../context/MotionProfileContext';

interface ParallaxLayerProps {
  children: React.ReactNode;
  className?: string;
  /** Multiplier applied to the motion mode's parallaxRange (negative moves upward faster). */
  speed?: number;
}

function ActiveParallaxLayer({
  children,
  className = '',
  amplitude,
}: {
  children: React.ReactNode;
  className: string;
  amplitude: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-amplitude, amplitude]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Scroll-linked compositor depth layer (#06).
 * Falls back cleanly to a plain static wrapper in lite and reduced motion modes.
 * The inner useScroll hook only mounts when enabled so target ref is always hydrated.
 */
export default function ParallaxLayer({
  children,
  className = '',
  speed = 0.6,
}: ParallaxLayerProps) {
  const { tokens } = useMotionProfile();
  const amplitude = tokens.parallaxRange * speed;

  if (tokens.parallaxRange <= 0) {
    return <div className={className}>{children}</div>;
  }

  return (
    <ActiveParallaxLayer className={className} amplitude={amplitude}>
      {children}
    </ActiveParallaxLayer>
  );
}
