import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Briefcase } from 'lucide-react';
import { Founder } from '../types';
import Art from './Art';
import PerspectiveCard from './cinematic/PerspectiveCard';
import SpotlightSurface from './cinematic/SpotlightSurface';

interface FounderCardProps {
  f: Founder;
  i?: number;
  className?: string;
}

export default function FounderCard({ f, i = 0, className = '' }: FounderCardProps) {
  const serial = String(i + 1).padStart(2, '0');
  const location = useLocation();
  const returnState =
    location.pathname === '/founders'
      ? { from: `${location.pathname}${location.search}` }
      : undefined;

  return (
    <PerspectiveCard className="h-full">
      <motion.div
        whileHover={{ y: -6 }}
        whileTap={{ scale: 0.985 }}
        transition={{ type: 'spring', stiffness: 340, damping: 26 }}
        className="h-full"
      >
        <SpotlightSurface className="h-full rounded-2xl">
          <Link
            to={`/founders/${f.id}`}
            state={returnState}
            aria-label={`Explore profile of ${f.name}, ${f.designation}`}
            className={`dark-media group relative flex aspect-[2/3] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#1F1F1F] transition-colors duration-500 hover:border-[#E50914]/70 hover:shadow-[0_25px_60px_-15px_rgba(229,9,20,0.4)] light:border-slate-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] ${className}`}
          >
            {/* Background Portrait with hover zoom */}
            <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
              <Art src={f.profileImage} hue={f.hue} name={f.name} big />
            </div>

        {/* Cinematic Gradient Overlays */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/15 transition-opacity duration-300" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#E50914]/0 via-transparent to-[#E50914]/0 opacity-0 transition-opacity duration-500 group-hover:from-[#E50914]/25 group-hover:opacity-100" />

        {/* Top Header info: Serial Index and Action Arrow */}
        <div className="relative z-10 flex items-center justify-between p-5">
          <span className="serif text-4xl font-light text-white/40 transition-colors duration-300 group-hover:text-white/75">
            {serial}
          </span>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-[#E50914] group-hover:text-white">
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </div>

        {/* Bottom Content Area */}
        <div className="relative z-10 mt-auto p-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E50914] line-clamp-2">
            {f.designation}
          </p>

          <h3 className="mt-1.5 text-2xl font-extrabold tracking-tight text-white">
            {f.name}
          </h3>

          <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#B3B3B3]">
            {f.introduction}
          </p>

          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs font-bold text-white transition-colors duration-200 group-hover:text-[#E50914]">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white/80">
              <Briefcase size={12} className="text-[#E50914]" />
              {f.businesses.length} {f.businesses.length === 1 ? 'Business' : 'Businesses'}
            </span>
            <span className="inline-flex items-center gap-1">
              <span>Explore Profile</span>
              <ArrowUpRight size={14} />
            </span>
          </div>
        </div>
        </Link>
        </SpotlightSurface>
      </motion.div>
    </PerspectiveCard>
  );
}
