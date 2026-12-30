import React from 'react';
import { ExternalLink, Globe, Instagram, Info } from 'lucide-react';
import {
  BusinessSocialConfig,
  FounderSocialConfig,
} from '../data/socialLinks';
import Ext from './Ext';

interface InstagramIconBadgeProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function InstagramIconBadge({
  size = 'md',
  className = '',
}: InstagramIconBadgeProps) {
  const sizeClass =
    size === 'sm'
      ? 'h-8 w-8 rounded-lg'
      : size === 'lg'
        ? 'h-12 w-12 rounded-2xl'
        : 'h-10 w-10 rounded-xl';
  const iconPx = size === 'sm' ? 15 : size === 'lg' ? 22 : 18;

  return (
    <span
      aria-hidden
      className={`dark-media grid shrink-0 place-items-center bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white shadow-lg ${sizeClass} ${className}`}
    >
      <Instagram size={iconPx} strokeWidth={2.2} />
    </span>
  );
}

interface FounderSocialSectionProps {
  social: FounderSocialConfig;
  className?: string;
}

export function FounderSocialSection({
  social,
  className = '',
}: FounderSocialSectionProps) {
  return (
    <div
      className={`rounded-2xl border border-[#303030] bg-[#141414] p-6 sm:p-7 ${className}`}
    >
      <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#E50914]">
        Connect With {social.firstName.toUpperCase()}
      </p>

      <div className="mt-4 flex flex-col flex-wrap items-start gap-4 sm:flex-row sm:items-center">
        <Ext
          href={social.instagram}
          aria-label={`Visit ${social.name} on Instagram (${social.handle}) — opens in a new tab`}
          className="group relative inline-flex w-full items-center gap-4 overflow-hidden rounded-xl border border-white/15 bg-[#1B1B1B] px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#dc2743]/70 hover:bg-[#222222] hover:shadow-[0_12px_30px_-10px_rgba(220,39,67,0.45)] sm:w-auto"
        >
          <InstagramIconBadge
            size="md"
            className="transition-transform duration-300 group-hover:scale-105"
          />

          <div className="min-w-0 pr-2">
            <p className="text-base font-extrabold tracking-tight text-white">
              {social.handle}
            </p>
            <p className="text-xs text-[#B3B3B3]">
              Instagram Profile · {social.name}
            </p>
          </div>

          <ExternalLink
            size={15}
            className="ml-auto shrink-0 text-white/50 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
          />
        </Ext>

        {social.portfolio && (
          <Ext
            href={social.portfolio}
            aria-label={`Visit ${social.name} personal portfolio website — opens in a new tab`}
            className="group relative inline-flex w-full items-center gap-4 overflow-hidden rounded-xl border border-white/15 bg-[#1B1B1B] px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E50914]/70 hover:bg-[#222222] hover:shadow-[0_12px_30px_-10px_rgba(229,9,20,0.4)] sm:w-auto"
          >
            <span
              aria-hidden
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#E50914]/15 text-[#E50914] ring-1 ring-[#E50914]/35 transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#E50914] group-hover:text-white"
            >
              <Globe size={18} />
            </span>

            <div className="min-w-0 pr-2">
              <p className="text-base font-extrabold tracking-tight text-white">
                Personal Portfolio Website
              </p>
              <p className="truncate text-xs text-[#B3B3B3]">
                {social.portfolio.replace(/^https?:\/\//, '').replace(/\/$/, '')}
              </p>
            </div>

            <ExternalLink
              size={15}
              className="ml-auto shrink-0 text-white/50 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
            />
          </Ext>
        )}
      </div>
    </div>
  );
}

interface BusinessSocialSectionProps {
  businessName: string;
  social?: BusinessSocialConfig;
}

export function BusinessSocialSection({
  businessName,
  social,
}: BusinessSocialSectionProps) {
  if (!social) return null;

  const isAssociated = Boolean(social.isAssociatedBrand);

  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-r from-white/[0.08] via-rose-500/[0.06] to-white/[0.03] p-6 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_20px_50px_-22px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.18)] md:p-8 light:border-slate-300/60 light:from-white/80 light:via-rose-50/60 light:to-white/75 light:shadow-[0_18px_42px_-20px_rgba(15,23,42,0.12)]">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#E50914]">
              {isAssociated ? 'Associated Brand Profile' : 'Follow Our Journey'}
            </span>
            {isAssociated && (
              <span className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/80">
                <Info size={11} className="text-[#E50914]" />
                Partner Brand Account
              </span>
            )}
          </div>

          <h3 className="text-xl font-extrabold tracking-tight text-white md:text-2xl">
            {isAssociated
              ? `${social.associatedBrandName} (${social.handle})`
              : `Connect with ${businessName} on Instagram`}
          </h3>

          <p className="max-w-2xl text-xs leading-relaxed text-[#B3B3B3] sm:text-sm">
            {isAssociated
              ? social.associationNote
              : `Stay updated with updates and visuals from ${businessName} via ${social.handle}.`}
          </p>
        </div>

        <Ext
          href={social.instagram}
          aria-label={
            isAssociated
              ? `View associated brand ${social.associatedBrandName} Instagram profile (${social.handle}) — opens in a new tab`
              : `Follow ${businessName} on Instagram (${social.handle}) — opens in a new tab`
          }
          className="group relative inline-flex shrink-0 items-center gap-3.5 rounded-xl border border-white/15 bg-[#1D1D1D] px-5 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#dc2743]/80 hover:bg-gradient-to-r hover:from-[#f09433]/15 hover:via-[#dc2743]/20 hover:to-[#bc1888]/20 hover:shadow-[0_14px_32px_-10px_rgba(220,39,67,0.45)]"
        >
          <InstagramIconBadge
            size="sm"
            className="transition-transform duration-300 group-hover:scale-105"
          />
          <div className="text-left">
            <span className="block text-sm font-extrabold leading-tight text-white">
              {isAssociated
                ? 'View Associated Brand Profile'
                : 'Follow on Instagram'}
            </span>
            <span className="block text-[11px] font-medium text-[#B3B3B3] group-hover:text-white/90 light:group-hover:text-slate-900">
              {social.handle}
            </span>
          </div>
          <ExternalLink
            size={15}
            className="ml-1 text-white/60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
          />
        </Ext>
      </div>
    </div>
  );
}
