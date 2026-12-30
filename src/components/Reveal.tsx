import React, { useMemo } from 'react';
import { motion, type Variants } from 'framer-motion';
import { useMotionProfile } from '../context/MotionProfileContext';

export const CINEMATIC_EASE = [0.22, 1, 0.36, 1] as const;

export const cardContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

export const cardItemVariants: Variants = {
  hidden: { opacity: 0, y: 26, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: CINEMATIC_EASE,
    },
  },
};

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  yOffset?: number;
}

export default function Reveal({
  children,
  delay = 0,
  className = '',
  yOffset = 24,
}: RevealProps) {
  const { mode, tokens } = useMotionProfile();

  if (mode === 'reduced') {
    return <div className={className}>{children}</div>;
  }

  const effectiveY = mode === 'lite' ? Math.min(yOffset, 10) : yOffset;
  const effectiveDelay = mode === 'lite' ? Math.min(delay, 0.08) : delay;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: effectiveY, scale: mode === 'lite' ? 1 : 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: tokens.durationBase, delay: effectiveDelay, ease: tokens.ease }}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGridProps {
  children: React.ReactNode;
  className?: string;
}

export function StaggerGrid({ children, className = '' }: StaggerGridProps) {
  const { mode, tokens } = useMotionProfile();

  const variants = useMemo<Variants>(
    () => ({
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: tokens.stagger,
          delayChildren: mode === 'lite' ? 0 : 0.04,
        },
      },
    }),
    [tokens.stagger, mode]
  );

  if (mode === 'reduced') {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
}

export function StaggerItem({ children, className = '' }: StaggerItemProps) {
  const { mode, tokens } = useMotionProfile();

  const variants = useMemo<Variants>(
    () => ({
      hidden: {
        opacity: 0,
        y: mode === 'lite' ? 10 : 24,
        scale: mode === 'lite' ? 1 : 0.975,
      },
      visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
          duration: tokens.durationBase,
          ease: tokens.ease,
        },
      },
    }),
    [mode, tokens.durationBase, tokens.ease]
  );

  if (mode === 'reduced') {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div className={className} variants={variants}>
      {children}
    </motion.div>
  );
}
