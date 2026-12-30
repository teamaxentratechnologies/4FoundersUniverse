import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { useMotionProfile } from '../../context/MotionProfileContext';
import { MOTION_EASE_CINEMATIC } from '../../utils/motionTokens';

const INTRO_DURATION_MS = 1150;
const INTRO_FAILSAFE_MS = 1400;

// In-memory only so window.sessionStorage remains completely empty across all
// motion modes (preserves the FU01.3 zero-sessionStorage enquiry contract).
let introSeenInMemory = false;

function hasSeenIntro(): boolean {
  return introSeenInMemory;
}

function markIntroSeen(): void {
  introSeenInMemory = true;
}

/**
 * Lightweight, skippable, non-blocking cinematic brand preloader.
 * Plays at most once per page load / SPA session on clean homepage entry in
 * full/balanced modes without writing to sessionStorage or localStorage.
 * Never blocks deep links, hash anchors, lite mode, or reduced motion.
 */
export default function BrandPreloader() {
  const { pathname, hash } = useLocation();
  const { mode } = useMotionProfile();

  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (pathname !== '/' || Boolean(hash)) return false;
    if (mode === 'reduced' || mode === 'lite') return false;
    return !hasSeenIntro();
  });

  const dismiss = useCallback(() => {
    markIntroSeen();
    setVisible(false);
  }, []);

  // Immediately skip if motion profile drops to lite/reduced or route moves away
  useEffect(() => {
    if (!visible) return;
    if (mode === 'reduced' || mode === 'lite' || pathname !== '/' || Boolean(hash)) {
      dismiss();
    }
  }, [visible, mode, pathname, hash, dismiss]);

  // Bounded auto-dismiss + hard fail-safe timer
  useEffect(() => {
    if (!visible) return;
    markIntroSeen();
    const autoTimer = window.setTimeout(dismiss, INTRO_DURATION_MS);
    const failSafeTimer = window.setTimeout(dismiss, INTRO_FAILSAFE_MS);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        dismiss();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(autoTimer);
      window.clearTimeout(failSafeTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [visible, dismiss]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="brand-preloader"
          data-testid="brand-preloader"
          role="status"
          aria-live="polite"
          aria-label="4 Founders Universe intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03, pointerEvents: 'none' }}
          transition={{ duration: 0.36, ease: MOTION_EASE_CINEMATIC }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center overflow-hidden bg-[#070709] text-white light:bg-[#EEF2F7] light:text-slate-900"
        >
          {/* Ambient radial stage lighting */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(229,9,20,0.22),transparent_56%)] light:bg-[radial-gradient(circle_at_50%_46%,rgba(220,38,38,0.16),transparent_56%)]"
          />

          {/* Diagonal light streak */}
          <div
            aria-hidden="true"
            className="fu-preloader-streak pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#E50914]/25 to-transparent blur-xl light:via-[#DC2626]/20"
          />

          {/* Subtle star glint dots */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {[
              { left: '18%', top: '26%', delay: 0.05 },
              { left: '78%', top: '22%', delay: 0.14 },
              { left: '26%', top: '72%', delay: 0.2 },
              { left: '74%', top: '68%', delay: 0.1 },
              { left: '50%', top: '16%', delay: 0.16 },
              { left: '84%', top: '48%', delay: 0.24 },
            ].map((dot, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: [0, 0.85, 0], scale: [0.4, 1.2, 0.6] }}
                transition={{ duration: 0.95, delay: dot.delay, ease: MOTION_EASE_CINEMATIC }}
                style={{ left: dot.left, top: dot.top }}
                className="absolute h-1.5 w-1.5 rounded-full bg-[#E50914] light:bg-[#DC2626]"
              />
            ))}
          </div>

          {/* Center Emblem */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.72, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.55, ease: MOTION_EASE_CINEMATIC }}
              className="relative mb-5 flex h-20 w-20 items-center justify-center rounded-2xl border border-[#E50914]/45 bg-[#121216] shadow-[0_0_50px_rgba(229,9,20,0.35)] light:border-[#DC2626]/35 light:bg-white light:shadow-[0_12px_40px_rgba(220,38,38,0.18)]"
            >
              <span className="font-['Outfit'] text-3xl font-black tracking-tighter text-white light:text-slate-900">
                4<span className="text-[#E50914] light:text-[#DC2626]">F</span>
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12, letterSpacing: '0.42em' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '0.28em' }}
              transition={{ duration: 0.5, delay: 0.14, ease: MOTION_EASE_CINEMATIC }}
              className="font-['Outfit'] text-sm font-black uppercase text-white sm:text-base light:text-slate-900"
            >
              4 Founders Universe
            </motion.p>

            {/* Hairline loading progress sweep */}
            <div className="mt-5 h-[2px] w-44 overflow-hidden rounded-full bg-white/10 light:bg-slate-900/10">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: INTRO_DURATION_MS / 1000, ease: 'linear' }}
                className="h-full w-full origin-left bg-gradient-to-r from-[#E50914] via-rose-500 to-amber-400"
              />
            </div>
          </div>

          {/* Always-accessible skip control */}
          <button
            type="button"
            onClick={dismiss}
            className="absolute bottom-8 right-8 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-neutral-200 transition-colors hover:border-[#E50914]/60 hover:bg-[#E50914]/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] light:border-slate-900/20 light:bg-white/80 light:text-slate-800 light:hover:border-[#DC2626]"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
