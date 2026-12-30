import React, { useEffect, useRef } from 'react';
import { useMotionProfile } from '../../context/MotionProfileContext';
import { useTheme } from '../../context/ThemeContext';

interface ParticleUniverseProps {
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseRadius: number;
  isAccent: boolean;
  alpha: number;
}

/**
 * Interactive HTML5 Canvas 2D starfield and constellation backdrop (#02).
 * Scales particle count by motion profile, caps DPR, responds smoothly to
 * mouse gravity on fine-pointer desktops, and automatically pauses when
 * offscreen or when the browser tab is hidden.
 */
export default function ParticleUniverse({ className = '' }: ParticleUniverseProps) {
  const { tokens, isTabVisible, isFinePointer } = useMotionProfile();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const count = tokens.particleCount;

  useEffect(() => {
    if (count <= 0) return;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext('2d', { alpha: true });
    } catch {
      return;
    }
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isInView = true;
    let pointerX = -9999;
    let pointerY = -9999;
    let pointerActive = false;

    const particles: Particle[] = [];

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, tokens.maxDpr);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles.length = 0;
      for (let i = 0; i < count; i++) {
        const isAccent = i % 5 === 0;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.24,
          baseRadius: isAccent ? 1.8 + Math.random() * 1.4 : 0.8 + Math.random() * 1.1,
          isAccent,
          alpha: isAccent ? 0.55 + Math.random() * 0.35 : 0.22 + Math.random() * 0.38,
        });
      }
    };

    const drawFrame = () => {
      rafId = 0;
      if (!isInView || !isTabVisible) return;

      ctx.clearRect(0, 0, width, height);

      const maxDist = width < 768 ? 90 : 128;
      const maxDistSq = maxDist * maxDist;
      const dotColor = isDark ? '245, 245, 248' : '30, 41, 59';
      const accentColor = isDark ? '229, 9, 20' : '220, 38, 38';

      // Update positions with subtle ambient drift + gravitational pointer pull
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (pointerActive && isFinePointer) {
          const dx = pointerX - p.x;
          const dy = pointerY - p.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > 16 && distSq < 26000) {
            const force = (1 - distSq / 26000) * 0.018;
            p.vx += (dx / Math.sqrt(distSq)) * force;
            p.vy += (dy / Math.sqrt(distSq)) * force;
          }
        }

        // Gentle damping keeps motion silky and calm
        p.vx *= 0.992;
        p.vy *= 0.992;
        const speed = Math.hypot(p.vx, p.vy);
        if (speed < 0.08) {
          p.vx += (Math.random() - 0.5) * 0.03;
          p.vy += (Math.random() - 0.5) * 0.03;
        } else if (speed > 0.85) {
          p.vx = (p.vx / speed) * 0.85;
          p.vy = (p.vy / speed) * 0.85;
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -12) p.x = width + 12;
        else if (p.x > width + 12) p.x = -12;
        if (p.y < -12) p.y = height + 12;
        else if (p.y > height + 12) p.y = -12;
      }

      // Draw subtle constellation lines
      ctx.lineWidth = 0.7;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxDistSq) {
            const ratio = 1 - distSq / maxDistSq;
            const useAccent = a.isAccent || b.isAccent;
            ctx.strokeStyle = useAccent
              ? `rgba(${accentColor}, ${(ratio * (isDark ? 0.24 : 0.16)).toFixed(3)})`
              : `rgba(${dotColor}, ${(ratio * (isDark ? 0.11 : 0.08)).toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw particle stars
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        ctx.fillStyle = p.isAccent
          ? `rgba(${accentColor}, ${p.alpha.toFixed(2)})`
          : `rgba(${dotColor}, ${(p.alpha * (isDark ? 0.75 : 0.35)).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.baseRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(drawFrame);
    };

    const startLoop = () => {
      if (!rafId && isInView && isTabVisible) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        pointerX = x;
        pointerY = y;
        pointerActive = true;
      } else {
        pointerActive = false;
      }
    };

    const onPointerLeave = () => {
      pointerActive = false;
    };

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          isInView = entries[0]?.isIntersecting ?? true;
          if (isInView) startLoop();
          else stopLoop();
        },
        { threshold: 0.01 }
      );
      observer.observe(container);
    }

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(container);
    } else {
      window.addEventListener('resize', resize, { passive: true });
    }

    try {
      resize();
      startLoop();
    } catch {
      stopLoop();
    }

    if (isFinePointer) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.addEventListener('pointerleave', onPointerLeave);
    }

    return () => {
      stopLoop();
      observer?.disconnect();
      if (resizeObserver) {
        resizeObserver.disconnect();
      } else {
        window.removeEventListener('resize', resize);
      }
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [count, tokens.maxDpr, isTabVisible, isFinePointer, isDark]);

  // Static atmospheric radial stars when particle loop is disabled (lite / reduced)
  if (count <= 0) {
    return (
      <div
        aria-hidden="true"
        data-testid="particle-universe-static"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
        style={{
          backgroundImage: isDark
            ? 'radial-gradient(circle at 20% 25%, rgba(229,9,20,0.12) 0%, transparent 45%), radial-gradient(circle at 80% 35%, rgba(255,255,255,0.06) 0%, transparent 40%)'
            : 'radial-gradient(circle at 20% 25%, rgba(220,38,38,0.08) 0%, transparent 45%), radial-gradient(circle at 80% 35%, rgba(56,189,248,0.1) 0%, transparent 40%)',
        }}
      />
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-testid="particle-universe"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
