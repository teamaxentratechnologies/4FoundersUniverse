import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  MOTION_TOKENS_BY_MODE,
  type MotionMode,
  type MotionModeTokens,
  detectClipPathSupport,
  detectInitialMotionMode,
} from '../utils/motionTokens';

interface MotionProfileContextValue {
  mode: MotionMode;
  tokens: MotionModeTokens;
  prefersReducedMotion: boolean;
  isTabVisible: boolean;
  isTouchDevice: boolean;
  isFinePointer: boolean;
  supportsWebGl: boolean;
  isSoftwareGl: boolean;
  supportsClipPath: boolean;
  /** Allows controlled runtime override (null restores automatic detection). */
  setModeOverride: (mode: MotionMode | null) => void;
  /** Reports a severe runtime failure (e.g. fatal graphics failure) to gracefully step down. */
  reportGraphicsFailure: () => void;
}

const MotionProfileContext = createContext<MotionProfileContextValue | undefined>(
  undefined
);

const MODE_ORDER: readonly MotionMode[] = ['full', 'balanced', 'lite', 'reduced'];

function stepDownMode(current: MotionMode): MotionMode {
  const idx = MODE_ORDER.indexOf(current);
  if (idx === -1 || idx >= 2) return current;
  return MODE_ORDER[idx + 1];
}

const SAFE_FALLBACK_INIT = {
  mode: 'lite' as MotionMode,
  isTouchDevice: false,
  isFinePointer: true,
  supportsWebGl: false,
  isSoftwareGl: true,
  prefersReducedMotion: false,
};

export function MotionProfileProvider({ children }: { children: React.ReactNode }) {
  const initial = useMemo(() => {
    try {
      return detectInitialMotionMode();
    } catch {
      return SAFE_FALLBACK_INIT;
    }
  }, []);
  const supportsClipPath = useMemo(() => {
    try {
      return detectClipPathSupport();
    } catch {
      return false;
    }
  }, []);

  const [autoMode, setAutoMode] = useState<MotionMode>(initial.mode);
  const [modeOverride, setModeOverride] = useState<MotionMode | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(
    initial.prefersReducedMotion
  );
  const [isTouchDevice, setIsTouchDevice] = useState<boolean>(initial.isTouchDevice);
  const [isFinePointer, setIsFinePointer] = useState<boolean>(initial.isFinePointer);
  const [isTabVisible, setIsTabVisible] = useState<boolean>(() =>
    typeof document === 'undefined' ? true : document.visibilityState !== 'hidden'
  );
  const [webglAvailable, setWebglAvailable] = useState<boolean>(initial.supportsWebGl);

  const hasDowngradedRef = useRef(false);

  // Respect system reduced-motion strictly, even over manual override.
  const effectiveMode: MotionMode = prefersReducedMotion
    ? 'reduced'
    : modeOverride ?? autoMode;

  useEffect(() => {
    try {
      document.documentElement.dataset.motionMode = effectiveMode;
    } catch {
      // Ignore if dataset is unavailable in restricted contexts.
    }
  }, [effectiveMode]);

  // Listen for live system preference, pointer capability, and tab visibility changes.
  useEffect(() => {
    if (typeof window === 'undefined') return;

    try {
      const rmQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
      const fpQuery = window.matchMedia?.('(hover: hover) and (pointer: fine)');
      const cpQuery = window.matchMedia?.('(pointer: coarse)');

      const onRmChange = (e: MediaQueryListEvent) => {
        setPrefersReducedMotion(e.matches);
        if (!e.matches) {
          try {
            setAutoMode(detectInitialMotionMode().mode);
          } catch {
            setAutoMode('lite');
          }
        }
      };

      const onPointerChange = () => {
        const fine = Boolean(fpQuery?.matches);
        const coarse = Boolean(cpQuery?.matches);
        setIsFinePointer(fine);
        setIsTouchDevice(coarse || !fine);
      };

      const onVisibilityChange = () => {
        setIsTabVisible(document.visibilityState !== 'hidden');
      };

      rmQuery?.addEventListener?.('change', onRmChange);
      fpQuery?.addEventListener?.('change', onPointerChange);
      cpQuery?.addEventListener?.('change', onPointerChange);
      document.addEventListener('visibilitychange', onVisibilityChange);

      return () => {
        rmQuery?.removeEventListener?.('change', onRmChange);
        fpQuery?.removeEventListener?.('change', onPointerChange);
        cpQuery?.removeEventListener?.('change', onPointerChange);
        document.removeEventListener('visibilitychange', onVisibilityChange);
      };
    } catch {
      return undefined;
    }
  }, []);

  // Passive sustained dropped-frame watchdog: downgrades at most once per session
  // only when the tab is actively visible and NOT running software WebGL.
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      !isTabVisible ||
      effectiveMode === 'reduced' ||
      effectiveMode === 'lite' ||
      initial.isSoftwareGl ||
      hasDowngradedRef.current
    ) {
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();
    let slowStreak = 0;
    let sampleCount = 0;
    let cancelled = false;

    const sample = (now: number) => {
      if (cancelled) return;
      const dt = now - lastTime;
      lastTime = now;
      sampleCount += 1;

      // Ignore first 3 warm-up frames and huge background pauses (> 250ms)
      if (sampleCount > 3 && dt < 250) {
        if (dt > 52) {
          slowStreak += 1;
        } else {
          slowStreak = Math.max(0, slowStreak - 1);
        }

        if (slowStreak >= 14) {
          hasDowngradedRef.current = true;
          setAutoMode((prev) => stepDownMode(prev));
          return;
        }
      }

      if (sampleCount < 90) {
        rafId = window.requestAnimationFrame(sample);
      }
    };

    rafId = window.requestAnimationFrame(sample);
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
    };
  }, [effectiveMode, isTabVisible, initial.isSoftwareGl]);

  const reportGraphicsFailure = useCallback(() => {
    setWebglAvailable(false);
    setAutoMode((prev) => (prev === 'full' ? 'balanced' : prev));
  }, []);

  const tokens = useMemo<MotionModeTokens>(() => {
    const base = MOTION_TOKENS_BY_MODE[effectiveMode];
    if (!webglAvailable && base.enable3D) {
      return { ...base, enable3D: false };
    }
    if (!supportsClipPath && base.enableClipMask) {
      return { ...base, enableClipMask: false };
    }
    return base;
  }, [effectiveMode, webglAvailable, supportsClipPath]);

  const value = useMemo<MotionProfileContextValue>(
    () => ({
      mode: effectiveMode,
      tokens,
      prefersReducedMotion,
      isTabVisible,
      isTouchDevice,
      isFinePointer,
      supportsWebGl: webglAvailable,
      isSoftwareGl: initial.isSoftwareGl,
      supportsClipPath,
      setModeOverride,
      reportGraphicsFailure,
    }),
    [
      effectiveMode,
      tokens,
      prefersReducedMotion,
      isTabVisible,
      isTouchDevice,
      isFinePointer,
      webglAvailable,
      initial.isSoftwareGl,
      supportsClipPath,
      reportGraphicsFailure,
    ]
  );

  return (
    <MotionProfileContext.Provider value={value}>
      {children}
    </MotionProfileContext.Provider>
  );
}

export function useMotionProfile(): MotionProfileContextValue {
  const ctx = useContext(MotionProfileContext);
  if (!ctx) {
    throw new Error('useMotionProfile must be used within a MotionProfileProvider');
  }
  return ctx;
}
