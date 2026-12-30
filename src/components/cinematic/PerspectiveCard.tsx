import React, { useRef } from 'react';
import { useMotionProfile } from '../../context/MotionProfileContext';

interface PerspectiveCardProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Bounded 3D perspective tilt wrapper with specular glare reflection (#09).
 * Flat and zero-overhead on touch devices, keyboard focus, lite, and reduced modes.
 * Updates DOM transforms directly via refs so React never re-renders on hover.
 */
export default function PerspectiveCard({
  children,
  className = '',
}: PerspectiveCardProps) {
  const { tokens, isFinePointer, isTouchDevice } = useMotionProfile();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const glareRef = useRef<HTMLDivElement | null>(null);

  const enabled =
    tokens.tiltMaxDeg > 0 && isFinePointer && !isTouchDevice;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enabled || e.pointerType !== 'mouse') return;
    const stage = stageRef.current;
    const card = cardRef.current;
    if (!stage || !card) return;

    const rect = stage.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    const rotY = (px - 0.5) * 2 * tokens.tiltMaxDeg;
    const rotX = (0.5 - py) * 2 * tokens.tiltMaxDeg;

    card.style.transition = 'transform 90ms ease-out';
    card.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(6px)`;

    if (glareRef.current) {
      glareRef.current.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
      glareRef.current.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
      glareRef.current.style.opacity = '1';
    }
  };

  const reset = () => {
    const card = cardRef.current;
    if (card) {
      card.style.transition = 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)';
      card.style.transform = 'rotateX(0deg) rotateY(0deg) translateZ(0px)';
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = '0';
    }
  };

  if (!enabled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      className={`fu-perspective-stage ${className}`}
    >
      <div
        ref={cardRef}
        className="relative h-full w-full will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {children}
        <div
          ref={glareRef}
          aria-hidden="true"
          className="fu-card-glare pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-300"
        />
      </div>
    </div>
  );
}
