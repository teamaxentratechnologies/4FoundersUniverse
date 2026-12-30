import React, { useState, useEffect } from 'react';

export const grad = (h: number, focalX = 30): string =>
  `radial-gradient(circle at ${focalX}% 25%, hsl(${h} 75% 42% / 0.85), transparent 65%), linear-gradient(135deg, hsl(${h} 45% 12%), #0d0d0d)`;

export const getInitials = (name: string): string =>
  name
    .split(' ')
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

interface ArtProps {
  src?: string | null;
  hue?: number;
  name: string;
  className?: string;
  big?: boolean;
  aspect?: string;
}

export default function Art({
  src,
  hue = 350,
  name,
  className = '',
  big = false,
}: ArtProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (src && !hasError) {
    return (
      <div className={`relative h-full w-full overflow-hidden bg-[#141414] ${className}`}>
        <img
          src={src}
          alt={name}
          loading="lazy"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover object-top transition duration-700 ease-out"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/40 via-transparent to-transparent" />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={name}
      className={`relative flex h-full w-full items-center justify-center overflow-hidden select-none ${className}`}
      style={{ background: grad(hue) }}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, rgba(255,255,255,0.15) 1px, transparent 1px)`,
          backgroundSize: '16px 16px',
        }}
      />
      <span
        className={`font-extrabold tracking-tight text-white/90 drop-shadow-md ${
          big ? 'text-6xl md:text-8xl' : 'text-2xl md:text-3xl'
        }`}
      >
        {getInitials(name)}
      </span>
    </div>
  );
}
