import React, { useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Mail,
} from 'lucide-react';
import { founders } from '../data/founders';
import { businesses, BUSINESS_CATEGORIES } from '../data/businesses';
import { milestones } from '../data/milestones';
import FounderCard from '../components/FounderCard';
import BusinessCard from '../components/BusinessCard';
import Carousel from '../components/Carousel';
import Timeline from '../components/Timeline';
import SectionHeader from '../components/SectionHeader';
import Reveal, {
  CINEMATIC_EASE,
  StaggerGrid,
  StaggerItem,
} from '../components/Reveal';
import Art from '../components/Art';
import ParticleUniverse from '../components/cinematic/ParticleUniverse';
import ParallaxLayer from '../components/cinematic/ParallaxLayer';
import MaskedReveal from '../components/cinematic/MaskedReveal';
import MagneticButton from '../components/cinematic/MagneticButton';
import AnimatedStat from '../components/cinematic/AnimatedStat';
import PinnedShowcase from '../components/cinematic/PinnedShowcase';
import SpotlightSurface from '../components/cinematic/SpotlightSurface';
import ErrorBoundary from '../components/ErrorBoundary';
import { useMotionProfile } from '../context/MotionProfileContext';
import { MainLayoutOutletContext } from '../types';

export default function Home() {
  const [activeHeroFounderIndex, setActiveHeroFounderIndex] = useState(0);
  const activeHeroFounder = founders[activeHeroFounderIndex] || founders[0];
  const context = useOutletContext<MainLayoutOutletContext>();
  const { mode, tokens } = useMotionProfile();

  const ticker = [...businesses, ...businesses];

  const stats = [
    { value: founders.length, label: 'Founders' },
    { value: businesses.length, label: 'Businesses' },
    { value: BUSINESS_CATEGORIES.length, label: 'Categories' },
    { value: 1, label: 'Unified Universe' },
  ];

  return (
    <div className="overflow-hidden">
      {/* ======================================================== */}
      {/* 1. CINEMATIC HERO SECTION                                */}
      {/* ======================================================== */}
      <section className="grain relative flex min-h-[100svh] items-center overflow-hidden pt-20">
        {/* Interactive Starfield / Constellation Canvas (#02) */}
        <ErrorBoundary fallback={null} label="ParticleUniverse">
          <ParticleUniverse className="z-0 opacity-85" />
        </ErrorBoundary>

        {/* Ambient Cinema Lighting Orbs */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -left-40 top-10 h-[65vh] w-[65vh] rounded-full bg-[#E50914]/20 blur-[140px]"
          animate={tokens.enableAmbientDrift ? { x: [0, 50, 0], y: [0, 40, 0] } : undefined}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -right-32 bottom-20 h-[55vh] w-[55vh] rounded-full bg-red-900/15 blur-[140px]"
          animate={tokens.enableAmbientDrift ? { x: [0, -50, 0], y: [0, -30, 0] } : undefined}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Cinematic Vignette */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(7,7,9,0.55)_90%)] light:bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(238,242,247,0.55)_90%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#070709]/80 via-[#070709]/35 to-transparent light:from-[#EEF2F7]/80 light:via-[#EEF2F7]/35" />

        <div className="wrap relative z-10 grid items-center gap-12 pb-36 pt-16 lg:grid-cols-[1.25fr_1fr]">
          {/* Left Column: Headlines & CTA */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="h-2 w-2 rounded-full bg-[#E50914]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#E50914]">
                4 Founders Universe
              </span>
            </motion.div>

            <h1 className="text-[clamp(2.7rem,7.2vw,5.8rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-white">
              <span className="block overflow-hidden pb-[0.04em]">
                <motion.span
                  className="inline-block"
                  initial={mode === 'reduced' ? false : { y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: tokens.durationSlow, delay: 0.06, ease: tokens.ease }}
                >
                  Four Founders.
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.04em]">
                <motion.span
                  className="serif inline-block font-normal italic text-white/90"
                  initial={mode === 'reduced' ? false : { y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: tokens.durationSlow, delay: 0.16, ease: tokens.ease }}
                >
                  Twelve Ventures.
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="inline-block bg-gradient-to-r from-white via-white/80 to-white/40 bg-clip-text text-transparent light:from-[#09090B] light:via-[#1E293B] light:to-[#475569]"
                  initial={mode === 'reduced' ? false : { y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: tokens.durationSlow, delay: 0.26, ease: tokens.ease }}
                >
                  One Unified Vision.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#B3B3B3] md:text-lg"
            >
              Explore four entrepreneurs—Shubham Dalvi, Om Gunjal, Nikhil Gunjal, and Jay Gunjal—and their portfolio of 12 ventures across financial services, software &amp; IT, automobile care, poultry agriculture, food retail, paper distribution &amp; manufacturing, logistics, and battery services.
            </motion.p>

            {/* Hero CTAs with Magnetic Pull (#11) */}
            <motion.div
              initial={mode === 'reduced' ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: tokens.durationSlow, delay: 0.36, ease: tokens.ease }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton>
                <Link to="/businesses" className="btn btn-red text-base">
                  <span>Explore All Businesses</span>
                  <ArrowRight size={16} />
                </Link>
              </MagneticButton>
              <MagneticButton strength={0.85}>
                <a href="#founders" className="btn btn-ghost text-base">
                  <span>Meet the Founders</span>
                  <ChevronDown size={16} />
                </a>
              </MagneticButton>
            </motion.div>

            {/* Quick Stats Grid with Animated Counters (#18) */}
            <motion.div
              initial={mode === 'reduced' ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: tokens.durationSlow, delay: 0.48 }}
              className="mt-12 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4"
            >
              {stats.map(({ value, label }) => (
                <div key={label}>
                  <p className="text-2xl font-black tabular-nums text-white md:text-3xl">
                    <AnimatedStat value={value} immediate />
                  </p>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-[#B3B3B3]">
                    {label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Interactive Hero Founder Switcher with Parallax Depth (#06, #07, #16) */}
          <ParallaxLayer speed={-0.38} className="relative hidden flex-col items-end lg:flex">
            <motion.div
              initial={mode === 'reduced' ? false : { opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: tokens.durationSlow, delay: 0.25, ease: CINEMATIC_EASE }}
              className="relative w-full max-w-md"
            >
              {/* Highlighted Card */}
              <div className="dark-media relative aspect-[3/4] w-full overflow-hidden rounded-3xl border border-white/20 bg-[#1F1F1F] shadow-[0_30px_90px_-20px_rgba(229,9,20,0.45)] light:border-slate-300">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeHeroFounder.id}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.4, ease: CINEMATIC_EASE }}
                    className="relative h-full w-full"
                  >
                    <MaskedReveal direction="iris" immediate withSweep className="h-full w-full">
                      <Art
                        src={activeHeroFounder.profileImage}
                        hue={activeHeroFounder.hue}
                        name={activeHeroFounder.name}
                        big
                      />
                    </MaskedReveal>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />

                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: 0.08,
                        ease: CINEMATIC_EASE,
                      }}
                      className="absolute inset-x-0 bottom-0 p-8"
                    >
                      <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[#E50914]">
                        Featured Founder · {activeHeroFounder.businesses.length}{' '}
                        Businesses
                      </p>
                      <h3 className="mt-2 text-3xl font-black text-white">
                        {activeHeroFounder.name}
                      </h3>
                      <p className="mt-1 line-clamp-1 text-xs font-semibold text-white/80">
                        {activeHeroFounder.designation}
                      </p>
                      <p className="mt-2 line-clamp-2 text-xs text-[#B3B3B3]">
                        {activeHeroFounder.introduction}
                      </p>
                      <Link
                        to={`/founders/${activeHeroFounder.id}`}
                        className="btn btn-red mt-5 w-full justify-center !py-2.5 !text-xs"
                      >
                        <span>Explore Biography &amp; Businesses</span>
                        <ArrowRight size={14} />
                      </Link>
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Founder Switcher Tabs */}
              <div className="mt-4 grid grid-cols-4 gap-2">
                {founders.map((f, idx) => {
                  const isActive = activeHeroFounderIndex === idx;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setActiveHeroFounderIndex(idx)}
                      className={`group relative cursor-pointer overflow-hidden rounded-xl border p-1 text-left transition-colors ${
                        isActive
                          ? 'border-[#E50914] bg-[#E50914]/10'
                          : 'border-white/10 bg-[#141414] hover:border-white/30'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="hero-founder-active"
                          transition={{
                            type: 'spring',
                            stiffness: 360,
                            damping: 30,
                          }}
                          className="pointer-events-none absolute inset-0 rounded-xl border-2 border-[#E50914]"
                        />
                      )}
                      <div className="aspect-[4/3] w-full overflow-hidden rounded-lg">
                        <Art src={f.profileImage} hue={f.hue} name={f.name} />
                      </div>
                      <p className="mt-1.5 truncate px-1 text-[10px] font-bold text-white">
                        {f.name}
                      </p>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </ParallaxLayer>
        </div>

        {/* Marquee Ticker of Businesses */}
        <div className="absolute inset-x-0 bottom-0 overflow-hidden border-y border-white/15 bg-black/45 py-3.5 backdrop-blur-2xl backdrop-saturate-150 light:border-slate-300/80 light:bg-white/68">
          <div className="flex w-max animate-[marquee_60s_linear_infinite] gap-12 text-xs font-bold uppercase tracking-[0.25em] text-white/60 light:text-slate-800">
            {ticker.map((b, i) => (
              <span key={`${b.id}-${i}`} className="flex items-center gap-12">
                <span className="cursor-default transition-colors hover:text-white">
                  {b.name}
                </span>
                <span className="text-[#E50914]">●</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 2. MEET THE FOUR FOUNDERS SECTION                        */}
      {/* ======================================================== */}
      <section id="founders" className="wrap scroll-mt-24 py-28 md:py-32">
        <SectionHeader
          eyebrow="The Leadership"
          title="Meet the Four Founders"
          sub="Select a founder to explore their background, entrepreneurial journey, and complete portfolio of businesses."
          action={
            <Link to="/founders" className="btn btn-outline text-xs">
              <span>View Founders Directory</span>
              <ArrowRight size={14} />
            </Link>
          }
        />

        <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {founders.map((f, i) => (
            <StaggerItem key={f.id}>
              <FounderCard f={f} i={i} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* ======================================================== */}
      {/* 3. BUSINESS PORTFOLIO OVERVIEW CAROUSEL                  */}
      {/* ======================================================== */}
      <section className="border-y border-white/10 bg-white/[0.025] py-28 backdrop-blur-md md:py-32 light:border-slate-300/60 light:bg-white/40">
        <div className="wrap">
          <SectionHeader
            eyebrow="Business Portfolio"
            title="Explore All 12 Businesses"
            sub="Dedicated business profiles spanning investment & insurance, software development, two-wheeler care, poultry farming, food retail, paper distribution & manufacturing, logistics, and battery services."
            action={
              <Link to="/businesses" className="btn btn-outline text-xs">
                <span>All Businesses Directory</span>
                <ArrowRight size={14} />
              </Link>
            }
          />

          <PinnedShowcase label="12 Connected Ventures">
            <Reveal>
              <Carousel autoScroll autoScrollSpeed={68}>
                {businesses.map((b) => (
                  <div key={b.id} className="w-[82vw] shrink-0 sm:w-80 md:w-96">
                    <BusinessCard b={b} className="h-full w-full" />
                  </div>
                ))}
              </Carousel>
            </Reveal>
          </PinnedShowcase>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 4. OUR COLLECTIVE JOURNEY                                */}
      {/* ======================================================== */}
      <section
        id="journey"
        className="scroll-mt-24 border-t border-white/10 bg-white/[0.02] py-28 backdrop-blur-sm md:py-32 light:border-slate-300/60 light:bg-white/30"
      >
        <div className="wrap">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <div className="lg:sticky lg:top-28 lg:h-max">
              <SectionHeader
                eyebrow="The Chronology"
                title="Our Collective Journey"
                sub="How four founders built independent enterprises across finance, software, agriculture, manufacturing, retail, and mobility."
              />

              <div className="mt-8 space-y-4 rounded-2xl border border-white/10 bg-[#141414] p-6">
                <div className="flex items-center gap-3 text-sm font-bold text-white">
                  <ShieldCheck size={18} className="text-[#E50914]" />
                  <span>Independent Ownership, Unified Showcase</span>
                </div>
                <p className="text-xs leading-relaxed text-[#B3B3B3]">
                  Each venture operates with direct founder stewardship and sector-specific execution, connected through mutual trust and collaboration.
                </p>
                <div className="pt-2">
                  <Link
                    to="/about"
                    className="text-xs font-bold text-[#E50914] hover:underline"
                  >
                    Read about 4 Founders Universe →
                  </Link>
                </div>
              </div>
            </div>

            <div>
              <Timeline items={milestones} />
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 6. CONTACT & CONNECT CALLOUT                             */}
      {/* ======================================================== */}
      <section className="wrap pt-20 pb-20">
        <Reveal>
          <SpotlightSurface className="grain rounded-3xl border border-white/15 bg-gradient-to-br from-white/[0.09] via-white/[0.04] to-white/[0.02] px-6 py-20 text-center backdrop-blur-2xl backdrop-saturate-150 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.2)] md:px-16 light:border-slate-300/80 light:from-white/80 light:via-white/65 light:to-slate-100/75 light:shadow-[0_24px_50px_-20px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.95)]">
            {/* Ambient Red Glow */}
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-0 h-72 w-[600px] -translate-x-1/2 rounded-full bg-[#E50914]/25 blur-[120px]"
            />

            <span className="relative z-20 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.3em] text-[#E50914]">
              <Sparkles size={13} />
              Connect With Our Ecosystem
            </span>

            <p className="serif relative z-20 mx-auto mt-5 max-w-4xl text-[clamp(2rem,4.5vw,3.5rem)] leading-tight text-white/95">
              “Four founders building dependable ventures across technology, finance, agriculture, industry, and everyday mobility.”
            </p>

            <p className="relative z-20 mx-auto mt-6 max-w-xl text-sm text-[#B3B3B3] md:text-base">
              Looking to collaborate, partner, or connect with any of our four founders and twelve ventures? Send a direct enquiry anytime.
            </p>

            <div className="relative z-20 mt-9 flex flex-wrap items-center justify-center gap-4">
              <MagneticButton>
                <button
                  type="button"
                  onClick={() => context?.onOpenInquiry?.()}
                  className="btn btn-red"
                >
                  <Mail size={16} />
                  <span>Send Direct Enquiry</span>
                </button>
              </MagneticButton>
              <MagneticButton strength={0.85}>
                <Link to="/businesses" className="btn btn-ghost">
                  <span>Browse All 12 Businesses</span>
                  <ArrowRight size={16} />
                </Link>
              </MagneticButton>
            </div>
          </SpotlightSurface>
        </Reveal>
      </section>
    </div>
  );
}
