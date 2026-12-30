import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Briefcase } from 'lucide-react';
import { founders } from '../data/founders';
import { getBusiness } from '../data/businesses';
import FounderCard from '../components/FounderCard';
import SectionHeader from '../components/SectionHeader';
import Reveal, { CINEMATIC_EASE } from '../components/Reveal';

export default function Founders() {
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>('all');

  const disciplines = [
    { id: 'all', label: 'All Founders' },
    { id: 'shubham-dalvi', label: 'Tech, Finance & Auto' },
    { id: 'om-gunjal', label: 'Poultry & Food Retail' },
    { id: 'nikhil-gunjal', label: 'Paper & Manufacturing' },
    { id: 'jay-gunjal', label: 'Battery & Transportation' },
  ];

  const filteredFounders = founders.filter((f) => {
    if (selectedDiscipline === 'all') return true;
    return f.id === selectedDiscipline;
  });

  return (
    <div className="wrap pt-32 pb-24 md:pt-36">
      {/* Page Title & Context */}
      <SectionHeader
        eyebrow="The Leadership"
        title="Meet the Four Founders"
        sub="Four entrepreneurs leading twelve distinct businesses across financial services, IT & software, two-wheeler mobility, poultry & agriculture, food retail, paper distribution & manufacturing, transportation, and automobile battery services."
      />

      {/* Filter Tabs with Animated Active Pill */}
      <div className="mb-10 flex flex-wrap gap-2 border-b border-white/10 pb-5">
        {disciplines.map((d) => {
          const isSelected = selectedDiscipline === d.id;
          return (
            <button
              key={d.id}
              type="button"
              onClick={() => setSelectedDiscipline(d.id)}
              className={`relative cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                isSelected
                  ? 'dark-media text-white'
                  : 'border border-white/10 bg-white/5 text-[#B3B3B3] hover:border-white/25 hover:text-white'
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="founder-discipline-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[#E50914] shadow-lg shadow-[#E50914]/30"
                />
              )}
              <span className="relative z-10">{d.label}</span>
            </button>
          );
        })}
      </div>

      {/* Founders Grid with Staggered & Filtered Card Animations */}
      <motion.div layout className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {filteredFounders.map((f, i) => {
            const associatedBusinesses = f.businesses
              .map(getBusiness)
              .filter(Boolean);

            return (
              <motion.div
                key={f.id}
                layout
                initial={{ opacity: 0, y: 26, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.07,
                  ease: CINEMATIC_EASE,
                }}
                className="flex flex-col"
              >
                <FounderCard
                  f={f}
                  i={founders.findIndex((x) => x.id === f.id)}
                />

                {/* Associated Ventures Quick List */}
                <div className="mt-4 rounded-xl border border-white/5 bg-[#141414] p-4 text-xs">
                  <p className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[#B3B3B3]">
                    <Briefcase size={12} className="text-[#E50914]" />
                    Led Businesses ({associatedBusinesses.length})
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {associatedBusinesses.map((b) => (
                      <Link
                        key={b!.id}
                        to={`/businesses/${b!.id}`}
                        className="rounded border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-white/85 transition-colors hover:border-[#E50914] hover:text-white"
                      >
                        {b!.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Bottom Ecosystem Callout */}
      <Reveal className="mt-20">
        <div className="rounded-2xl border border-white/10 bg-[#141414] p-8 text-center md:p-12">
          <Sparkles size={28} className="mx-auto text-[#E50914]" />
          <h3 className="mt-4 text-2xl font-extrabold text-white md:text-3xl">
            Four Independent Leaders, Twelve Specialized Ventures
          </h3>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#B3B3B3]">
            Browse each founder’s biography to explore their operational focus, or jump directly into the central business directory across all nine categories.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link to="/businesses" className="btn btn-red text-xs">
              <span>Explore All 12 Businesses</span>
              <ArrowRight size={14} />
            </Link>
            <Link to="/about" className="btn btn-ghost text-xs">
              <span>Read About Us</span>
            </Link>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
