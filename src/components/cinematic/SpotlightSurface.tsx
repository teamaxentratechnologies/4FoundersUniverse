import React, { useRef } from 'react';
import { useMotionProfile } from '../../context/MotionProfileContext';

interface SpotlightSurfaceProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Zero-re-render pointer spotlight layer (#14).
 * Writes --spot-x and --spot-y directly on the DOM node so React never
 * re-renders on pointer move. Disabled on touch, lite, and reduced modes.
 */
export default function SpotlightSurface({
  children,
  className = '',
}: SpotlightSurfaceProps) {
  const { tokens, isFinePointer, isTouchDevice } = useMotionProfile();
  const ref = useRef<HTMLDivElement | null>(null);
  const layerRef = useRef<HTMLDivElement | null>(null);

  const enabled =
    tokens.enableSpotlight && isFinePointer && !isTouchDevice;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enabled || e.pointerType !== 'mouse') return;
    const host = ref.current;
    const layer = layerRef.current;
    if (!host || !layer) return;
    const rect = host.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    layer.style.setProperty('--spot-x', `${x.toFixed(1)}px`);
    layer.style.setProperty('--spot-y', `${y.toFixed(1)}px`);
    layer.style.opacity = '1';
  };

  const handlePointerLeave = () => {
    if (layerRef.current) {
      layerRef.current.style.opacity = '0';
    }
  };

  return (
    <div
      ref={ref}
      onPointerMove={enabled ? handlePointerMove : undefined}
      onPointerLeave={enabled ? handlePointerLeave : undefined}
      className={`relative overflow-hidden ${className}`}
    >
      {enabled && (
        <div
          ref={layerRef}
          aria-hidden="true"
          className="fu-spotlight-layer pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300"
        />
      )}
      {children}
    </div>
  );
}
