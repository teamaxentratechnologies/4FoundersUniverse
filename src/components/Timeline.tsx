import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useMotionProfile } from '../context/MotionProfileContext';
import SpotlightSurface from './cinematic/SpotlightSurface';

export interface TimelineItem {
  year: string;
  title: string;
  text: string;
}

interface TimelineProps {
  items: TimelineItem[];
  className?: string;
}

/**
 * Scroll-linked animated timeline with growing crimson spine and progressive
 * milestone reveals (#10). Uses only real stored milestone records.
 */
export default function Timeline({ items, className = '' }: TimelineProps) {
  const { mode, tokens } = useMotionProfile();
  const listRef = useRef<HTMLOListElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 80%', 'end 60%'],
  });
  const spineScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const isReduced = mode === 'reduced';

  return (
    <ol ref={listRef} className={`relative pl-2 md:pl-4 ${className}`}>
      {/* Static base rail */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 left-0 top-2 w-px bg-[#303030] light:bg-slate-300"
      />
      {/* Scroll-linked growing crimson progress spine */}
      {!isReduced && (
        <motion.span
          aria-hidden="true"
          style={{ scaleY: mode === 'lite' ? scrollYProgress : spineScale }}
          className="pointer-events-none absolute bottom-2 left-0 top-2 w-[2px] origin-top -translate-x-[0.5px] bg-gradient-to-b from-[#E50914] via-rose-500 to-amber-400 shadow-[0_0_12px_rgba(229,9,20,0.45)]"
        />
      )}

      {items.map((m, i) => (
        <motion.li
          key={`${m.year}-${m.title}-${i}`}
          initial={isReduced ? undefined : { opacity: 0, y: mode === 'lite' ? 10 : 24 }}
          whileInView={isReduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{
            duration: tokens.durationBase,
            delay: Math.min(0.28, i * tokens.stagger),
            ease: tokens.ease,
          }}
          className="group relative pb-12 pl-7 last:pb-2 md:pl-10"
        >
          {/* Glowing Timeline Node */}
          <motion.span
            initial={isReduced ? undefined : { scale: 0.6, opacity: 0.4 }}
            whileInView={isReduced ? undefined : { scale: 1, opacity: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: tokens.durationFast + 0.15, ease: tokens.ease }}
            className="absolute -left-[18px] top-2.5 flex h-5 w-5 items-center justify-center md:-left-[26px]"
          >
            <span className="absolute h-full w-full rounded-full bg-[#E50914]/20 transition-transform duration-300 group-hover:scale-125" />
            <span className="relative h-3 w-3 rounded-full bg-[#E50914] shadow-[0_0_12px_#E50914]" />
          </motion.span>

          {/* Year Display */}
          <time className="serif block text-3xl font-light tracking-wide text-white/90 transition-colors group-hover:text-[#E50914] md:text-4xl">
            {m.year}
          </time>

          {/* Content Card */}
          <SpotlightSurface className="mt-2 rounded-xl border border-white/5 bg-[#141414] transition-all duration-300 hover:border-white/15 hover:bg-[#1A1A1A]">
            <div className="p-5 md:p-6">
              <h3 className="text-lg font-bold tracking-tight text-white md:text-xl">
                {m.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#B3B3B3]">
                {m.text}
              </p>
            </div>
          </SpotlightSurface>
        </motion.li>
      ))}
    </ol>
  );
}
