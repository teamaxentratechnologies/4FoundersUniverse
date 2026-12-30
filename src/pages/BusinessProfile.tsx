import React from 'react';
import {
  Link,
  useParams,
  useNavigate,
  useLocation,
  useOutletContext,
} from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Globe,
  Mail,
  MapPin,
  Check,
  Layers,
  Rocket,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  ExternalLink,
  Building2,
  Info,
} from 'lucide-react';
import { businesses, getBusiness } from '../data/businesses';
import { getFounder } from '../data/founders';
import { getBusinessSocial } from '../data/socialLinks';
import Art, { grad } from '../components/Art';
import BusinessLogo from '../components/BusinessLogo';
import { BusinessSocialSection } from '../components/InstagramConnect';
import SectionHeader from '../components/SectionHeader';
import BusinessCard from '../components/BusinessCard';
import Carousel from '../components/Carousel';
import Reveal, {
  CINEMATIC_EASE,
  StaggerGrid,
  StaggerItem,
} from '../components/Reveal';
import Ext from '../components/Ext';
import NotFound from './NotFound';
import { MainLayoutOutletContext } from '../types';

const SERVICE_ICONS = [Layers, Rocket, ShieldCheck, Sparkles];

const SECTION_NAV = [
  { id: 'b-about', label: 'Introduction & Overview' },
  { id: 'b-services', label: 'Products & Services' },
  { id: 'b-operations', label: 'Operations' },
  { id: 'b-gallery', label: 'Gallery' },
  { id: 'b-leadership', label: 'Founder' },
  { id: 'b-contact', label: 'Contact & Enquiry' },
];

export default function BusinessProfile() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const context = useOutletContext<MainLayoutOutletContext>();

  const b = getBusiness(id || '');
  if (!b) return <NotFound />;

  const associatedFounders = b.founderIds.map(getFounder).filter(Boolean);
  const relatedBusinesses = businesses.filter((x) => x.id !== b.id);
  const contact = b.contact;
  const businessSocial = getBusinessSocial(b.id);

  const stats = [
    {
      value: b.serviceGroups
        ? b.serviceGroups.reduce((acc, g) => acc + g.items.length, 0)
        : b.services.length,
      label: 'Offerings Listed',
    },
    { value: b.operations.length, label: 'Core Operations' },
    { value: b.gallery.length, label: 'Visual Highlights' },
    { value: associatedFounders.length, label: 'Founder' },
  ];

  return (
    <div className="relative">
      {/* ======================================================== */}
      {/* 1. CINEMATIC COVER BANNER                                */}
      {/* ======================================================== */}
      <section
        className="dark-media grain relative flex min-h-[84svh] items-end overflow-hidden pt-24"
        style={{
          background: b.coverImage
            ? `url(${b.coverImage}) center/cover no-repeat`
            : grad(b.hue),
        }}
      >
        {/* Dark Cinematic Gradient Vignette */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/65 to-black/45" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: CINEMATIC_EASE }}
          className="wrap relative z-10 pb-16 pt-24"
        >
          {/* Back Navigation Button */}
          <div className="mb-6">
            <button
              type="button"
              onClick={() => {
                const from = (location.state as { from?: unknown } | null)?.from;
                if (
                  typeof from === 'string' &&
                  (from.startsWith('/businesses') ||
                    from.startsWith('/founders') ||
                    from.startsWith('/founder/')) &&
                  !from.startsWith('//') &&
                  !from.includes('\\')
                ) {
                  navigate(from);
                  return;
                }
                navigate('/businesses');
              }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-black/50 px-3.5 py-1.5 text-xs font-semibold text-white/80 backdrop-blur-md transition-colors hover:bg-white/10 hover:text-white"
            >
              <ArrowLeft size={14} />
              <span>Back to Directory</span>
            </button>
          </div>

          {/* Logo Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1, ease: CINEMATIC_EASE }}
            className="mb-5 inline-block"
          >
            <BusinessLogo b={b} size="lg" containerClassName="shadow-2xl" />
          </motion.div>

          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#E50914]">
            {b.category} <span className="mx-1.5 text-white/40">/</span>{' '}
            <span className="text-white/80">{b.industryLabel}</span>
          </p>

          <h1 className="mt-2 max-w-4xl text-[clamp(2.5rem,6.5vw,5rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-white">
            {b.name}
          </h1>

          <p className="serif mt-3 max-w-3xl text-2xl italic text-white/90 md:text-3xl">
            {b.tagline}
          </p>

          {/* Action CTAs — Official Website shown ONLY when provided */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {contact.website && (
              <Ext href={contact.website} className="btn btn-red">
                <Globe size={16} />
                <span>Visit Official Website</span>
                <ExternalLink size={13} className="opacity-75" />
              </Ext>
            )}

            <button
              type="button"
              onClick={() => context?.onOpenInquiry?.(b.id)}
              className={contact.website ? 'btn btn-ghost' : 'btn btn-red'}
            >
              <Mail size={16} />
              <span>Send Business Enquiry</span>
            </button>

            {associatedFounders[0] && (
              <Link
                to={`/founders/${associatedFounders[0].id}`}
                className="btn btn-outline"
              >
                <span>Founder: {associatedFounders[0].name}</span>
                <ArrowRight size={15} />
              </Link>
            )}
          </div>

          {/* Metrics Stats Grid */}
          <dl className="mt-10 grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/20 bg-white/15 backdrop-blur-2xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] sm:grid-cols-4">
            {stats.map(({ value, label }) => (
              <div key={label} className="bg-black/45 p-4 md:p-5">
                <dd className="text-2xl font-black tabular-nums text-white md:text-3xl">
                  {value}
                </dd>
                <dt className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-[#B3B3B3]">
                  {label}
                </dt>
              </div>
            ))}
          </dl>
        </motion.div>
      </section>

      {/* ======================================================== */}
      {/* 2. STICKY IN-PAGE NAVIGATION                             */}
      {/* ======================================================== */}
      <nav
        aria-label="Business sections jump"
        className="sticky top-20 z-30 border-y border-[#303030] bg-[#090909]/90 backdrop-blur-xl"
      >
        <div className="wrap no-bar flex gap-6 overflow-x-auto py-3.5 text-xs font-bold uppercase tracking-wider text-[#B3B3B3]">
          {SECTION_NAV.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className="shrink-0 whitespace-nowrap transition-colors hover:text-white"
            >
              {sec.label}
            </a>
          ))}
        </div>
      </nav>

      {/* ======================================================== */}
      {/* 3. BUSINESS CONTENT SECTIONS                             */}
      {/* ======================================================== */}
      <div className="wrap space-y-24 py-20">
        {/* Section: Business Introduction & Overview */}
        <section id="b-about" className="scroll-mt-32">
          <SectionHeader
            eyebrow="Business Introduction & Overview"
            title={`About ${b.name}`}
          />

          <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr]">
            <div className="space-y-6">
              <p className="text-lg leading-relaxed text-white/95 md:text-xl">
                {b.description}
              </p>
              <p className="text-base leading-relaxed text-[#B3B3B3]">
                {b.overview}
              </p>

              {(b.brandAssociation || b.positioningNote) && (
                <div className="space-y-3 rounded-2xl border border-[#303030] bg-[#141414] p-6">
                  {b.brandAssociation && (
                    <div className="flex items-start gap-3">
                      <Building2
                        size={18}
                        className="mt-0.5 shrink-0 text-[#E50914]"
                      />
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#E50914]">
                          Brand Association
                        </p>
                        <p className="mt-1 text-sm text-white/90">
                          {b.brandAssociation}
                        </p>
                      </div>
                    </div>
                  )}

                  {b.positioningNote && (
                    <div className="flex items-start gap-3">
                      <Info
                        size={18}
                        className="mt-0.5 shrink-0 text-[#E50914]"
                      />
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#E50914]">
                          Founder Positioning
                        </p>
                        <p className="mt-1 text-sm text-white/90">
                          {b.positioningNote}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <Reveal delay={0.1} className="space-y-4">
              {/* Brand Identity Lockup in Business Introduction */}
              <div className="flex items-center gap-5 rounded-2xl border border-[#303030] bg-[#141414] p-5">
                <BusinessLogo b={b} size="lg" containerClassName="shadow-lg" />
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#E50914]">
                    {b.logo ? 'Official Brand Identity' : 'Brand Identity'}
                  </span>
                  <h3 className="mt-1 truncate text-lg font-extrabold text-white">
                    {b.name}
                  </h3>
                  <p className="mt-0.5 line-clamp-2 text-xs text-[#B3B3B3]">
                    {b.industryLabel}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-[#303030] bg-[#1F1F1F] p-6">
                <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#E50914]">
                  Mission
                </span>
                <p className="mt-2 text-sm leading-relaxed text-white/90">
                  {b.mission}
                </p>
              </div>

              <div className="rounded-2xl border border-[#303030] bg-[#1F1F1F] p-6">
                <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#E50914]">
                  Vision
                </span>
                <p className="mt-2 text-sm leading-relaxed text-white/90">
                  {b.vision}
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Section: Products & Services */}
        <section id="b-services" className="scroll-mt-32">
          <SectionHeader
            eyebrow="Products & Services"
            title="What We Offer"
            sub={`Core offerings and specializations across ${b.industryLabel}.`}
          />

          {/* Structured Service / Product Groups (e.g., Investment vs Insurance Solutions, Paper Formats, etc.) */}
          {b.serviceGroups && b.serviceGroups.length > 0 && (
            <div
              className={`mb-10 grid gap-6 ${
                b.serviceGroups.length > 1 ? 'md:grid-cols-2' : 'grid-cols-1'
              }`}
            >
              {b.serviceGroups.map((group) => (
                <Reveal
                  key={group.title}
                  className="rounded-2xl border border-[#303030] bg-[#141414] p-7"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E50914]">
                    Offering Category
                  </p>
                  <h3 className="mt-1.5 text-2xl font-extrabold text-white">
                    {group.title}
                  </h3>
                  {group.subtitle && (
                    <p className="mt-1 text-xs text-[#B3B3B3]">
                      {group.subtitle}
                    </p>
                  )}

                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 rounded-xl border border-white/5 bg-[#1F1F1F]/70 px-3.5 py-2.5 text-sm font-semibold text-white/90"
                      >
                        <Check
                          size={16}
                          className="mt-0.5 shrink-0 text-[#E50914]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          )}

          {/* Detailed Service Pillar Cards */}
          <div className="grid gap-6 md:grid-cols-3">
            {b.services.map((srv, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              return (
                <Reveal
                  key={srv.title}
                  delay={idx * 0.08}
                  className="group relative overflow-hidden rounded-2xl border border-[#303030] bg-[#141414] p-8 transition-all hover:-translate-y-1 hover:border-[#E50914]/60 hover:bg-[#1A1A1A]"
                >
                  <span className="serif absolute right-5 top-4 text-5xl font-light text-white/[0.06]">
                    0{idx + 1}
                  </span>
                  <Icon className="mb-6 text-[#E50914]" size={30} />
                  <h3 className="text-xl font-bold text-white">{srv.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#B3B3B3]">
                    {srv.text}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* Section: Business Operations & Service Process */}
        <section id="b-operations" className="scroll-mt-32">
          <SectionHeader
            eyebrow="Execution"
            title="Business Operations"
            sub="How operations are structured and delivered across the business."
          />

          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
            <Reveal className="rounded-2xl border border-[#303030] bg-[#141414] p-8">
              <h3 className="text-lg font-extrabold text-white">
                Operational Pillars
              </h3>
              <ul className="mt-5 space-y-4">
                {b.operations.map((op, index) => (
                  <li key={op} className="flex items-start gap-3.5">
                    <span className="serif text-lg font-light tabular-nums text-[#E50914]">
                      0{index + 1}
                    </span>
                    <span className="text-sm leading-relaxed text-white/90 md:text-base">
                      {op}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <StaggerGrid className="grid gap-px overflow-hidden rounded-2xl border border-[#303030] bg-[#303030] sm:grid-cols-2">
              {b.strengths.map((str, i) => (
                <StaggerItem key={str} className="bg-[#1F1F1F] p-6">
                  <span className="serif text-2xl font-light text-[#E50914]">
                    0{i + 1}
                  </span>
                  <p className="mt-2 text-sm font-bold text-white">{str}</p>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>

          {/* Optional Step-by-Step Service Process (e.g., SevigoNow Doorstep Process) */}
          {b.serviceProcess && b.serviceProcess.length > 0 && (
            <div className="mt-10 rounded-2xl border border-[#303030] bg-[#141414] p-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E50914]">
                Service Process
              </p>
              <h3 className="mt-1.5 text-2xl font-extrabold text-white">
                How {b.name} Works
              </h3>
              <div className="mt-6 grid gap-6 md:grid-cols-3">
                {b.serviceProcess.map((proc) => (
                  <div
                    key={proc.step}
                    className="rounded-xl border border-white/10 bg-[#1F1F1F] p-6"
                  >
                    <span className="serif text-4xl font-light text-[#E50914]">
                      {proc.step}
                    </span>
                    <h4 className="mt-3 text-lg font-bold text-white">
                      {proc.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#B3B3B3]">
                      {proc.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Section: Visual Showcase / Image Gallery */}
        <section id="b-gallery" className="scroll-mt-32">
          <SectionHeader
            eyebrow="Visual Showcase"
            title="Image Gallery"
            sub={`Dedicated industry photography for ${b.name}.`}
          />

          <StaggerGrid className="grid gap-6 md:grid-cols-3">
            {b.gallery.map((item) => (
              <StaggerItem key={item.title}>
                <div className="group h-full overflow-hidden rounded-2xl border border-[#303030] bg-[#141414] transition-colors hover:border-white/25">
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#1F1F1F]">
                    <img
                      src={item.image}
                      alt={`${b.name} — ${item.title}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      style={{
                        objectPosition: item.objectPosition || 'center',
                      }}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#B3B3B3]">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </section>

        {/* Section: Founder Information */}
        <section id="b-leadership" className="scroll-mt-32">
          <SectionHeader
            eyebrow="Founder Information"
            title="Founder Leadership"
            sub="Explore the founder profile behind this business."
          />

          <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {associatedFounders.map((f) => (
              <StaggerItem key={f!.id}>
                <Link
                  to={`/founders/${f!.id}`}
                  className="group flex items-center gap-5 rounded-2xl border border-[#303030] bg-[#141414] p-5 transition-all hover:border-[#E50914]/60 hover:bg-[#1A1A1A]"
                >
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full border border-white/10 bg-[#1F1F1F]">
                    <Art
                      src={f!.profileImage}
                      hue={f!.hue}
                      name={f!.name}
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white transition-colors group-hover:text-[#E50914]">
                      {f!.name}
                    </h3>
                    <p className="line-clamp-2 text-xs text-[#B3B3B3]">
                      {f!.designation}
                    </p>
                    <p className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-[#E50914]">
                      <span>Explore Founder Profile</span>
                      <ArrowRight size={12} />
                    </p>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </section>

        {/* Section: Contact & Enquiry */}
        <section id="b-contact" className="scroll-mt-32">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="flex flex-col justify-between rounded-2xl border border-[#303030] bg-[#141414] p-8 md:p-10">
              <div>
                <div className="flex items-center gap-4">
                  <BusinessLogo b={b} size="md" containerClassName="shadow-md" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#E50914]">
                      Business Information
                    </p>
                    <h3 className="mt-1 text-2xl font-extrabold text-white md:text-3xl">
                      {b.name}
                    </h3>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#B3B3B3]">
                  {contact.enquiryNote}
                </p>

                <ul className="mt-6 space-y-3 text-sm text-[#B3B3B3]">
                  {contact.location && (
                    <li className="flex items-center gap-3">
                      <MapPin size={17} className="shrink-0 text-[#E50914]" />
                      <span className="text-white/90">{contact.location}</span>
                    </li>
                  )}
                  {contact.website && (
                    <li className="flex items-center gap-3">
                      <Globe size={17} className="shrink-0 text-[#E50914]" />
                      <Ext
                        href={contact.website}
                        className="break-all font-semibold text-white underline decoration-[#E50914]/60 underline-offset-4 hover:text-[#E50914]"
                      >
                        {contact.website}
                      </Ext>
                    </li>
                  )}
                </ul>
              </div>

              {associatedFounders[0] && (
                <div className="mt-8 border-t border-white/10 pt-5 text-xs text-[#B3B3B3]">
                  Owned &amp; led by{' '}
                  <Link
                    to={`/founders/${associatedFounders[0].id}`}
                    className="font-bold text-white hover:text-[#E50914]"
                  >
                    {associatedFounders[0].name}
                  </Link>
                </div>
              )}
            </div>

            <div
              className="dark-media relative flex flex-col justify-between overflow-hidden rounded-2xl p-8 shadow-2xl md:p-10"
              style={{ background: grad(b.hue) }}
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/80">
                  Direct Enquiry Portal
                </span>
                <h3 className="serif mt-3 text-3xl font-light leading-tight text-white md:text-4xl">
                  Connect with {b.name}.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/85">
                  Send an enquiry directly to our team for services, partnerships, or business support.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => context?.onOpenInquiry?.(b.id)}
                  className="btn btn-red"
                >
                  <Mail size={16} />
                  <span>Send Direct Enquiry</span>
                </button>

                {contact.website && (
                  <Ext href={contact.website} className="btn btn-ghost">
                    <span>Visit Official Website</span>
                    <ExternalLink size={14} />
                  </Ext>
                )}
              </div>
            </div>
          </div>

          <BusinessSocialSection
            businessName={b.name}
            social={businessSocial}
          />

          {/* Business Branding Attribution Bar */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#303030] bg-[#141414]/80 px-6 py-4">
            <div className="flex items-center gap-3.5">
              <BusinessLogo b={b} size="sm" />
              <div>
                <p className="text-sm font-bold text-white">{b.name}</p>
                <p className="text-xs text-[#B3B3B3]">
                  {b.industryLabel} · 4 Founders Universe Portfolio
                </p>
              </div>
            </div>

            {associatedFounders[0] && (
              <Link
                to={`/founders/${associatedFounders[0].id}`}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E50914] transition-colors hover:text-white"
              >
                <span>Founder Profile: {associatedFounders[0].name}</span>
                <ArrowRight size={13} />
              </Link>
            )}
          </div>
        </section>

        {/* Section: Related Businesses */}
        <section className="pt-6">
          <SectionHeader
            eyebrow="4 Founders Universe"
            title="Explore Other Businesses"
            action={
              <Link to="/businesses" className="btn btn-outline text-xs">
                <span>All 12 Businesses</span>
                <ArrowRight size={14} />
              </Link>
            }
          />
          <Carousel>
            {relatedBusinesses.map((rel, i) => (
              <motion.div
                key={rel.id}
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(i, 4) * 0.08,
                  ease: CINEMATIC_EASE,
                }}
                className="w-[82vw] shrink-0 sm:w-80 md:w-96"
              >
                <BusinessCard b={rel} className="h-full w-full" />
              </motion.div>
            ))}
          </Carousel>
        </section>
      </div>
    </div>
  );
}
