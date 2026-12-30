import React from 'react';
import { motion } from 'framer-motion';
import { useMotionProfile } from '../../context/MotionProfileContext';

type RevealDirection = 'up' | 'left' | 'right' | 'iris';

interface MaskedRevealProps {
  children: React.ReactNode;
  direction?: RevealDirection;
  delay?: number;
  className?: string;
  immediate?: boolean;
  /** Optional subtle diagonal specular sweep overlay after unveil */
  withSweep?: boolean;
}

const CLIP_PATHS: Record<RevealDirection, { hidden: string; visible: string }> = {
  up: {
    hidden: 'inset(12% 0% 0% 0%)',
    visible: 'inset(0% 0% 0% 0%)',
  },
  left: {
    hidden: 'inset(0% 14% 0% 0%)',
    visible: 'inset(0% 0% 0% 0%)',
  },
  right: {
    hidden: 'inset(0% 0% 0% 14%)',
    visible: 'inset(0% 0% 0% 0%)',
  },
  iris: {
    hidden: 'inset(8% 8% 8% 8% round 24px)',
    visible: 'inset(0% 0% 0% 0% round 0px)',
  },
};

/**
 * Reusable directional clip-path reveal (#16).
 * Degrades cleanly to plain visible content when clip-path is unsupported or
 * in lite/reduced motion modes.
 */
export default function MaskedReveal({
  children,
  direction = 'up',
  delay = 0,
  className = '',
  immediate = false,
  withSweep = false,
}: MaskedRevealProps) {
  const { tokens, mode } = useMotionProfile();

  if (!tokens.enableClipMask) {
    return <div className={className}>{children}</div>;
  }

  const clips = CLIP_PATHS[direction];

  return (
    <motion.div
      className={`relative overflow-hidden ${className}`}
      initial={{ clipPath: clips.hidden, opacity: 0.25, scale: 1.03 }}
      animate={
        immediate
          ? { clipPath: clips.visible, opacity: 1, scale: 1 }
          : undefined
      }
      whileInView={
        immediate
          ? undefined
          : { clipPath: clips.visible, opacity: 1, scale: 1 }
      }
      viewport={immediate ? undefined : { once: true, margin: '-40px' }}
      transition={{
        duration: tokens.durationSlow,
        delay,
        ease: tokens.ease,
      }}
    >
      {children}
      {withSweep && (mode === 'full' || mode === 'balanced') && (
        <span
          aria-hidden="true"
          className="fu-portrait-sweep pointer-events-none absolute inset-y-0 left-0 z-10 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />
      )}
    </motion.div>
  );
}
