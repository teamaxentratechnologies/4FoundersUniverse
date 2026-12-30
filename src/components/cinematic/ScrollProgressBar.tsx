import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { useMotionProfile } from '../../context/MotionProfileContext';

/**
 * Top hairline scroll progress indicator driven strictly by compositor scaleX.
 * Automatically resets visual progress on route changes and stays hidden in
 * reduced-motion mode.
 */
export default function ScrollProgressBar() {
  const { pathname } = useLocation();
  const { mode, isTabVisible } = useMotionProfile();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });
  const [hasScrollablePage, setHasScrollablePage] = useState(false);

  useEffect(() => {
    const check = () => {
      setHasScrollablePage(
        document.documentElement.scrollHeight > window.innerHeight + 60
      );
    };
    check();
    const timer = window.setTimeout(check, 450);
    window.addEventListener('resize', check, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', check);
    };
  }, [pathname]);

  if (mode === 'reduced' || !hasScrollablePage) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      data-testid="scroll-progress-bar"
      className="pointer-events-none fixed inset-x-0 top-0 z-[85] h-[2px] overflow-hidden bg-transparent"
    >
      <motion.div
        style={{
          scaleX: mode === 'lite' ? scrollYProgress : smoothProgress,
          opacity: isTabVisible ? 1 : 0.4,
        }}
        className="h-full w-full origin-left bg-gradient-to-r from-[#E50914] via-rose-500 to-amber-400 light:from-[#DC2626] light:via-rose-500 light:to-orange-400"
      />
    </div>
  );
}
