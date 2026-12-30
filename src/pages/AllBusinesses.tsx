import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, RotateCcw } from 'lucide-react';
import { businesses, BUSINESS_CATEGORIES } from '../data/businesses';
import { founders } from '../data/founders';
import BusinessCard from '../components/BusinessCard';
import SectionHeader from '../components/SectionHeader';
import Reveal, { CINEMATIC_EASE } from '../components/Reveal';

export default function AllBusinesses() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(
    () => searchParams.get('category') || ''
  );
  const [selectedFounder, setSelectedFounder] = useState(
    () => searchParams.get('founder') || ''
  );

  // Sync URL query params on navigation (e.g. clicking a category from Home)
  useEffect(() => {
    const cat = searchParams.get('category') || '';
    const founder = searchParams.get('founder') || '';
    setSelectedCategory(cat);
    setSelectedFounder(founder);
  }, [searchParams]);

  const categories = useMemo(() => [...BUSINESS_CATEGORIES], []);

  const updateCategory = (cat: string) => {
    setSelectedCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat) next.set('category', cat);
    else next.delete('category');
    setSearchParams(next, { replace: true });
  };

  const updateFounder = (founderId: string) => {
    setSelectedFounder(founderId);
    const next = new URLSearchParams(searchParams);
    if (founderId) next.set('founder', founderId);
    else next.delete('founder');
    setSearchParams(next, { replace: true });
  };

  const filteredBusinesses = useMemo(() => {
    return businesses.filter((b) => {
      const matchesCategory =
        !selectedCategory || b.category === selectedCategory;
      const matchesFounder =
        !selectedFounder || b.founderIds.includes(selectedFounder);
      const q = query.toLowerCase().trim();
      const matchesQuery =
        !q ||
        b.name.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q) ||
        b.overview.toLowerCase().includes(q) ||
        b.tagline.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.industryLabel.toLowerCase().includes(q) ||
        b.services.some(
          (s) =>
            s.title.toLowerCase().includes(q) ||
            s.text.toLowerCase().includes(q)
        ) ||
        Boolean(
          b.serviceGroups?.some((g) =>
            g.items.some((item) => item.toLowerCase().includes(q))
          )
        );

      return matchesCategory && matchesFounder && matchesQuery;
    });
  }, [query, selectedCategory, selectedFounder]);

  const hasActiveFilters = Boolean(query || selectedCategory || selectedFounder);

  const handleResetFilters = () => {
    setQuery('');
    setSelectedCategory('');
    setSelectedFounder('');
    setSearchParams({}, { replace: true });
  };

  return (
    <div className="wrap pt-32 pb-24 md:pt-36">
      {/* Header */}
      <SectionHeader
        eyebrow="Business Directory"
        title="All 12 Businesses"
        sub="Explore the complete multi-sector portfolio across Financial Services, IT & Technology, Automobile, Poultry & Agriculture, Food Retail, Paper Distribution, Manufacturing, Transportation, and Battery Services."
      />

      {/* Filter and Search Bar Controls */}
      <Reveal
        yOffset={16}
        className="mb-8 rounded-2xl border border-[#303030] bg-[#141414] p-4 shadow-xl md:p-6"
      >
        <div className="grid gap-3.5 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Text Search */}
          <div className="relative">
            <span className="sr-only">Search businesses</span>
            <Search
              size={17}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#B3B3B3]"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by business, product, or service..."
              className="w-full rounded-xl border border-[#303030] bg-[#1F1F1F] py-3 pl-10 pr-4 text-sm text-white placeholder-[#B3B3B3]/50 focus:border-[#E50914] focus:outline-none"
            />
          </div>

          {/* Category Filter Dropdown */}
          <div className="relative">
            <select
              aria-label="Filter by Category"
              value={selectedCategory}
              onChange={(e) => updateCategory(e.target.value)}
              className="w-full cursor-pointer rounded-xl border border-[#303030] bg-[#1F1F1F] px-4 py-3 text-sm text-white focus:border-[#E50914] focus:outline-none"
            >
              <option value="">All Categories ({businesses.length})</option>
              {categories.map((cat) => {
                const count = businesses.filter((b) => b.category === cat).length;
                return (
                  <option key={cat} value={cat}>
                    {cat} ({count})
                  </option>
                );
              })}
            </select>
          </div>

          {/* Founder Filter Dropdown */}
          <div className="relative">
            <select
              aria-label="Filter by Founder"
              value={selectedFounder}
              onChange={(e) => updateFounder(e.target.value)}
              className="w-full cursor-pointer rounded-xl border border-[#303030] bg-[#1F1F1F] px-4 py-3 text-sm text-white focus:border-[#E50914] focus:outline-none"
            >
              <option value="">All Founders ({founders.length})</option>
              {founders.map((f) => {
                const count = businesses.filter((b) =>
                  b.founderIds.includes(f.id)
                ).length;
                return (
                  <option key={f.id} value={f.id}>
                    {f.name} ({count})
                  </option>
                );
              })}
            </select>
          </div>
        </div>

        {/* Category Filter Chips (All 9 Categories) */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#303030]/60 pt-3">
          <span className="mr-1 text-xs font-bold text-[#B3B3B3]">
            Categories:
          </span>
          <button
            type="button"
            onClick={() => updateCategory('')}
            className={`relative cursor-pointer whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
              !selectedCategory
                ? 'dark-media text-white'
                : 'border border-white/10 bg-white/5 text-[#B3B3B3] hover:text-white'
            }`}
          >
            {!selectedCategory && (
              <motion.span
                layoutId="business-cat-chip"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                className="absolute inset-0 rounded-full bg-[#E50914]"
              />
            )}
            <span className="relative z-10">All</span>
          </button>
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => updateCategory(isSelected ? '' : cat)}
                className={`relative cursor-pointer whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                  isSelected
                    ? 'dark-media text-white'
                    : 'border border-white/10 bg-white/5 text-[#B3B3B3] hover:text-white'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="business-cat-chip"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#E50914]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="ml-auto inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-[#E50914] hover:underline"
            >
              <RotateCcw size={12} />
              <span>Reset filters</span>
            </button>
          )}
        </div>
      </Reveal>

      {/* Results Count Header */}
      <div className="mb-6 flex items-center justify-between text-xs text-[#B3B3B3]">
        <p>
          Showing{' '}
          <span className="font-bold tabular-nums text-white">
            {filteredBusinesses.length}
          </span>{' '}
          of {businesses.length} businesses
        </p>
      </div>

      {/* Businesses Grid with Staggered Entrance & Filter Layout Transitions */}
      {filteredBusinesses.length > 0 ? (
        <motion.div
          layout
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredBusinesses.map((b, i) => (
              <motion.div
                key={b.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(i, 7) * 0.04,
                  ease: CINEMATIC_EASE,
                }}
              >
                <BusinessCard b={b} className="h-full" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: CINEMATIC_EASE }}
          className="rounded-2xl border border-white/10 bg-[#141414] py-16 text-center"
        >
          <Filter size={36} className="mx-auto text-[#B3B3B3]/40" />
          <h3 className="mt-4 text-xl font-bold text-white">
            No businesses found
          </h3>
          <p className="mt-1 text-sm text-[#B3B3B3]">
            No ventures match your current search and filter combination.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="btn btn-red mt-5 !text-xs"
          >
            Reset All Filters
          </button>
        </motion.div>
      )}
    </div>
  );
}
