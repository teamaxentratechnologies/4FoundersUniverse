import React, { useState } from 'react';
import {
  Link,
  useParams,
  useNavigate,
  useLocation,
  useOutletContext,
} from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Linkedin,
  Instagram,
  Mail,
  Twitter,
  Github,
  Award,
  Compass,
  ArrowRight,
  Briefcase,
  Globe,
} from 'lucide-react';
import { founders, getFounder } from '../data/founders';
import { getBusiness } from '../data/businesses';
import { getFounderSocial } from '../data/socialLinks';
import { grad } from '../components/Art';
import FounderHero, { FounderHeroSocialLink } from '../components/FounderHero';
import { FounderSocialSection } from '../components/InstagramConnect';
import Timeline from '../components/Timeline';
import BusinessCard from '../components/BusinessCard';
import Reveal, { StaggerGrid, StaggerItem } from '../components/Reveal';
import Ext from '../components/Ext';
import NotFound from './NotFound';
import { MainLayoutOutletContext } from '../types';

const CHAPTERS = [
  { id: 'about', label: 'Prologue & Bio' },
  { id: 'journey', label: 'Entrepreneurial Journey' },
  { id: 'craft', label: 'Skills & Focus' },
  { id: 'highlights', label: 'Key Highlights' },
  { id: 'ventures', label: 'Business Portfolio' },
  { id: 'connect', label: 'Contact & Connect' },
];

export default function FounderProfile() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const context = useOutletContext<MainLayoutOutletContext>();
  const [activeChapter, setActiveChapter] = useState('about');

  const f = getFounder(id || '');

  const { scrollY, scrollYProgress } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 800], [0, 160]);
  const heroOpacity = useTransform(scrollY, [0, 600], [1, 0.2]);

  if (!f) return <NotFound />;

  const associatedBusinesses = f.businesses.map(getBusiness).filter(Boolean);
  const currentIndex = founders.findIndex((x) => x.id === f.id);
  const nextFounder = founders[(currentIndex + 1) % founders.length];
  const founderSocial = getFounderSocial(f.id);
  const instagramUrl = founderSocial?.instagram || f.socialLinks?.instagram;
  const portfolioUrl = founderSocial?.portfolio || f.socialLinks?.portfolio;

  const socialLinks: FounderHeroSocialLink[] = [
    ...(portfolioUrl
      ? [
          {
            icon: Globe,
            href: portfolioUrl,
            label: `${f.name} Personal Portfolio Website`,
            username: 'Portfolio',
          },
        ]
      : []),
    ...(f.socialLinks?.linkedin
      ? [{ icon: Linkedin, href: f.socialLinks.linkedin, label: 'LinkedIn' }]
      : []),
    ...(instagramUrl
      ? [
          {
            icon: Instagram,
            href: instagramUrl,
            label: `${f.name} on Instagram`,
            username: founderSocial?.handle,
            isInstagram: true,
          },
        ]
      : []),
    ...(f.socialLinks?.email
      ? [{ icon: Mail, href: `mailto:${f.socialLinks.email}`, label: 'Email' }]
      : []),
    ...(f.socialLinks?.twitter
      ? [{ icon: Twitter, href: f.socialLinks.twitter, label: 'Twitter / X' }]
      : []),
    ...(f.socialLinks?.github
      ? [{ icon: Github, href: f.socialLinks.github, label: 'GitHub' }]
      : []),
  ];

  return (
    <div className="relative">
      {/* Top Page Scroll Reading Progress Bar */}
      <motion.div
        aria-hidden
        style={{ scaleX: scrollYProgress }}
        className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#E50914]"
      />

      {/* ======================================================== */}
      {/* 1. CINEMATIC HERO PORTRAIT BANNER                        */}
      {/* ======================================================== */}
      <FounderHero
        founder={f}
        socialLinks={socialLinks}
        parallaxY={parallaxY}
        heroOpacity={heroOpacity}
        onBack={() => {
          const from = (location.state as { from?: unknown } | null)?.from;
          if (
            typeof from === 'string' &&
            from.startsWith('/founders') &&
            !from.startsWith('//') &&
            !from.includes('\\')
          ) {
            navigate(from);
            return;
          }
          navigate('/founders');
        }}
        onOpenInquiry={() => context?.onOpenInquiry?.(f.id)}
      />

      {/* ======================================================== */}
      {/* 2. CHAPTER STICKY BAR FOR MOBILE & TABLET                */}
      {/* ======================================================== */}
      <nav
        aria-label="Chapter jump bar"
        className="sticky top-20 z-30 border-y border-white/10 bg-[#0c0c12]/70 backdrop-blur-2xl backdrop-saturate-150 lg:hidden light:border-slate-300/60 light:bg-white/75"
      >
        <div className="wrap no-bar flex gap-3 overflow-x-auto py-3 text-xs font-bold text-[#B3B3B3]">
          {CHAPTERS.map((ch, i) => (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              className="shrink-0 whitespace-nowrap rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-white/80 hover:border-[#E50914] hover:text-white"
            >
              <span className="mr-1.5 text-[#E50914]">0{i + 1}</span>
              {ch.label}
            </a>
          ))}
        </div>
      </nav>

      {/* ======================================================== */}
      {/* 3. MAIN CONTENT: CHAPTERS & SIDEBAR                      */}
      {/* ======================================================== */}
      <div className="wrap py-20 lg:grid lg:grid-cols-[210px_1fr] lg:gap-16">
        {/* Left Sticky Sidebar on Desktop */}
        <aside className="hidden lg:block">
          <nav
            aria-label="Founder chapters"
            className="sticky top-28 space-y-1.5 border-l border-[#303030]"
          >
            {CHAPTERS.map((ch, i) => (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                onClick={() => setActiveChapter(ch.id)}
                className={`-ml-px block border-l py-2 pl-4 text-xs font-bold uppercase tracking-wider transition-all ${
                  activeChapter === ch.id
                    ? 'border-[#E50914] font-extrabold text-white'
                    : 'border-transparent text-[#B3B3B3] hover:border-white/40 hover:text-white'
                }`}
              >
                <span className="mr-2 text-[#E50914]">0{i + 1}</span>
                {ch.label}
              </a>
            ))}
          </nav>
        </aside>

        {/* Right Content Stream */}
        <div className="min-w-0 space-y-28">
          {/* Chapter 01: Prologue & Biography */}
          <section id="about" className="scroll-mt-32">
            <Reveal>
              <div className="mb-10 flex items-end gap-5 border-b border-[#303030] pb-6">
                <span className="serif text-6xl font-light leading-none text-white/10 md:text-8xl">
                  01
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#E50914]">
                    Chapter 01
                  </p>
                  <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
                    Prologue &amp; Biography
                  </h2>
                </div>
              </div>
            </Reveal>

            <div className="grid gap-10 md:grid-cols-[1.35fr_1fr]">
              <div>
                <p className="text-lg leading-relaxed text-white/85 md:text-xl">
                  {f.biography}
                </p>
              </div>

              {/* Focus Areas */}
              <StaggerGrid className="space-y-3">
                <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#E50914]">
                  Primary Focus Areas
                </h3>
                {f.focusAreas.map((area) => (
                  <StaggerItem key={area}>
                    <div className="flex items-center gap-3.5 rounded-xl border border-[#303030] bg-[#1F1F1F] p-4 transition-colors hover:border-white/20">
                      <Compass className="h-5 w-5 shrink-0 text-[#E50914]" />
                      <p className="text-sm font-bold text-white">{area}</p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          </section>

          {/* Chapter 02: Entrepreneurial Journey */}
          <section id="journey" className="scroll-mt-32">
            <Reveal>
              <div className="mb-10 flex items-end gap-5 border-b border-[#303030] pb-6">
                <span className="serif text-6xl font-light leading-none text-white/10 md:text-8xl">
                  02
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#E50914]">
                    Chapter 02
                  </p>
                  <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
                    Entrepreneurial Journey
                  </h2>
                </div>
              </div>
            </Reveal>

            <Timeline items={f.journey} />
          </section>

          {/* Chapter 03: Core Focus & Skills */}
          <section id="craft" className="scroll-mt-32">
            <Reveal>
              <div className="mb-10 flex items-end gap-5 border-b border-[#303030] pb-6">
                <span className="serif text-6xl font-light leading-none text-white/10 md:text-8xl">
                  03
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#E50914]">
                    Chapter 03
                  </p>
                  <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
                    Skills &amp; Domain Capabilities
                  </h2>
                </div>
              </div>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
              {f.skills.map((skill, idx) => (
                <Reveal
                  key={skill}
                  delay={idx * 0.05}
                  className="group rounded-2xl border border-[#303030] bg-[#141414] p-6 transition-all duration-300 hover:border-[#E50914]/60 hover:bg-[#1A1A1A]"
                >
                  <span className="serif text-3xl font-light text-white/20 transition-colors group-hover:text-[#E50914]">
                    0{idx + 1}
                  </span>
                  <p className="mt-2 text-lg font-bold text-white">{skill}</p>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Chapter 04: Portfolio Highlights */}
          <section id="highlights" className="scroll-mt-32">
            <Reveal>
              <div className="mb-10 flex items-end gap-5 border-b border-[#303030] pb-6">
                <span className="serif text-6xl font-light leading-none text-white/10 md:text-8xl">
                  04
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#E50914]">
                    Chapter 04
                  </p>
                  <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
                    Key Highlights
                  </h2>
                </div>
              </div>
            </Reveal>

            <StaggerGrid className="grid gap-4 md:grid-cols-3">
              {f.highlights.map((item) => (
                <StaggerItem key={item}>
                  <div className="h-full rounded-2xl border border-[#303030] bg-[#1F1F1F] p-6 transition-all hover:border-white/20">
                    <Award className="mb-4 h-6 w-6 text-[#E50914]" />
                    <p className="text-sm font-semibold leading-relaxed text-white/90 md:text-base">
                      {item}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </section>

          {/* Chapter 05: Business Portfolio */}
          <section id="ventures" className="scroll-mt-32">
            <Reveal>
              <div className="mb-10 flex items-end gap-5 border-b border-[#303030] pb-6">
                <span className="serif text-6xl font-light leading-none text-white/10 md:text-8xl">
                  05
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#E50914]">
                    Chapter 05
                  </p>
                  <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
                    Business Portfolio ({associatedBusinesses.length})
                  </h2>
                </div>
              </div>
            </Reveal>

            <StaggerGrid className="grid gap-6 sm:grid-cols-2">
              {associatedBusinesses.map((b) => (
                <StaggerItem key={b!.id}>
                  <BusinessCard b={b!} className="h-full" />
                </StaggerItem>
              ))}
            </StaggerGrid>
          </section>

          {/* Chapter 06: Contact & Direct Inquiry */}
          <section id="connect" className="scroll-mt-32">
            <Reveal>
              <div className="mb-10 flex items-end gap-5 border-b border-[#303030] pb-6">
                <span className="serif text-6xl font-light leading-none text-white/10 md:text-8xl">
                  06
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#E50914]">
                    Chapter 06
                  </p>
                  <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
                    Contact &amp; Connect
                  </h2>
                </div>
              </div>
            </Reveal>

            <div className="rounded-2xl border border-white/10 bg-[#141414] p-8 md:p-10">
              <p className="serif text-2xl font-light text-white md:text-3xl">
                Interested in partnering or connecting with {f.name}?
              </p>
              <p className="mt-2 text-sm text-[#B3B3B3]">
                Submit a direct enquiry regarding {f.name}’s ventures or explore any of the {associatedBusinesses.length} businesses in their portfolio.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => context?.onOpenInquiry?.(f.id)}
                  className="btn btn-red"
                >
                  <Mail size={16} />
                  <span>Send Direct Enquiry</span>
                </button>

                <Link to={`/businesses?founder=${f.id}`} className="btn btn-ghost">
                  <Briefcase size={16} />
                  <span>Filter Businesses by {f.name.split(' ')[0]}</span>
                </Link>

                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <Ext key={label} href={href} className="btn btn-ghost">
                    <Icon size={16} />
                    <span>{label}</span>
                  </Ext>
                ))}
              </div>
            </div>

            {founderSocial && (
              <FounderSocialSection social={founderSocial} className="mt-6" />
            )}
          </section>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 4. NEXT FOUNDER SEAMLESS TEASER                          */}
      {/* ======================================================== */}
      <Link
        to={`/founders/${nextFounder.id}`}
        aria-label={`Proceed to next profile: ${nextFounder.name}`}
        className="dark-media group relative block overflow-hidden border-t border-[#303030] py-20 transition-all duration-300"
        style={{ background: grad(nextFounder.hue) }}
      >
        <div className="absolute inset-0 bg-[#090909]/75 transition-colors duration-300 group-hover:bg-[#090909]/55" />

        <div className="wrap relative flex items-center justify-between gap-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#E50914]">
              Next Founder Profile
            </p>
            <p className="mt-2 text-3xl font-extrabold tracking-tight text-white md:text-5xl">
              {nextFounder.name}
            </p>
            <p className="serif mt-1 text-xl text-white/75">
              {nextFounder.designation}
            </p>
          </div>

          <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-[#E50914]">
            <ArrowRight
              size={28}
              className="transition-transform group-hover:translate-x-1"
            />
          </div>
        </div>
      </Link>
    </div>
  );
}
