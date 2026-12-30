import React, { useEffect, useState, useCallback, useRef, useMemo } from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SearchModal from '../components/SearchModal';
import InquiryModal from '../components/InquiryModal';
import ScrollProgressBar from '../components/cinematic/ScrollProgressBar';
import CustomCursor from '../components/cinematic/CustomCursor';
import BrandPreloader from '../components/cinematic/BrandPreloader';
import ErrorBoundary from '../components/ErrorBoundary';
import { CINEMATIC_EASE } from '../components/Reveal';
import { useMotionProfile } from '../context/MotionProfileContext';
import { useTheme } from '../context/ThemeContext';
import { MainLayoutOutletContext } from '../types';

export type ActiveOverlay = 'none' | 'menu' | 'search' | 'inquiry';

interface PendingHashScroll {
  pathname: string;
  hash: string;
  token: number;
}

interface OverlayState {
  active: ActiveOverlay;
  isMenuExiting: boolean;
  exitToken: number;
}

const DESKTOP_MEDIA_QUERY = '(min-width: 1024px)';
const HASH_SCROLL_GAP_PX = 16;
const MENU_EXIT_FALLBACK_MS = 400;
const APP_SMOOTH_SCROLL_WINDOW_MS = 1200;
const USER_SCROLL_KEYS = new Set([
  'ArrowUp',
  'ArrowDown',
  'PageUp',
  'PageDown',
  'Home',
  'End',
  ' ',
]);

function safeDecodeHashId(rawHash: string): string | null {
  const stripped = rawHash.replace(/^#/, '');
  if (!stripped) return null;
  try {
    const decoded = decodeURIComponent(stripped);
    return decoded || null;
  } catch {
    return null;
  }
}

function findActiveRouteElement(targetPathname: string): HTMLElement | null {
  const containers = document.querySelectorAll<HTMLElement>('[data-route-key]');
  for (let i = containers.length - 1; i >= 0; i--) {
    if (containers[i].getAttribute('data-route-key') === targetPathname) {
      return containers[i];
    }
  }
  return null;
}

function findAnchorInsideContainer(container: HTMLElement, id: string): HTMLElement | null {
  const nodes = container.querySelectorAll<HTMLElement>('[id]');
  for (let i = 0; i < nodes.length; i++) {
    if (nodes[i].id === id) {
      return nodes[i];
    }
  }
  return null;
}

function measureFixedHeaderOffset(container: HTMLElement, target: HTMLElement): number {
  const header = document.querySelector<HTMLElement>('header');
  const headerHeight = header ? Math.ceil(header.getBoundingClientRect().height) : 80;

  let stickySubNavHeight = 0;
  const subNavs = container.querySelectorAll<HTMLElement>(
    'nav[aria-label="Chapter jump bar"], nav[aria-label="Business sections jump"]'
  );
  for (let i = 0; i < subNavs.length; i++) {
    const nav = subNavs[i];
    const rect = nav.getBoundingClientRect();
    if (rect.height > 0 && window.getComputedStyle(nav).position === 'sticky') {
      stickySubNavHeight = Math.max(stickySubNavHeight, Math.ceil(rect.height));
    }
  }

  // Only add sticky sub-nav height when scrolling to a target inside its section flow
  const includeSubNav = stickySubNavHeight > 0 && !target.closest('header');
  return headerHeight + (includeSubNav ? stickySubNavHeight : 0) + HASH_SCROLL_GAP_PX;
}

/**
 * Freezes the matched route element on mount so AnimatePresence can animate
 * the outgoing page cleanly before mounting the incoming route.
 */
function AnimatedOutlet({ onOpenInquiry }: MainLayoutOutletContext) {
  const currentOutlet = useOutlet({ onOpenInquiry });
  const [frozenOutlet] = useState(currentOutlet);
  return <>{frozenOutlet}</>;
}

function createPageVariants(
  mode: 'full' | 'balanced' | 'lite' | 'reduced',
  durationPage: number
) {
  if (mode === 'reduced') {
    return {
      initial: { opacity: 1, y: 0, scale: 1 },
      enter: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.01 } },
      exit: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.01 } },
    };
  }
  if (mode === 'lite') {
    return {
      initial: { opacity: 0, y: 6, scale: 1 },
      enter: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: durationPage, ease: CINEMATIC_EASE },
      },
      exit: {
        opacity: 0,
        y: -4,
        scale: 1,
        transition: { duration: Math.min(0.18, durationPage), ease: CINEMATIC_EASE },
      },
    };
  }
  return {
    initial: {
      opacity: 0,
      y: mode === 'full' ? 28 : 20,
      scale: mode === 'full' ? 0.986 : 0.992,
    },
    enter: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: durationPage,
        ease: CINEMATIC_EASE,
      },
    },
    exit: {
      opacity: 0,
      y: mode === 'full' ? -18 : -12,
      scale: mode === 'full' ? 1.006 : 0.998,
      transition: {
        duration: Math.max(0.22, durationPage * 0.56),
        ease: CINEMATIC_EASE,
      },
    },
  };
}

export default function MainLayout() {
  const { pathname, hash } = useLocation();
  const { mode, tokens, isTabVisible } = useMotionProfile();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const pageVariants = useMemo(
    () => createPageVariants(mode, tokens.durationPage),
    [mode, tokens.durationPage]
  );
  const [overlayState, setOverlayState] = useState<OverlayState>({
    active: 'none',
    isMenuExiting: false,
    exitToken: 0,
  });
  const [inquiryTargetId, setInquiryTargetId] = useState<string | undefined>(undefined);

  const activeOverlay = overlayState.active;
  const isMenuOpen = activeOverlay === 'menu';
  const isSearchOpen = activeOverlay === 'search';
  const isInquiryOpen = activeOverlay === 'inquiry';
  const hasBlockingOverlay = activeOverlay !== 'none' || overlayState.isMenuExiting;

  const overlayStateRef = useRef(overlayState);
  overlayStateRef.current = overlayState;
  const menuExitTimerRef = useRef<number | null>(null);

  const activePathnameRef = useRef(pathname);
  const activeHashRef = useRef(hash);
  const settledPathnameRef = useRef<string | null>(null);
  const prevPathnameRef = useRef(pathname);
  const prevHashRef = useRef(hash);
  const pendingHashRef = useRef<PendingHashScroll | null>(null);
  const scrollTokenRef = useRef(0);
  const scrollTimerRef = useRef<number | null>(null);
  const scrollRafOneRef = useRef<number | null>(null);
  const scrollRafTwoRef = useRef<number | null>(null);
  const lastAppSmoothScrollAtRef = useRef<number | null>(null);
  const cancelUserListenersRef = useRef<(() => void) | null>(null);
  const previousOverflowRef = useRef<string | null>(null);

  activePathnameRef.current = pathname;
  activeHashRef.current = hash;

  const clearMenuExitTimer = useCallback(() => {
    if (menuExitTimerRef.current !== null) {
      window.clearTimeout(menuExitTimerRef.current);
      menuExitTimerRef.current = null;
    }
  }, []);

  const isDesktopViewport = () =>
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.(DESKTOP_MEDIA_QUERY).matches);

  const setActiveOverlayAtomic = useCallback(
    (
      nextOrUpdater: ActiveOverlay | ((prev: ActiveOverlay) => ActiveOverlay),
      options?: { immediateMenuExit?: boolean }
    ) => {
      setOverlayState((prev) => {
        const next =
          typeof nextOrUpdater === 'function' ? nextOrUpdater(prev.active) : nextOrUpdater;
        if (next === prev.active) {
          if (options?.immediateMenuExit && prev.isMenuExiting) {
            return {
              active: prev.active,
              isMenuExiting: false,
              exitToken: prev.exitToken + 1,
            };
          }
          return prev;
        }

        const wasMenuOpen = prev.active === 'menu';
        const isNextMenuOpen = next === 'menu';

        if (isNextMenuOpen) {
          return {
            active: 'menu',
            isMenuExiting: false,
            exitToken: prev.exitToken + 1,
          };
        }

        if (wasMenuOpen) {
          const skipExitLock = Boolean(options?.immediateMenuExit || isDesktopViewport());
          return {
            active: next,
            isMenuExiting: !skipExitLock,
            exitToken: prev.exitToken + 1,
          };
        }

        if (options?.immediateMenuExit && prev.isMenuExiting) {
          return {
            active: next,
            isMenuExiting: false,
            exitToken: prev.exitToken + 1,
          };
        }

        return {
          active: next,
          isMenuExiting: prev.isMenuExiting,
          exitToken: prev.exitToken,
        };
      });
    },
    []
  );

  // Authoritative atomic overlay transitions — only one overlay can ever be open.
  const openSearch = useCallback(() => {
    setActiveOverlayAtomic('search');
  }, [setActiveOverlayAtomic]);

  const toggleSearch = useCallback(() => {
    setActiveOverlayAtomic((prev) => (prev === 'search' ? 'none' : 'search'));
  }, [setActiveOverlayAtomic]);

  const toggleMenu = useCallback(() => {
    setActiveOverlayAtomic((prev) => (prev === 'menu' ? 'none' : 'menu'));
  }, [setActiveOverlayAtomic]);

  const openInquiry = useCallback(
    (targetId?: string) => {
      setInquiryTargetId(targetId);
      setActiveOverlayAtomic('inquiry');
    },
    [setActiveOverlayAtomic]
  );

  const closeSearch = useCallback(() => {
    setActiveOverlayAtomic((prev) => (prev === 'search' ? 'none' : prev));
  }, [setActiveOverlayAtomic]);

  const closeInquiry = useCallback(() => {
    setActiveOverlayAtomic((prev) => (prev === 'inquiry' ? 'none' : prev));
  }, [setActiveOverlayAtomic]);

  const closeMenu = useCallback(() => {
    setActiveOverlayAtomic((prev) => (prev === 'menu' ? 'none' : prev));
  }, [setActiveOverlayAtomic]);

  const handleMenuExitComplete = useCallback(() => {
    clearMenuExitTimer();
    setOverlayState((prev) => {
      if (!prev.isMenuExiting) return prev;
      return {
        active: prev.active,
        isMenuExiting: false,
        exitToken: prev.exitToken + 1,
      };
    });
  }, [clearMenuExitTimer]);

  // Bounded safety timer so background scroll can never remain permanently locked
  // if an exit animation callback is skipped by the browser or Framer Motion.
  useEffect(() => {
    clearMenuExitTimer();
    if (!overlayState.isMenuExiting) return;

    const capturedToken = overlayState.exitToken;
    menuExitTimerRef.current = window.setTimeout(() => {
      menuExitTimerRef.current = null;
      setOverlayState((prev) => {
        if (!prev.isMenuExiting || prev.exitToken !== capturedToken) return prev;
        return {
          active: prev.active,
          isMenuExiting: false,
          exitToken: prev.exitToken + 1,
        };
      });
    }, MENU_EXIT_FALLBACK_MS);

    return clearMenuExitTimer;
  }, [overlayState.isMenuExiting, overlayState.exitToken, clearMenuExitTimer]);

  const clearScrollTimersAndListeners = useCallback(() => {
    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = null;
    }
    if (scrollRafOneRef.current !== null) {
      window.cancelAnimationFrame(scrollRafOneRef.current);
      scrollRafOneRef.current = null;
    }
    if (scrollRafTwoRef.current !== null) {
      window.cancelAnimationFrame(scrollRafTwoRef.current);
      scrollRafTwoRef.current = null;
    }
    if (cancelUserListenersRef.current) {
      cancelUserListenersRef.current();
      cancelUserListenersRef.current = null;
    }
  }, []);

  const cancelPendingScroll = useCallback(
    (options?: { interruptActiveScroll?: boolean }) => {
      scrollTokenRef.current += 1;
      pendingHashRef.current = null;
      clearScrollTimersAndListeners();

      if (
        options?.interruptActiveScroll &&
        lastAppSmoothScrollAtRef.current !== null &&
        performance.now() - lastAppSmoothScrollAtRef.current < APP_SMOOTH_SCROLL_WINDOW_MS
      ) {
        lastAppSmoothScrollAtRef.current = null;
        window.scrollTo({ top: window.scrollY, behavior: 'instant' });
      }
    },
    [clearScrollTimersAndListeners]
  );

  const isPendingRequestCurrent = useCallback(
    (targetPathname: string, expectedHash: string, token: number) => {
      const pending = pendingHashRef.current;
      return (
        pending !== null &&
        pending.token === token &&
        pending.pathname === targetPathname &&
        pending.hash === expectedHash &&
        scrollTokenRef.current === token &&
        activePathnameRef.current === targetPathname &&
        activeHashRef.current === expectedHash
      );
    },
    []
  );

  const attachUserScrollCancel = useCallback(
    (token: number) => {
      if (cancelUserListenersRef.current) {
        cancelUserListenersRef.current();
        cancelUserListenersRef.current = null;
      }

      const handleUserIntent = () => {
        if (pendingHashRef.current?.token === token) {
          cancelPendingScroll({ interruptActiveScroll: false });
        }
      };

      const handleKeyDown = (e: KeyboardEvent) => {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        if (USER_SCROLL_KEYS.has(e.key)) {
          handleUserIntent();
        }
      };

      window.addEventListener('wheel', handleUserIntent, { passive: true });
      window.addEventListener('touchstart', handleUserIntent, { passive: true });
      window.addEventListener('keydown', handleKeyDown);

      cancelUserListenersRef.current = () => {
        window.removeEventListener('wheel', handleUserIntent);
        window.removeEventListener('touchstart', handleUserIntent);
        window.removeEventListener('keydown', handleKeyDown);
      };
    },
    [cancelPendingScroll]
  );

  const performHashScroll = useCallback(
    (targetPathname: string, rawHash: string, token: number) => {
      const id = safeDecodeHashId(rawHash);
      if (!id) {
        if (pendingHashRef.current?.token === token) {
          cancelPendingScroll({ interruptActiveScroll: false });
        }
        return;
      }

      // If a blocking overlay (including exiting mobile drawer) still holds scroll lock,
      // wait until lock release before scrolling so window.scrollTo is not suppressed.
      const overlay = overlayStateRef.current;
      if (overlay.active !== 'none' || overlay.isMenuExiting) {
        return;
      }

      if (scrollRafOneRef.current !== null) {
        window.cancelAnimationFrame(scrollRafOneRef.current);
        scrollRafOneRef.current = null;
      }
      if (scrollRafTwoRef.current !== null) {
        window.cancelAnimationFrame(scrollRafTwoRef.current);
        scrollRafTwoRef.current = null;
      }

      // Wait two animation frames so overlay scroll-lock release and final layout settle.
      scrollRafOneRef.current = window.requestAnimationFrame(() => {
        scrollRafOneRef.current = null;
        if (!isPendingRequestCurrent(targetPathname, rawHash, token)) {
          return;
        }
        scrollRafTwoRef.current = window.requestAnimationFrame(() => {
          scrollRafTwoRef.current = null;
          if (!isPendingRequestCurrent(targetPathname, rawHash, token)) {
            return;
          }

          const container = findActiveRouteElement(targetPathname);
          if (!container) {
            cancelPendingScroll({ interruptActiveScroll: false });
            return;
          }

          const target = findAnchorInsideContainer(container, id);
          if (!target) {
            cancelPendingScroll({ interruptActiveScroll: false });
            return;
          }

          const offset = measureFixedHeaderOffset(container, target);
          const rect = target.getBoundingClientRect();
          const targetTop = Math.max(0, Math.round(window.scrollY + rect.top - offset));

          const prefersReducedMotion =
            window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

          // Clear pending state and user-intent listeners before issuing the scroll.
          pendingHashRef.current = null;
          clearScrollTimersAndListeners();
          lastAppSmoothScrollAtRef.current = prefersReducedMotion ? null : performance.now();
          window.scrollTo({
            top: targetTop,
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
          });
        });
      });
    },
    [cancelPendingScroll, clearScrollTimersAndListeners, isPendingRequestCurrent]
  );

  const requestHashScroll = useCallback(
    (rawHash: string, targetPathname = activePathnameRef.current) => {
      cancelPendingScroll({ interruptActiveScroll: true });
      const id = safeDecodeHashId(rawHash);
      if (!id) return;

      const token = scrollTokenRef.current;
      pendingHashRef.current = { pathname: targetPathname, hash: rawHash, token };
      attachUserScrollCancel(token);

      if (settledPathnameRef.current === targetPathname) {
        performHashScroll(targetPathname, rawHash, token);
        return;
      }

      // Bounded safety fallback in case enter animation completes without firing callback.
      // Only scroll early once the route container's enter transform has settled so
      // getBoundingClientRect() is not skewed by mid-animation y/scale offsets.
      const fallbackStartedAt = performance.now();
      const scheduleFallbackCheck = (delayMs: number) => {
        scrollTimerRef.current = window.setTimeout(() => {
          scrollTimerRef.current = null;
          if (!isPendingRequestCurrent(targetPathname, rawHash, token)) return;
          const container = findActiveRouteElement(targetPathname);
          if (!container) return;
          const transform = window.getComputedStyle(container).transform;
          const isStillAnimating = transform !== 'none' && transform !== '';
          if (isStillAnimating && performance.now() - fallbackStartedAt < 3500) {
            scheduleFallbackCheck(250);
            return;
          }
          settledPathnameRef.current = targetPathname;
          performHashScroll(targetPathname, rawHash, token);
        }, delayMs);
      };
      scheduleFallbackCheck(1200);
    },
    [cancelPendingScroll, attachUserScrollCancel, performHashScroll, isPendingRequestCurrent]
  );

  const handleEnterComplete = useCallback(
    (routePathname: string, definition: unknown) => {
      if (definition !== 'enter') return;
      if (activePathnameRef.current !== routePathname) return;

      settledPathnameRef.current = routePathname;
      const pending = pendingHashRef.current;
      if (
        pending &&
        pending.pathname === routePathname &&
        pending.hash === activeHashRef.current &&
        scrollTokenRef.current === pending.token
      ) {
        if (scrollTimerRef.current !== null) {
          window.clearTimeout(scrollTimerRef.current);
          scrollTimerRef.current = null;
        }
        performHashScroll(routePathname, pending.hash, pending.token);
      }
    },
    [performHashScroll]
  );

  const handleExitComplete = useCallback(() => {
    if (!activeHashRef.current) {
      cancelPendingScroll({ interruptActiveScroll: true });
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [cancelPendingScroll]);

  // Coordinate route transitions, stale overlay dismissal, and hash scrolling.
  useEffect(() => {
    const pathnameChanged = prevPathnameRef.current !== pathname;
    const hashChanged = prevHashRef.current !== hash;
    prevPathnameRef.current = pathname;
    prevHashRef.current = hash;

    if (pathnameChanged) {
      settledPathnameRef.current = null;
      setActiveOverlayAtomic('none');
      cancelPendingScroll({ interruptActiveScroll: true });
    } else if (hashChanged) {
      cancelPendingScroll({ interruptActiveScroll: true });
      if (hash) {
        setActiveOverlayAtomic((prev) => (prev === 'menu' ? 'none' : prev));
      }
    } else if (hash) {
      setActiveOverlayAtomic((prev) => (prev === 'menu' ? 'none' : prev));
    }

    if (hash) {
      requestHashScroll(hash, pathname);
    }

    return () => {
      if (pathnameChanged) {
        clearScrollTimersAndListeners();
      }
    };
  }, [
    pathname,
    hash,
    setActiveOverlayAtomic,
    requestHashScroll,
    cancelPendingScroll,
    clearScrollTimersAndListeners,
  ]);

  useEffect(() => {
    return () => {
      cancelPendingScroll({ interruptActiveScroll: false });
      clearMenuExitTimer();
    };
  }, [cancelPendingScroll, clearMenuExitTimer]);

  // Close mobile drawer automatically if viewport resizes to desktop breakpoint
  // and immediately release any exiting-drawer scroll lock since the drawer is hidden on desktop.
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mql = window.matchMedia(DESKTOP_MEDIA_QUERY);
    const handleChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setActiveOverlayAtomic((prev) => (prev === 'menu' ? 'none' : prev), {
          immediateMenuExit: true,
        });
      }
    };
    if (mql.matches) {
      setActiveOverlayAtomic((prev) => (prev === 'menu' ? 'none' : prev), {
        immediateMenuExit: true,
      });
    }
    mql.addEventListener('change', handleChange);
    return () => mql.removeEventListener('change', handleChange);
  }, [setActiveOverlayAtomic]);

  // Single centralized keyboard handler for Ctrl/Cmd+K toggle and Escape dismissal.
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing) return;

      if (
        (e.metaKey || e.ctrlKey) &&
        !e.altKey &&
        e.key.toLowerCase() === 'k'
      ) {
        e.preventDefault();
        toggleSearch();
      } else if (e.key === 'Escape' && activeOverlay !== 'none') {
        e.preventDefault();
        setActiveOverlayAtomic('none');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggleSearch, activeOverlay, setActiveOverlayAtomic]);

  // Single centralized body scroll lock covering both active overlays and the
  // exiting mobile navigation drawer so background never unlocks while mounted.
  useEffect(() => {
    if (hasBlockingOverlay) {
      if (previousOverflowRef.current === null) {
        previousOverflowRef.current = document.body.style.overflow;
      }
      document.body.style.overflow = 'hidden';
      return;
    }

    if (previousOverflowRef.current !== null) {
      document.body.style.overflow = previousOverflowRef.current;
      previousOverflowRef.current = null;
    }

    // Resume any hash scroll that was deferred while the mobile drawer finished exiting.
    const pending = pendingHashRef.current;
    if (
      pending &&
      settledPathnameRef.current === pending.pathname &&
      isPendingRequestCurrent(pending.pathname, pending.hash, pending.token)
    ) {
      performHashScroll(pending.pathname, pending.hash, pending.token);
    }
  }, [hasBlockingOverlay, isPendingRequestCurrent, performHashScroll]);

  useEffect(() => {
    return () => {
      if (previousOverflowRef.current !== null) {
        document.body.style.overflow = previousOverflowRef.current;
        previousOverflowRef.current = null;
      }
    };
  }, []);

  const handleRepeatHashScroll = useCallback(
    (hashId: string) => {
      requestHashScroll(`#${hashId}`, activePathnameRef.current);
    },
    [requestHashScroll]
  );

  return (
    <div
      className={`relative flex min-h-screen flex-col bg-[#070709] text-white selection:bg-[#E50914] selection:text-white light:bg-[#EEF2F7] ${
        isTabVisible ? '' : 'fu-tab-hidden'
      }`}
    >
      {/* Session-once Skippable Brand Preloader (#01) */}
      <ErrorBoundary fallback={null} label="BrandPreloader">
        <BrandPreloader />
      </ErrorBoundary>

      {/* Fine-Pointer Desktop Cursor Halo (#12) */}
      <ErrorBoundary fallback={null} label="CustomCursor">
        <CustomCursor disabled={hasBlockingOverlay} />
      </ErrorBoundary>

      {/* Scroll Progress Hairline Bar (#22) */}
      <ErrorBoundary fallback={null} label="ScrollProgressBar">
        <ScrollProgressBar />
      </ErrorBoundary>

      {/* Fixed Atmospheric Mesh Backdrop with Compositor-Only Drift (#15) */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div
          className={`absolute -left-[12%] -top-[10%] h-[520px] w-[520px] rounded-full bg-[#E50914]/14 blur-[150px] light:bg-rose-400/25 ${
            tokens.enableAmbientDrift ? 'fu-ambient-a will-change-transform' : ''
          }`}
        />
        <div
          className={`absolute right-[-8%] top-[28%] h-[460px] w-[460px] rounded-full bg-indigo-900/18 blur-[160px] light:bg-sky-300/35 ${
            tokens.enableAmbientDrift ? 'fu-ambient-b will-change-transform' : ''
          }`}
        />
        <div
          className={`absolute bottom-[-10%] left-[25%] h-[500px] w-[620px] rounded-full bg-rose-950/22 blur-[165px] light:bg-red-200/25 ${
            tokens.enableAmbientDrift ? 'fu-ambient-c will-change-transform' : ''
          }`}
        />
        {isDark && (
          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.65) 1px, transparent 0)',
              backgroundSize: '44px 44px',
            }}
          />
        )}
      </div>

      {/* Seamless Route Morph Light Sweep (#05) */}
      {mode !== 'reduced' && (
        <motion.div
          key={`sweep-${pathname}`}
          aria-hidden
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: [0, 1, 1], opacity: [1, 1, 0] }}
          transition={{ duration: 0.65, times: [0, 0.55, 1], ease: CINEMATIC_EASE }}
          className="pointer-events-none fixed inset-x-0 top-0 z-[90] h-[2px] origin-left bg-gradient-to-r from-[#E50914] via-red-500 to-transparent"
        />
      )}
      {(mode === 'full' || mode === 'balanced') && (
        <motion.div
          key={`shutter-${pathname}`}
          aria-hidden
          initial={{ opacity: 0.22, x: '-110%' }}
          animate={{ opacity: [0.22, 0.14, 0], x: '110%' }}
          transition={{ duration: 0.58, ease: CINEMATIC_EASE }}
          className="pointer-events-none fixed inset-y-0 left-0 z-[80] w-1/3 bg-gradient-to-r from-transparent via-[#E50914]/25 to-transparent light:via-[#DC2626]/14"
        />
      )}

      {/* Navigation */}
      <Navbar
        isMenuOpen={isMenuOpen}
        onToggleMenu={toggleMenu}
        onCloseMenu={closeMenu}
        onMenuExitComplete={handleMenuExitComplete}
        onOpenSearch={openSearch}
        onOpenInquiry={() => openInquiry()}
        onScrollToHash={handleRepeatHashScroll}
      />

      {/* Main Content Area with Frozen-Outlet Page Transitions */}
      <main
        className="relative z-10 flex-1"
        aria-hidden={isSearchOpen || isInquiryOpen ? true : undefined}
        inert={isSearchOpen || isInquiryOpen ? true : undefined}
      >
        <AnimatePresence mode="wait" onExitComplete={handleExitComplete}>
          <motion.div
            key={pathname}
            data-route-key={pathname}
            variants={pageVariants}
            initial="initial"
            animate="enter"
            exit="exit"
            onAnimationComplete={(definition) =>
              handleEnterComplete(pathname, definition)
            }
          >
            <ErrorBoundary label={`Route:${pathname}`}>
              <AnimatedOutlet onOpenInquiry={openInquiry} />
            </ErrorBoundary>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Global Interactive Modals */}
      <SearchModal isOpen={isSearchOpen} onClose={closeSearch} />
      <InquiryModal
        isOpen={isInquiryOpen}
        onClose={closeInquiry}
        defaultTargetId={inquiryTargetId}
      />

      {/* Global Footer */}
      <div className="relative z-10">
        <Footer onOpenInquiry={() => openInquiry()} />
      </div>
    </div>
  );
}
