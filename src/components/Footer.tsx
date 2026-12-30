import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ExternalLink, Mail, Sparkles } from 'lucide-react';
import { founders } from '../data/founders';
import { getBusiness } from '../data/businesses';
import {
  socialMediaConfig,
  footerBusinessSocialLinks,
} from '../data/socialLinks';
import Ext from './Ext';
import BusinessLogo from './BusinessLogo';
import { InstagramIconBadge } from './InstagramConnect';

interface FooterProps {
  onOpenInquiry?: () => void;
}

export default function Footer({ onOpenInquiry }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="mt-32 scroll-mt-20 border-t border-[#303030] bg-[#141414] text-white"
    >
      <div className="wrap py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1.2fr_1.1fr]">
          {/* Column 1: Brand & Tagline */}
          <div className="space-y-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xl font-black tracking-tight"
            >
              <span className="dark-media flex h-7 w-7 items-center justify-center rounded-md bg-[#E50914] text-xs font-black text-white">
                4
              </span>
              <span>
                <span className="font-black text-[#E50914]">FOUNDERS</span> UNIVERSE
              </span>
            </Link>

            <p className="serif text-2xl font-light text-white/90 md:text-3xl">
              Four individuals. Twelve ventures. One vision.
            </p>

            <p className="max-w-sm text-xs leading-relaxed text-[#B3B3B3]">
              A unified digital portfolio uniting four entrepreneurs across financial services, IT & software, two-wheeler mobility, poultry & agriculture, food retail, paper distribution & manufacturing, transportation, and on-demand battery care.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenInquiry}
                className="btn btn-red !px-4 !py-2 !text-xs"
              >
                <Sparkles size={13} />
                <span>Get in Touch</span>
              </button>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#E50914]">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B3B3B3]">
              <li>
                <Link to="/" className="transition hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/founders" className="transition hover:text-white">
                  Founders
                </Link>
              </li>
              <li>
                <Link to="/businesses" className="transition hover:text-white">
                  Businesses
                </Link>
              </li>
              <li>
                <Link to="/#journey" className="transition hover:text-white">
                  Our Journey
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-white">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: The Four Founders */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#E50914]">
              The Founders
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-[#B3B3B3]">
              {founders.map((f) => (
                <li key={f.id}>
                  <div className="flex flex-col">
                    <Link
                      to={`/founders/${f.id}`}
                      className="group flex flex-col transition hover:text-white"
                    >
                      <span className="font-semibold text-white/90 group-hover:text-[#E50914]">
                        {f.name}
                      </span>
                      <span className="line-clamp-1 text-[11px] text-[#B3B3B3]">
                        {f.designation}
                      </span>
                    </Link>
                    {f.socialLinks?.portfolio && (
                      <Ext
                        href={f.socialLinks.portfolio}
                        className="mt-1 inline-flex w-fit items-center gap-1 text-[11px] font-semibold text-[#E50914] transition-colors hover:text-white"
                      >
                        <span>Personal Portfolio</span>
                        <ExternalLink size={11} />
                      </Ext>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Connect & Direct Inquiry */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#E50914]">
              Direct Enquiries
            </h4>
            <p className="text-sm text-[#B3B3B3]">
              Reach out directly to connect with any of the four founders or enquire about any of our twelve businesses.
            </p>
            <button
              type="button"
              onClick={onOpenInquiry}
              className="btn btn-outline !px-4 !py-2 !text-xs"
            >
              <Mail size={14} />
              <span>Open Enquiry Form</span>
            </button>
          </div>
        </div>

        {/* Social & Instagram Connectivity Directory */}
        <div className="mt-14 border-t border-[#303030]/70 pt-10">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <InstagramIconBadge size="sm" />
              <div>
                <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
                  Instagram Network
                </h4>
                <p className="text-[11px] text-[#B3B3B3]">
                  Direct links to founder personal profiles and connected business accounts
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Personal Founder Profiles */}
            <div className="min-w-0 rounded-2xl border border-[#303030] bg-[#191919]/70 p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#E50914]">
                Founders · Personal Profiles
              </p>
              <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                {socialMediaConfig.founders.map((item) => (
                  <Ext
                    key={item.id}
                    href={item.instagram}
                    aria-label={`${item.name} personal Instagram (${item.handle}) — opens in new tab`}
                    className="group flex min-w-0 items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#141414] px-3.5 py-2.5 text-xs transition-all duration-200 hover:border-[#dc2743]/60 hover:bg-[#1E1E1E]"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-bold text-white group-hover:text-white">
                        {item.name}
                      </p>
                      <p className="truncate text-[11px] text-[#B3B3B3]">
                        {item.handle}
                      </p>
                    </div>
                    <ExternalLink
                      size={13}
                      className="shrink-0 text-white/40 transition-colors group-hover:text-[#dc2743]"
                    />
                  </Ext>
                ))}
              </div>
            </div>

            {/* Business Brand Profiles */}
            <div className="min-w-0 rounded-2xl border border-[#303030] bg-[#191919]/70 p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#E50914]">
                Businesses · Brand Profiles
              </p>
              <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                {footerBusinessSocialLinks.map((item) => {
                  const displayName = item.isAssociatedBrand
                    ? `${item.name} · Exide Associated Brand`
                    : item.footerGroupLabel || item.name;
                  const business = getBusiness(item.id);
                  return (
                    <Ext
                      key={item.id}
                      href={item.instagram}
                      aria-label={
                        item.isAssociatedBrand
                          ? `${item.associatedBrandName} associated brand Instagram for ${item.name} (${item.handle}) — opens in new tab`
                          : `${displayName} Instagram (${item.handle}) — opens in new tab`
                      }
                      className="group flex min-w-0 items-center justify-between gap-2.5 rounded-xl border border-white/10 bg-[#141414] px-3 py-2.5 text-xs transition-all duration-200 hover:border-[#dc2743]/60 hover:bg-[#1E1E1E]"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        {business && <BusinessLogo b={business} size="xs" />}
                        <div className="min-w-0">
                          <p className="truncate font-bold text-white">
                            {displayName}
                          </p>
                          <p className="truncate text-[11px] text-[#B3B3B3]">
                            {item.handle}
                          </p>
                        </div>
                      </div>
                      <ExternalLink
                        size={13}
                        className="shrink-0 text-white/40 transition-colors group-hover:text-[#dc2743]"
                      />
                    </Ext>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#303030]/70 pt-8 text-xs text-[#B3B3B3]">
          <p>© {new Date().getFullYear()} 4 Founders Universe. All rights reserved.</p>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex cursor-pointer items-center gap-1.5 font-semibold text-[#B3B3B3] transition-colors hover:text-white"
          >
            <span>Back to top</span>
            <ArrowUp size={14} className="text-[#E50914]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
