import React, { useState, useEffect, useLayoutEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X, User, Briefcase, ArrowRight } from 'lucide-react';
import { founders } from '../data/founders';
import { businesses } from '../data/businesses';
import { useMotionProfile } from '../context/MotionProfileContext';
import Art from './Art';
import BusinessLogo from './BusinessLogo';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { mode, tokens } = useMotionProfile();

  useEffect(() => {
    if (isOpen) {
      setQuery('');
    }
  }, [isOpen]);

  // Synchronously strip dialog semantics and pointer interactivity before paint
  // when AnimatePresence keeps the exiting DOM backdrop mounted during fade-out.
  useLayoutEffect(() => {
    const backdropEl = document.getElementById('search-modal-backdrop') as
      | (HTMLElement & { inert?: boolean })
      | null;
    if (!backdropEl) return;

    if (isOpen) {
      backdropEl.inert = false;
      backdropEl.removeAttribute('aria-hidden');
      backdropEl.style.pointerEvents = '';
      backdropEl.setAttribute('role', 'dialog');
      backdropEl.setAttribute('aria-modal', 'true');
    } else {
      backdropEl.inert = true;
      backdropEl.setAttribute('aria-hidden', 'true');
      backdropEl.style.pointerEvents = 'none';
      backdropEl.removeAttribute('aria-modal');
      backdropEl.removeAttribute('role');
    }
  }, [isOpen]);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredFounders = useMemo(() => {
    if (!normalizedQuery) return founders;
    return founders.filter(
      (f) =>
        f.name.toLowerCase().includes(normalizedQuery) ||
        f.designation.toLowerCase().includes(normalizedQuery) ||
        f.skills.some((s) => s.toLowerCase().includes(normalizedQuery)) ||
        f.focusAreas.some((area) => area.toLowerCase().includes(normalizedQuery))
    );
  }, [normalizedQuery]);

  const filteredBusinesses = useMemo(() => {
    if (!normalizedQuery) return businesses;
    return businesses.filter(
      (b) =>
        b.name.toLowerCase().includes(normalizedQuery) ||
        b.category.toLowerCase().includes(normalizedQuery) ||
        b.industryLabel.toLowerCase().includes(normalizedQuery) ||
        b.tagline.toLowerCase().includes(normalizedQuery) ||
        b.description.toLowerCase().includes(normalizedQuery) ||
        b.services.some((s) => s.title.toLowerCase().includes(normalizedQuery)) ||
        Boolean(
          b.serviceGroups?.some((g) =>
            g.items.some((item) => item.toLowerCase().includes(normalizedQuery))
          )
        )
    );
  }, [normalizedQuery]);

  const handleSelect = (url: string) => {
    if (!isOpen) return;
    navigate(url);
    onClose();
  };

  const isReduced = mode === 'reduced';
  const duration = isReduced ? 0.01 : Math.min(0.24, tokens.durationModal);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="search-modal-backdrop"
          id="search-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Search Universe"
          initial={isReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={isReduced ? undefined : { opacity: 0, pointerEvents: 'none' }}
          transition={{ duration, ease: tokens.ease }}
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/80 px-4 pt-20 backdrop-blur-md md:pt-28"
          onClick={() => {
            if (isOpen) onClose();
          }}
        >
          <motion.div
            key="search-modal-panel"
            initial={isReduced ? false : { opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={isReduced ? undefined : { opacity: 0, y: 10, scale: 0.985 }}
            transition={{ duration, ease: tokens.ease }}
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-white/20 bg-[#141414] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
        {/* Search Input Bar */}
        <div className="flex items-center border-b border-[#303030] px-5 py-4">
          <Search size={20} className="mr-3 shrink-0 text-[#E50914]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search founders, businesses, services, categories..."
            className="w-full bg-transparent text-base text-white placeholder-[#B3B3B3]/60 outline-none md:text-lg"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mr-2 cursor-pointer text-xs text-[#B3B3B3] hover:text-white"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            aria-label="Close search"
            onClick={onClose}
            className="grid h-8 w-8 cursor-pointer place-items-center rounded-lg text-[#B3B3B3] hover:bg-white/10 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] space-y-6 overflow-y-auto p-4">
          {/* Founders Section */}
          <div>
            <div className="mb-2.5 flex items-center gap-2 px-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#B3B3B3]">
              <User size={13} className="text-[#E50914]" />
              Founders ({filteredFounders.length})
            </div>
            {filteredFounders.length === 0 ? (
              <p className="px-3 py-2 text-xs italic text-[#B3B3B3]/60">
                No founders found
              </p>
            ) : (
              <div className="grid gap-1">
                {filteredFounders.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => handleSelect(`/founders/${f.id}`)}
                    className="group flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-white/5"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full border border-white/10">
                        <Art src={f.profileImage} hue={f.hue} name={f.name} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white transition-colors group-hover:text-[#E50914]">
                          {f.name}
                        </p>
                        <p className="line-clamp-1 text-xs text-[#B3B3B3]">
                          {f.designation}
                        </p>
                      </div>
                    </div>
                    <ArrowRight
                      size={15}
                      className="text-white/40 opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Businesses Section */}
          <div className="border-t border-[#303030]/60 pt-4">
            <div className="mb-2.5 flex items-center gap-2 px-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#B3B3B3]">
              <Briefcase size={13} className="text-[#E50914]" />
              Businesses ({filteredBusinesses.length})
            </div>
            {filteredBusinesses.length === 0 ? (
              <p className="px-3 py-2 text-xs italic text-[#B3B3B3]/60">
                No businesses found
              </p>
            ) : (
              <div className="grid gap-1">
                {filteredBusinesses.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => handleSelect(`/businesses/${b.id}`)}
                    className="group flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-white/5"
                  >
                    <div className="flex items-center gap-3">
                      <BusinessLogo b={b} size="sm" />
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-sm font-bold text-white transition-colors group-hover:text-[#E50914]">
                            {b.name}
                          </p>
                          <span className="text-[11px] text-[#B3B3B3]">
                            · {b.category}
                          </span>
                        </div>
                        <p className="line-clamp-1 text-xs text-[#B3B3B3]">
                          {b.tagline}
                        </p>
                      </div>
                    </div>
                    <ArrowRight
                      size={15}
                      className="text-white/40 opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer Hotkeys */}
        <div className="flex items-center justify-between border-t border-[#303030] bg-[#090909]/60 px-5 py-3 text-[11px] text-[#B3B3B3]">
          <span>Select a founder or business to open profile</span>
          <span>ESC to close</span>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
