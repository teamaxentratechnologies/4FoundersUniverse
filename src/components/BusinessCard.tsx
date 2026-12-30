import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Business } from '../types';
import { getFounder } from '../data/founders';
import Art from './Art';
import BusinessLogo from './BusinessLogo';
import PerspectiveCard from './cinematic/PerspectiveCard';
import SpotlightSurface from './cinematic/SpotlightSurface';

interface BusinessCardProps {
  b: Business;
  className?: string;
}

export default function BusinessCard({ b, className = '' }: BusinessCardProps) {
  const associatedFounders = b.founderIds.map(getFounder).filter(Boolean);
  const location = useLocation();
  const returnState =
    location.pathname === '/businesses' ||
    location.pathname.startsWith('/founders/') ||
    location.pathname.startsWith('/founder/')
      ? { from: `${location.pathname}${location.search}` }
      : undefined;

  return (
    <PerspectiveCard className={className}>
      <motion.div
        whileHover={{ y: -5 }}
        whileTap={{ scale: 0.985 }}
        transition={{ type: 'spring', stiffness: 340, damping: 26 }}
        className="h-full w-full"
      >
        <SpotlightSurface className="h-full w-full rounded-2xl">
          <Link
            to={`/businesses/${b.id}`}
            state={returnState}
            aria-label={`Explore business profile of ${b.name}, ${b.category}`}
            className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-2xl backdrop-saturate-150 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.18)] transition-all duration-500 hover:border-white/35 hover:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] light:border-slate-300/80 light:bg-white/72 light:shadow-[0_18px_40px_-20px_rgba(15,23,42,0.16),inset_0_1px_0_rgba(255,255,255,0.95)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
          >
        {/* Cover Image Banner */}
        <div className="relative h-44 w-full overflow-hidden bg-black/30">
          <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105">
            <Art
              src={b.coverImage}
              hue={b.hue}
              name={b.name}
              className="opacity-95"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/15 light:from-slate-900/50 light:via-transparent light:to-transparent" />

          {/* Quick Launch Arrow */}
          <span className="dark-media absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full bg-[#E50914] text-white opacity-0 shadow-lg transition-all duration-300 group-hover:scale-105 group-hover:opacity-100">
            <ArrowUpRight size={15} />
          </span>
        </div>

        {/* Card Body */}
        <div className="relative -mt-9 flex flex-1 flex-col px-5 pb-5">
          {/* Brand Logo Emblem */}
          <BusinessLogo
            b={b}
            size="md"
            containerClassName="mb-3.5 bg-gray-800 shadow-xl ring-2 ring-[#1F1F1F] transition-transform duration-300 group-hover:scale-105 light:bg-slate-100 light:ring-white"
          />

          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E50914]">
            {b.category}
          </p>

          <h3 className="mt-1 text-xl font-extrabold tracking-tight text-white">
            {b.name}
          </h3>

          <p className="serif mt-1 line-clamp-1 text-sm italic text-white/85">
            {b.tagline}
          </p>

          <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#B3B3B3]">
            {b.description}
          </p>

          {/* Footer: Associated Founder & Action */}
          <div className="mt-auto flex items-center justify-between border-t border-[#303030]/60 pt-4">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {associatedFounders.map((f) => (
                  <div
                    key={f!.id}
                    title={`Led by ${f!.name}`}
                    className="h-7 w-7 overflow-hidden rounded-full border-2 border-[#1F1F1F] bg-[#141414]"
                  >
                    <Art
                      src={f!.profileImage}
                      hue={f!.hue}
                      name={f!.name}
                      className="text-[9px]"
                    />
                  </div>
                ))}
              </div>
              <span className="text-[11px] text-[#B3B3B3]">
                {associatedFounders[0]?.name}
              </span>
            </div>

            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#B3B3B3] transition-colors duration-200 group-hover:text-[#E50914]">
              <span>View Profile</span>
              <ArrowUpRight size={13} />
            </span>
          </div>
        </div>
          </Link>
        </SpotlightSurface>
      </motion.div>
    </PerspectiveCard>
  );
}
