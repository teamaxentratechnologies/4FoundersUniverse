import React, { useEffect, useRef, useState } from 'react';
import { useMotionProfile } from '../../context/MotionProfileContext';

interface CustomCursorProps {
  disabled?: boolean;
}

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], summary, [data-cursor="expand"]';
const HIDDEN_INPUT_SELECTOR =
  'input, textarea, select, [contenteditable="true"], iframe, canvas';

const DESKTOP_WIDTH_QUERY = '(min-width: 1024px)';

/**
 * Subtle fine-pointer desktop cursor halo inspired by cinema lenses.
 * Leaves the native cursor intact, never blocks pointer events, hides and
 * detaches listeners below 1024px or over inputs/modals/canvases/touch devices,
 * and stops its RAF loop when idle.
 */
export default function CustomCursor({ disabled = false }: CustomCursorProps) {
  const { tokens, isFinePointer, isTouchDevice, isTabVisible } = useMotionProfile();
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(false);
  const [isDesktopWidth, setIsDesktopWidth] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return Boolean(window.matchMedia?.(DESKTOP_WIDTH_QUERY).matches);
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    try {
      const mql = window.matchMedia(DESKTOP_WIDTH_QUERY);
      setIsDesktopWidth(mql.matches);
      const onChange = (e: MediaQueryListEvent) => setIsDesktopWidth(e.matches);
      mql.addEventListener?.('change', onChange);
      return () => mql.removeEventListener?.('change', onChange);
    } catch {
      return undefined;
    }
  }, []);

  const enabled =
    tokens.enableCustomCursor &&
    isFinePointer &&
    !isTouchDevice &&
    isDesktopWidth &&
    !disabled &&
    isTabVisible;

  useEffect(() => {
    if (!enabled) {
      setActive(false);
      return;
    }

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let currentScale = 1;
    let targetScale = 1;
    let isVisible = false;
    let rafId = 0;

    const applyTransform = () => {
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${currentX - 18}px, ${currentY - 18}px, 0) scale(${currentScale})`;
        ringRef.current.style.opacity = isVisible ? '1' : '0';
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX - 3}px, ${targetY - 3}px, 0)`;
        dotRef.current.style.opacity = isVisible ? '0.9' : '0';
      }
    };

    const tick = () => {
      rafId = 0;
      const dx = targetX - currentX;
      const dy = targetY - currentY;
      const ds = targetScale - currentScale;
      currentX += dx * 0.18;
      currentY += dy * 0.18;
      currentScale += ds * 0.2;

      applyTransform();

      if (
        Math.abs(dx) > 0.25 ||
        Math.abs(dy) > 0.25 ||
        Math.abs(ds) > 0.01
      ) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') {
        isVisible = false;
        setActive(false);
        applyTransform();
        return;
      }

      const target = e.target instanceof Element ? e.target : null;
      if (target?.closest(HIDDEN_INPUT_SELECTOR)) {
        isVisible = false;
        setActive(false);
        applyTransform();
        return;
      }

      if (!isVisible) {
        currentX = e.clientX;
        currentY = e.clientY;
        isVisible = true;
        setActive(true);
      }
      targetX = e.clientX;
      targetY = e.clientY;

      const overInteractive = Boolean(target?.closest(INTERACTIVE_SELECTOR));
      targetScale = overInteractive ? 1.55 : 1;
      if (ringRef.current) {
        ringRef.current.dataset.hover = overInteractive ? 'true' : 'false';
      }
      scheduleTick();
    };

    const handlePointerLeave = () => {
      isVisible = false;
      setActive(false);
      applyTransform();
    };

    const handleWindowBlur = () => {
      isVisible = false;
      setActive(false);
      applyTransform();
    };

    const handlePointerDown = () => {
      targetScale = 0.85;
      scheduleTick();
    };

    const handlePointerUp = () => {
      targetScale = 1;
      scheduleTick();
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('blur', handleWindowBlur);
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('blur', handleWindowBlur);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      data-testid="custom-cursor"
      data-active={active ? 'true' : 'false'}
      className="pointer-events-none fixed inset-0 z-[95] hidden overflow-hidden lg:block"
    >
      <div
        ref={ringRef}
        className="h-9 w-9 rounded-full border border-[#E50914]/55 opacity-0 transition-[border-color,background-color] duration-200 will-change-transform data-[hover=true]:border-[#E50914] data-[hover=true]:bg-[#E50914]/12 light:border-[#DC2626]/55 light:data-[hover=true]:bg-[#DC2626]/10"
      />
      <div
        ref={dotRef}
        className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#E50914] opacity-0 will-change-transform light:bg-[#DC2626]"
      />
    </div>
  );
}
