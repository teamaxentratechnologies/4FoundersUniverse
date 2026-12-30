import React, { useEffect, useRef, useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

interface CarouselProps {
  children: React.ReactNode;
  className?: string;
  autoScroll?: boolean;
  autoScrollSpeed?: number;
}

export default function Carousel({
  children,
  className = '',
  autoScroll = false,
  autoScrollSpeed = 68,
}: CarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const firstTrackRef = useRef<HTMLDivElement>(null);
  const secondTrackRef = useRef<HTMLDivElement>(null);
  const virtualScrollRef = useRef(0);
  const manualPauseUntilRef = useRef(0);

  const [canScrollLeft, setCanScrollLeft] = useState(autoScroll);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const getLoopWidth = useCallback(() => {
    if (!autoScroll || !firstTrackRef.current || !secondTrackRef.current) {
      return 0;
    }
    return secondTrackRef.current.offsetLeft - firstTrackRef.current.offsetLeft;
  }, [autoScroll]);

  const updateScrollState = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;

    if (autoScroll) {
      const loopWidth = getLoopWidth();
      if (loopWidth > 0) {
        if (el.scrollLeft >= loopWidth) {
          el.scrollLeft -= loopWidth;
          virtualScrollRef.current = el.scrollLeft;
        }
        const canLoop = loopWidth > el.clientWidth;
        setCanScrollLeft(canLoop);
        setCanScrollRight(canLoop);
        setScrollProgress(
          Math.min(1, Math.max(0, (el.scrollLeft % loopWidth) / loopWidth))
        );
        return;
      }
    }

    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setCanScrollLeft(false);
      setCanScrollRight(false);
      setScrollProgress(0);
      return;
    }

    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < maxScroll - 10);
    setScrollProgress(Math.min(1, Math.max(0, el.scrollLeft / maxScroll)));
  }, [autoScroll, getLoopWidth]);

  useEffect(() => {
    updateScrollState();
    const handleResize = () => updateScrollState();
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, [updateScrollState]);

  const isAnimating =
    autoScroll &&
    !isHovered &&
    !isFocused &&
    !isInteracting &&
    !isUserPaused &&
    !prefersReducedMotion;

  useEffect(() => {
    if (!isAnimating) return;

    let rafId = 0;
    let lastTime = performance.now();

    if (containerRef.current) {
      virtualScrollRef.current = containerRef.current.scrollLeft;
    }

    const step = (now: number) => {
      const el = containerRef.current;
      const loopWidth = getLoopWidth();

      if (el && loopWidth > 0 && loopWidth > el.clientWidth) {
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        if (now >= manualPauseUntilRef.current) {
          if (Math.abs(el.scrollLeft - virtualScrollRef.current) > 2.5) {
            virtualScrollRef.current = el.scrollLeft;
          }

          virtualScrollRef.current += autoScrollSpeed * dt;

          if (virtualScrollRef.current >= loopWidth) {
            virtualScrollRef.current -= loopWidth;
          }

          el.scrollLeft = virtualScrollRef.current;
          setScrollProgress(
            Math.min(1, Math.max(0, virtualScrollRef.current / loopWidth))
          );
        } else {
          virtualScrollRef.current = el.scrollLeft;
        }
      } else {
        lastTime = now;
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isAnimating, autoScrollSpeed, getLoopWidth]);

  const handleScroll = (direction: 'left' | 'right') => {
    const el = containerRef.current;
    if (!el) return;
    const distance = el.clientWidth * 0.75;

    if (autoScroll) {
      const loopWidth = getLoopWidth();
      if (loopWidth > 0) {
        if (direction === 'left' && el.scrollLeft < distance) {
          el.scrollLeft += loopWidth;
          virtualScrollRef.current = el.scrollLeft;
        }
        manualPauseUntilRef.current = performance.now() + 650;
        el.scrollBy({
          left: direction === 'left' ? -distance : distance,
          behavior: 'smooth',
        });
        return;
      }
    }

    el.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  return (
    <div
      className={`relative ${className}`}
      onMouseEnter={() => autoScroll && setIsHovered(true)}
      onMouseLeave={() => autoScroll && setIsHovered(false)}
    >
      {/* Scroll Left Button */}
      <button
        type="button"
        aria-label="Scroll left in carousel"
        disabled={!canScrollLeft}
        onClick={() => handleScroll('left')}
        className="absolute -left-3 top-[44%] z-20 hidden h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/20 bg-black/80 text-white backdrop-blur-md transition-all duration-200 hover:bg-[#E50914] hover:border-[#E50914] disabled:pointer-events-none disabled:opacity-0 md:grid shadow-xl light:border-slate-300 light:bg-white/95 light:text-slate-900 light:hover:bg-[#E50914] light:hover:text-white"
      >
        <ChevronLeft size={20} />
      </button>

      {/* Scroll Right Button */}
      <button
        type="button"
        aria-label="Scroll right in carousel"
        disabled={!canScrollRight}
        onClick={() => handleScroll('right')}
        className="absolute -right-3 top-[44%] z-20 hidden h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/20 bg-black/80 text-white backdrop-blur-md transition-all duration-200 hover:bg-[#E50914] hover:border-[#E50914] disabled:pointer-events-none disabled:opacity-0 md:grid shadow-xl light:border-slate-300 light:bg-white/95 light:text-slate-900 light:hover:bg-[#E50914] light:hover:text-white"
      >
        <ChevronRight size={20} />
      </button>

      {/* Scrollable Container */}
      <div
        ref={containerRef}
        onScroll={updateScrollState}
        onFocus={() => autoScroll && setIsFocused(true)}
        onBlur={(e) => {
          if (
            autoScroll &&
            !e.currentTarget.contains(e.relatedTarget as Node | null)
          ) {
            setIsFocused(false);
          }
        }}
        onPointerDown={() => autoScroll && setIsInteracting(true)}
        onPointerUp={() => autoScroll && setIsInteracting(false)}
        onPointerCancel={() => autoScroll && setIsInteracting(false)}
        tabIndex={0}
        aria-label="Horizontal carousel list"
        className={`no-bar mask-x flex gap-5 overflow-x-auto py-4 outline-none focus-visible:ring-1 focus-visible:ring-[#E50914] ${
          autoScroll
            ? ''
            : 'snap-x snap-mandatory scroll-smooth [&>*]:snap-start'
        }`}
      >
        {autoScroll ? (
          <>
            <div ref={firstTrackRef} className="flex shrink-0 gap-5">
              {children}
            </div>
            <div
              ref={secondTrackRef}
              aria-hidden="true"
              inert
              className="flex shrink-0 gap-5"
            >
              {children}
            </div>
          </>
        ) : (
          children
        )}
      </div>

      {/* Modern Visual Scroll Indicator & Optional Auto-Scroll Toggle */}
      <div className="mx-auto mt-4 flex items-center justify-center gap-3">
        <div className="relative h-1 w-44 overflow-hidden rounded-full bg-[#303030]">
          <div
            className={`absolute top-0 h-full rounded-full bg-[#E50914] ${
              isAnimating ? '' : 'transition-all duration-150'
            }`}
            style={{
              width: '35%',
              left: `${scrollProgress * 65}%`,
            }}
          />
        </div>

        {autoScroll && !prefersReducedMotion && (
          <button
            type="button"
            onClick={() => setIsUserPaused((prev) => !prev)}
            aria-label={
              isUserPaused
                ? 'Resume right-to-left business cards animation'
                : 'Pause right-to-left business cards animation'
            }
            title={isUserPaused ? 'Play auto-scroll' : 'Pause auto-scroll'}
            className="grid h-7 w-7 cursor-pointer place-items-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-colors hover:border-[#E50914] hover:bg-[#E50914] hover:text-white light:border-slate-300 light:bg-white light:text-slate-700 light:hover:border-[#E50914] light:hover:bg-[#E50914] light:hover:text-white"
          >
            {isUserPaused ? <Play size={11} /> : <Pause size={11} />}
          </button>
        )}
      </div>
    </div>
  );
}

