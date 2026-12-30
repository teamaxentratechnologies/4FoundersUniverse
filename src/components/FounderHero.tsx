import React, { useEffect, useState } from 'react';
import { motion, MotionValue } from 'framer-motion';
import { ArrowLeft, ChevronDown, Sparkles, LucideIcon } from 'lucide-react';
import { Founder } from '../types';
import Art, { grad } from './Art';
import Ext from './Ext';
import MaskedReveal from './cinematic/MaskedReveal';
import KineticText from './cinematic/KineticText';

export interface FounderHeroSocialLink {
  icon: LucideIcon;
  href: string;
  label: string;
  username?: string;
  isInstagram?: boolean;
}

interface FounderHeroProps {
  founder: Founder;
  socialLinks: FounderHeroSocialLink[];
  parallaxY: MotionValue<number>;
  heroOpacity: MotionValue<number>;
  onBack: () => void;
  onOpenInquiry?: () => void;
}

export default function FounderHero({
  founder,
  socialLinks,
  parallaxY,
  heroOpacity,
  onBack,
  onOpenInquiry,
}: FounderHeroProps) {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 768px)').matches
      : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Intelligent alignment rule:
  // - Looking RIGHT -> portrait on LEFT, introduction/name on RIGHT.
  // - Looking LEFT or CENTER -> default layout (text on LEFT, portrait on RIGHT).
  const isPortraitLeft = founder.faceDirection === 'right';

  return (
    <section
      className="dark-media grain relative flex min-h-[92svh] flex-col justify-start overflow-hidden pt-24 md:flex-row md:items-end md:justify-end"
      style={{ background: grad(founder.hue, isPortraitLeft ? 70 : 30) }}
    >
      {/* Giant Monogram / Name Watermark Parallax */}
      <motion.p
        aria-hidden
        style={isDesktop ? { y: parallaxY, opacity: heroOpacity } : undefined}
        className={`pointer-events-none absolute top-24 select-none whitespace-nowrap text-[22vw] font-black leading-none tracking-tighter text-white/[0.04] ${
          isPortraitLeft ? '-right-6 text-right' : '-left-6 text-left'
        }`}
      >
        {founder.name.split(' ').pop()}
      </motion.p>

      {/* Mobile Back Navigation Button */}
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45 }}
        className="wrap relative z-20 mb-5 md:hidden"
      >
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-black/40 px-3.5 py-1.5 text-xs font-semibold text-white/80 backdrop-blur-md transition-colors hover:bg-white/10 hover:text-white"
        >
          <ArrowLeft size={14} />
          <span>Back to Previous</span>
        </button>
      </motion.div>

      {/* Cinematic Executive Portrait (Stacked on mobile, directional half-bleed on tablet & desktop) */}
      <motion.div
        style={isDesktop ? { y: parallaxY } : undefined}
        className={`relative z-10 mx-auto aspect-[4/5] w-[calc(100%-2.5rem)] max-w-[350px] overflow-hidden rounded-2xl border border-white/10 shadow-2xl sm:max-w-[390px] md:absolute md:inset-y-0 md:z-0 md:mx-0 md:aspect-auto md:w-[50%] md:max-w-none md:rounded-none md:border-0 md:shadow-none lg:w-[46%] ${
          isPortraitLeft ? 'md:left-0' : 'md:right-0'
        }`}
      >
        <MaskedReveal
          direction={isPortraitLeft ? 'left' : 'right'}
          immediate
          withSweep
          className={`h-full w-full ${
            isPortraitLeft
              ? 'md:[mask-image:linear-gradient(270deg,transparent,#000_40%)]'
              : 'md:[mask-image:linear-gradient(90deg,transparent,#000_40%)]'
          }`}
        >
          <Art
            src={founder.profileImage}
            hue={founder.hue}
            name={founder.name}
            big
          />
        </MaskedReveal>
      </motion.div>

      {/* Ambient Dark Gradient Vignette (Bottom + Directional Contrast) */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#090909] via-[#090909]/40 to-transparent" />
      <div
        className={`pointer-events-none absolute inset-0 z-[1] hidden md:block ${
          isPortraitLeft
            ? 'bg-gradient-to-l from-[#090909]/85 via-[#090909]/35 to-transparent'
            : 'bg-gradient-to-r from-[#090909]/70 via-[#090909]/20 to-transparent'
        }`}
      />

      {/* Founder Typography & CTA Column */}
      <div className="wrap relative z-10 pb-14 pt-7 md:pb-20 md:pt-28">
        <div
          className={`w-full md:max-w-[54%] lg:max-w-[52%] xl:max-w-2xl ${
            isPortraitLeft ? 'md:ml-auto' : 'md:mr-auto'
          }`}
        >
          {/* Desktop & Tablet Back Navigation Button */}
          <motion.div
            initial={{ opacity: 0, x: isPortraitLeft ? 15 : -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 hidden md:block"
          >
            <button
              type="button"
              onClick={onBack}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-black/40 px-3.5 py-1.5 text-xs font-semibold text-white/80 backdrop-blur-md transition-colors hover:bg-white/10 hover:text-white"
            >
              <ArrowLeft size={14} />
              <span>Back to Previous</span>
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <p className="mb-4 inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.35em] text-[#E50914]">
              <span className="h-px w-10 bg-[#E50914]" />
              {founder.designation}
            </p>

            <KineticText
              text={founder.name}
              as="h1"
              immediate
              delay={0.1}
              className="text-[clamp(2.75rem,8.5vw,6.5rem)] font-extrabold leading-[0.94] tracking-[-0.04em] text-white"
            />

            <p className="serif mt-5 text-2xl italic text-white/90 md:text-4xl">
              “{founder.tagline}”
            </p>

            <p className="mt-5 text-base leading-relaxed text-[#B3B3B3] md:text-lg">
              {founder.introduction}
            </p>

            {/* Quick CTAs & Social Links */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#about" className="btn btn-red">
                <span>Explore Biography</span>
                <ChevronDown size={16} />
              </a>

              <button
                type="button"
                onClick={() => onOpenInquiry?.()}
                className="btn btn-ghost"
              >
                <Sparkles size={16} />
                <span>Message Founder</span>
              </button>

              {socialLinks.length > 0 && (
                <div className="flex flex-wrap items-center gap-2.5 pl-1 sm:pl-2">
                  {socialLinks
                    .slice(0, 4)
                    .map(({ icon: Icon, href, label, username, isInstagram }) => (
                      <Ext
                        key={label}
                        href={href}
                        aria-label={label}
                        title={username ? `${label} (${username})` : label}
                        className={`group/social relative inline-flex h-11 items-center justify-center rounded-full transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 ${
                          username
                            ? 'gap-0 px-3.5 group-hover/social:gap-2 hover:gap-2 focus-visible:gap-2'
                            : 'w-11'
                        } ${
                          isInstagram
                            ? 'border border-white/25 bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white shadow-[0_10px_25px_-8px_rgba(220,39,67,0.65)] hover:shadow-[0_14px_30px_-6px_rgba(220,39,67,0.85)]'
                            : 'border border-white/15 bg-white/10 text-white backdrop-blur-md hover:border-[#E50914] hover:bg-[#E50914]'
                        }`}
                      >
                        <Icon size={17} className="shrink-0" />
                        {username && (
                          <span className="max-w-0 overflow-hidden whitespace-nowrap text-xs font-bold opacity-0 transition-all duration-300 group-hover/social:max-w-[170px] group-hover/social:opacity-100 group-focus-visible/social:max-w-[170px] group-focus-visible/social:opacity-100">
                            {username}
                          </span>
                        )}
                      </Ext>
                    ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
