export type MotionMode = 'full' | 'balanced' | 'lite' | 'reduced';

export interface MotionModeTokens {
  mode: MotionMode;
  /** Standard UI entrance duration (seconds) */
  durationFast: number;
  durationBase: number;
  durationSlow: number;
  durationPage: number;
  durationModal: number;
  /** Stagger step between sibling cards/lines (seconds) */
  stagger: number;
  /** Parallax translation amplitude (px) */
  parallaxRange: number;
  /** Bounded 3D perspective card rotation (degrees) */
  tiltMaxDeg: number;
  /** Magnetic button inner displacement limit (px) */
  magneticMaxPx: number;
  /** Background particle canvas count (0 disables RAF loop) */
  particleCount: number;
  /** Maximum canvas pixel ratio cap */
  maxDpr: number;
  /** Enable interactive 3D WebGL scene when visible & supported */
  enable3D: boolean;
  /** Enable fine-pointer custom cursor aura */
  enableCustomCursor: boolean;
  /** Enable subtle pointer spotlight glow */
  enableSpotlight: boolean;
  /** Enable pinned horizontal scroll progress enhancement */
  enablePinnedScroll: boolean;
  /** Enable character/word kinetic typography reveals */
  enableKineticText: boolean;
  /** Enable clip-path mask wipe reveals */
  enableClipMask: boolean;
  /** Enable animated ambient gradient drift */
  enableAmbientDrift: boolean;
  /** Enable animated stat counters */
  enableCounters: boolean;
  /** Primary cinematic easing curve */
  ease: readonly [number, number, number, number];
}

export const MOTION_EASE_CINEMATIC = [0.22, 1, 0.36, 1] as const;
export const MOTION_EASE_SNAP = [0.16, 1, 0.3, 1] as const;

export const MOTION_TOKENS_BY_MODE: Record<MotionMode, MotionModeTokens> = {
  full: {
    mode: 'full',
    durationFast: 0.22,
    durationBase: 0.55,
    durationSlow: 0.85,
    durationPage: 0.48,
    durationModal: 0.28,
    stagger: 0.07,
    parallaxRange: 56,
    tiltMaxDeg: 6.5,
    magneticMaxPx: 5,
    particleCount: 68,
    maxDpr: 2,
    enable3D: true,
    enableCustomCursor: true,
    enableSpotlight: true,
    enablePinnedScroll: true,
    enableKineticText: true,
    enableClipMask: true,
    enableAmbientDrift: true,
    enableCounters: true,
    ease: MOTION_EASE_CINEMATIC,
  },
  balanced: {
    mode: 'balanced',
    durationFast: 0.2,
    durationBase: 0.45,
    durationSlow: 0.65,
    durationPage: 0.38,
    durationModal: 0.22,
    stagger: 0.055,
    parallaxRange: 30,
    tiltMaxDeg: 4,
    magneticMaxPx: 3.5,
    particleCount: 34,
    maxDpr: 1.25,
    enable3D: true,
    enableCustomCursor: true,
    enableSpotlight: true,
    enablePinnedScroll: true,
    enableKineticText: true,
    enableClipMask: true,
    enableAmbientDrift: true,
    enableCounters: true,
    ease: MOTION_EASE_CINEMATIC,
  },
  lite: {
    mode: 'lite',
    durationFast: 0.16,
    durationBase: 0.28,
    durationSlow: 0.38,
    durationPage: 0.22,
    durationModal: 0.18,
    stagger: 0.03,
    parallaxRange: 0,
    tiltMaxDeg: 0,
    magneticMaxPx: 0,
    particleCount: 0,
    maxDpr: 1,
    enable3D: false,
    enableCustomCursor: false,
    enableSpotlight: false,
    enablePinnedScroll: false,
    enableKineticText: false,
    enableClipMask: false,
    enableAmbientDrift: false,
    enableCounters: true,
    ease: MOTION_EASE_SNAP,
  },
  reduced: {
    mode: 'reduced',
    durationFast: 0.01,
    durationBase: 0.01,
    durationSlow: 0.01,
    durationPage: 0.01,
    durationModal: 0.01,
    stagger: 0,
    parallaxRange: 0,
    tiltMaxDeg: 0,
    magneticMaxPx: 0,
    particleCount: 0,
    maxDpr: 1,
    enable3D: false,
    enableCustomCursor: false,
    enableSpotlight: false,
    enablePinnedScroll: false,
    enableKineticText: false,
    enableClipMask: false,
    enableAmbientDrift: false,
    enableCounters: false,
    ease: MOTION_EASE_SNAP,
  },
};

export interface WebGlProbeResult {
  supported: boolean;
  isSoftwareGl: boolean;
}

let cachedProbe: WebGlProbeResult | null = null;

/**
 * Probes WebGL2 support and software rasterizer status once without leaving
 * an active context allocated. Software GL status is used strictly for
 * rendering cost (DPR, antialiasing, pacing), never to alter domain content.
 */
export function probeWebGl(): WebGlProbeResult {
  if (cachedProbe) return cachedProbe;
  if (typeof document === 'undefined') {
    return { supported: false, isSoftwareGl: true };
  }
  try {
    const canvas = document.createElement('canvas');
    const gl =
      (canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) as WebGL2RenderingContext | null) ||
      (canvas.getContext('webgl') as WebGLRenderingContext | null);
    if (!gl) {
      cachedProbe = { supported: false, isSoftwareGl: true };
      return cachedProbe;
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const rendererString = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(
      rendererString
    );
    cachedProbe = { supported: true, isSoftwareGl };
    return cachedProbe;
  } catch {
    cachedProbe = { supported: false, isSoftwareGl: true };
    return cachedProbe;
  }
}

export function detectClipPathSupport(): boolean {
  if (typeof CSS === 'undefined' || typeof CSS.supports !== 'function') {
    return true;
  }
  return (
    CSS.supports('clip-path', 'inset(0% 0% 0% 0%)') ||
    CSS.supports('-webkit-clip-path', 'inset(0% 0% 0% 0%)')
  );
}

export function detectInitialMotionMode(): {
  mode: MotionMode;
  isTouchDevice: boolean;
  isFinePointer: boolean;
  supportsWebGl: boolean;
  isSoftwareGl: boolean;
  prefersReducedMotion: boolean;
} {
  if (typeof window === 'undefined') {
    return {
      mode: 'balanced',
      isTouchDevice: false,
      isFinePointer: true,
      supportsWebGl: false,
      isSoftwareGl: true,
      prefersReducedMotion: false,
    };
  }

  const prefersReducedMotion = Boolean(
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );
  const isFinePointer = Boolean(
    window.matchMedia?.('(hover: hover) and (pointer: fine)').matches
  );
  const isCoarsePointer = Boolean(
    window.matchMedia?.('(pointer: coarse)').matches
  );
  const isTouchDevice = isCoarsePointer || !isFinePointer;
  const viewportWidth = window.innerWidth || 1440;

  if (prefersReducedMotion) {
    return {
      mode: 'reduced',
      isTouchDevice,
      isFinePointer,
      supportsWebGl: false,
      isSoftwareGl: true,
      prefersReducedMotion: true,
    };
  }

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  const saveData = Boolean(nav.connection?.saveData);
  const cores = typeof nav.hardwareConcurrency === 'number' ? nav.hardwareConcurrency : null;
  const memory = typeof nav.deviceMemory === 'number' ? nav.deviceMemory : null;

  if (saveData || (cores !== null && cores <= 2) || (memory !== null && memory <= 2)) {
    return {
      mode: 'lite',
      isTouchDevice,
      isFinePointer,
      supportsWebGl: false,
      isSoftwareGl: true,
      prefersReducedMotion: false,
    };
  }

  const probe = probeWebGl();

  // Narrow mobile or coarse-pointer devices default conservatively to balanced/lite
  if (viewportWidth < 640 || isCoarsePointer) {
    const mobileCapable =
      probe.supported &&
      !probe.isSoftwareGl &&
      (cores === null || cores >= 4) &&
      (memory === null || memory >= 4);
    return {
      mode: mobileCapable ? 'balanced' : 'lite',
      isTouchDevice,
      isFinePointer,
      supportsWebGl: probe.supported,
      isSoftwareGl: probe.isSoftwareGl,
      prefersReducedMotion: false,
    };
  }

  // Desktop / tablet landscape
  if (!probe.supported) {
    return {
      mode: 'lite',
      isTouchDevice,
      isFinePointer,
      supportsWebGl: false,
      isSoftwareGl: true,
      prefersReducedMotion: false,
    };
  }

  // Software GL or unknown/moderate hardware defaults conservatively to balanced
  // unless strong hardware hints and real GPU are present.
  const strongHardware =
    !probe.isSoftwareGl &&
    isFinePointer &&
    viewportWidth >= 1024 &&
    (cores === null || cores >= 6) &&
    (memory === null || memory >= 6);

  return {
    mode: strongHardware ? 'full' : 'balanced',
    isTouchDevice,
    isFinePointer,
    supportsWebGl: probe.supported,
    isSoftwareGl: probe.isSoftwareGl,
    prefersReducedMotion: false,
  };
}
