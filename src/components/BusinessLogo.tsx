import React, { useEffect, useState } from 'react';
import {
  TrendingUp,
  Cpu,
  Wrench,
  Sprout,
  Store,
  FileStack,
  Factory,
  Truck,
  BatteryCharging,
} from 'lucide-react';
import { Business } from '../types';
import { grad } from './Art';

export type BusinessLogoSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'fill';

export interface BusinessLogoProps {
  src?: string | null;
  alt?: string;
  className?: string;
  containerClassName?: string;
  bgColor?: string;
  b?: Pick<
    Business,
    'name' | 'category' | 'hue' | 'logo' | 'logoBg' | 'logoInitials'
  >;
  size?: BusinessLogoSize;
  bordered?: boolean;
}

const CATEGORY_ICON_MAP = {
  'Financial Services': TrendingUp,
  'IT & Technology': Cpu,
  Automobile: Wrench,
  'Poultry & Agriculture': Sprout,
  'Food Retail': Store,
  'Paper Distribution': FileStack,
  Manufacturing: Factory,
  Transportation: Truck,
  'Battery Services': BatteryCharging,
} as const;

const SIZE_CONFIG: Record<
  BusinessLogoSize,
  {
    wrapper: string;
    icon: number;
    text: string;
  }
> = {
  xs: {
    wrapper: 'h-8 w-8 aspect-square rounded-lg',
    icon: 11,
    text: 'text-[8px]',
  },
  sm: {
    wrapper: 'h-10 w-10 sm:h-11 sm:w-11 aspect-square rounded-xl',
    icon: 13,
    text: 'text-[9px]',
  },
  md: {
    wrapper: 'h-14 w-14 sm:h-16 sm:w-16 aspect-square rounded-xl',
    icon: 16,
    text: 'text-[10px]',
  },
  lg: {
    wrapper: 'h-20 w-20 sm:h-24 sm:w-24 aspect-square rounded-2xl',
    icon: 22,
    text: 'text-xs',
  },
  xl: {
    wrapper: 'h-24 w-24 sm:h-28 sm:w-28 aspect-square rounded-2xl',
    icon: 26,
    text: 'text-sm',
  },
  fill: {
    wrapper: 'h-full w-full aspect-square rounded-2xl',
    icon: 18,
    text: 'text-[10px]',
  },
};

export function BusinessLogo({
  src,
  alt,
  className = '',
  containerClassName = '',
  bgColor,
  b,
  size = 'md',
  bordered = true,
}: BusinessLogoProps) {
  const resolvedSrc = src ?? b?.logo ?? null;
  const resolvedAlt = alt ?? (b ? `${b.name} official logo` : 'Business logo');
  const resolvedBg = bgColor ?? b?.logoBg;
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [resolvedSrc]);

  const sizing = SIZE_CONFIG[size];
  const borderClass = bordered ? 'border border-white/15' : '';

  if (resolvedSrc && !hasError) {
    return (
      <div
        className={`relative flex shrink-0 items-center justify-center overflow-hidden select-none bg-white/5 ${sizing.wrapper} ${borderClass} ${containerClassName}`}
        style={resolvedBg ? { backgroundColor: resolvedBg } : undefined}
      >
        <img
          src={resolvedSrc}
          alt={resolvedAlt}
          loading="lazy"
          decoding="async"
          draggable={false}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`h-full w-full max-h-full max-w-full rounded-[inherit] object-contain object-center ${className}`}
        />
      </div>
    );
  }

  if (!b) {
    return (
      <div
        role="img"
        aria-label={resolvedAlt}
        className={`relative flex shrink-0 items-center justify-center overflow-hidden select-none bg-white/5 text-white/70 ${sizing.wrapper} ${borderClass} ${containerClassName}`}
      >
        <Cpu size={sizing.icon} />
      </div>
    );
  }

  const Icon =
    CATEGORY_ICON_MAP[b.category as keyof typeof CATEGORY_ICON_MAP] || Cpu;

  return (
    <div
      role="img"
      aria-label={`${b.name} brand mark`}
      className={`relative flex shrink-0 flex-col items-center justify-center overflow-hidden select-none bg-white/5 text-white ${sizing.wrapper} ${borderClass} ${containerClassName}`}
      style={{ background: grad(b.hue, 25) }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] border border-white/15"
      />
      <Icon size={sizing.icon} className="text-white drop-shadow" />
      <span
        className={`mt-0.5 font-extrabold uppercase tracking-wider text-white/90 ${sizing.text}`}
      >
        {b.logoInitials}
      </span>
    </div>
  );
}

export default BusinessLogo;
