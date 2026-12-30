import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Heart,
  Lightbulb,
  Compass,
} from 'lucide-react';
import { about, milestones } from '../data/milestones';
import { businesses } from '../data/businesses';
import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';
import Timeline from '../components/Timeline';

export default function AboutUs() {
  const narrativeBlocks = [
    { title: 'Our Story', content: about.story, icon: Compass },
    { title: 'How We Came Together', content: about.together, icon: Heart },
    { title: 'Our Mission', content: about.mission, icon: ShieldCheck },
    { title: 'Our Vision', content: about.vision, icon: Lightbulb },
  ];

  const valueDescriptions: Record<string, string> = {
    'Hands-On Execution':
      'Every venture is actively guided by its founder—bridging strategic direction with day-to-day operational accountability.',
    'Customer Trust':
      'Whether advising families on investments, servicing two-wheelers, or delivering fresh retail and battery care, consistency comes first.',
    'Cross-Sector Synergy':
      'Sharing operational insights across technology, agriculture, retail, manufacturing, and mobility strengthens every business in the portfolio.',
    'Sustainable Growth':
      'Expanding thoughtfully across physical infrastructure and modern digital platforms built for long-term resilience.',
  };

  return (
    <div className="wrap pt-32 pb-24 md:pt-36">
      {/* Page Header */}
      <SectionHeader
        eyebrow="About Us"
        title="About 4 Founders Universe"
        sub={`The story, values, and collective mission uniting four founders and ${businesses.length} businesses across nine diverse industries.`}
      />

      {/* Narrative Blocks Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {narrativeBlocks.map(({ title, content, icon: Icon }, idx) => (
          <Reveal
            key={title}
            delay={idx * 0.08}
            className="rounded-2xl border border-[#303030] bg-[#141414] p-8 transition-colors hover:border-white/20"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-lg bg-white/5 p-2.5 text-[#E50914]">
              <Icon size={20} />
            </div>
            <h3 className="text-2xl font-extrabold text-white">{title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#B3B3B3] md:text-base">
              {content}
            </p>
          </Reveal>
        ))}
      </div>

      {/* Shared Principles & Values */}
      <div className="mt-24">
        <SectionHeader
          eyebrow="Ethos"
          title="Core Operating Principles"
          sub="The shared standards guiding our four founders across every enterprise."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {about.values.map((val, i) => (
            <Reveal
              key={val}
              delay={i * 0.08}
              className="group rounded-2xl border border-[#303030] bg-[#1F1F1F] p-7 transition-all hover:-translate-y-1 hover:border-[#E50914]/60"
            >
              <span className="serif text-4xl font-light text-white/20 transition-colors group-hover:text-[#E50914]">
                0{i + 1}
              </span>
              <h4 className="mt-3 text-lg font-bold text-white">{val}</h4>
              <p className="mt-2 text-xs leading-relaxed text-[#B3B3B3]">
                {valueDescriptions[val] ||
                  'Committed to upholding practical reliability across every venture.'}
              </p>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Timeline Recap */}
      <div className="mt-28 border-t border-[#303030] pt-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div className="lg:sticky lg:top-28 lg:h-max">
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#E50914]">
              Chronology
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white md:text-4xl">
              Our Collective Journey
            </h2>
            <p className="mt-3 text-sm text-[#B3B3B3]">
              Tracing how four entrepreneurs built an ecosystem spanning twelve specialized ventures.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/founders" className="btn btn-red text-xs">
                <span>Meet the 4 Founders</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div>
            <Timeline items={milestones} />
          </div>
        </div>
      </div>

      {/* Future Ambitions CTA */}
      <Reveal className="mt-28">
        <div className="grain relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-white/[0.08] to-white/[0.03] p-8 text-center backdrop-blur-2xl backdrop-saturate-150 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.2)] md:p-14 light:border-slate-300/60 light:from-white/80 light:to-slate-100/75 light:shadow-[0_18px_42px_-20px_rgba(15,23,42,0.12)]">
          <Sparkles size={32} className="mx-auto text-[#E50914]" />
          <h3 className="mt-4 text-2xl font-extrabold text-white md:text-4xl">
            Looking Ahead
          </h3>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#B3B3B3] md:text-base">
            {about.future}
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link to="/businesses" className="btn btn-red">
              <span>Explore All {businesses.length} Businesses</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
