import React, { useRef } from 'react';
import { useMotionProfile } from '../../context/MotionProfileContext';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Subtle magnetic inner displacement wrapper (#11).
 * The outer hit zone stays completely stationary for reliable clicking and
 * keyboard focus; only fine-pointer desktop interactions in full/balanced modes
 * displace the inner content smoothly within bounded pixel limits.
 */
export default function MagneticButton({
  children,
  className = '',
  strength = 1,
}: MagneticButtonProps) {
  const { tokens, isFinePointer, isTouchDevice } = useMotionProfile();
  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  const enabled =
    tokens.magneticMaxPx > 0 && isFinePointer && !isTouchDevice;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enabled || e.pointerType !== 'mouse') return;
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const rect = outer.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    const limit = tokens.magneticMaxPx * strength;
    const tx = Math.max(-limit, Math.min(limit, relX * limit));
    const ty = Math.max(-limit, Math.min(limit, relY * limit));

    inner.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
  };

  const resetPosition = () => {
    if (innerRef.current) {
      innerRef.current.style.transform = 'translate3d(0px, 0px, 0px)';
    }
  };

  return (
    <div
      ref={outerRef}
      onPointerMove={enabled ? handlePointerMove : undefined}
      onPointerLeave={enabled ? resetPosition : undefined}
      className={`inline-block ${className}`}
    >
      <div
        ref={innerRef}
        className={
          enabled
            ? 'transition-transform duration-200 ease-out will-change-transform'
            : ''
        }
      >
        {children}
      </div>
    </div>
  );
}
