import React, { useEffect, useLayoutEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Search, Sparkles, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

interface NavbarProps {
  isMenuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
  onMenuExitComplete?: () => void;
  onOpenSearch?: () => void;
  onOpenInquiry?: () => void;
  onScrollToHash?: (hash: string) => void;
}

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/founders', label: 'Founders' },
  { to: '/businesses', label: 'Businesses' },
  { to: '/#journey', label: 'Our Journey' },
  { to: '/about', label: 'About Us' },
];

export default function Navbar({
  isMenuOpen,
  onToggleMenu,
  onCloseMenu,
  onMenuExitComplete,
  onOpenSearch,
  onOpenInquiry,
  onScrollToHash,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === 'light';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Immediately render the exiting mobile drawer non-interactive and remove
  // dialog semantics before paint while its 250ms Framer Motion exit finishes.
  useLayoutEffect(() => {
    const drawerEl = document.getElementById('mobile-navigation-drawer') as
      | (HTMLElement & { inert?: boolean })
      | null;
    if (!drawerEl) return;

    if (isMenuOpen) {
      drawerEl.inert = false;
      drawerEl.removeAttribute('aria-hidden');
      drawerEl.style.pointerEvents = '';
      drawerEl.setAttribute('role', 'dialog');
      drawerEl.setAttribute('aria-modal', 'true');
    } else {
      drawerEl.inert = true;
      drawerEl.setAttribute('aria-hidden', 'true');
      drawerEl.style.pointerEvents = 'none';
      drawerEl.removeAttribute('aria-modal');
      drawerEl.removeAttribute('role');
    }
  }, [isMenuOpen]);

  const handleHashClick = (hashId: string) => {
    onCloseMenu();
    if (location.pathname === '/' && location.hash === `#${hashId}`) {
      onScrollToHash?.(hashId);
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled || isMenuOpen
          ? 'border-b border-white/15 bg-[#0c0c12]/65 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_12px_36px_-15px_rgba(0,0,0,0.7),inset_0_-1px_0_rgba(255,255,255,0.06)] light:border-slate-300/75 light:bg-white/75 light:shadow-slate-900/10'
          : 'border-b border-white/10 bg-[#0c0c12]/35 backdrop-blur-xl backdrop-saturate-150 light:border-slate-300/60 light:bg-white/60'
      }`}
    >
      <nav className="wrap flex h-20 items-center justify-between" aria-label="Main Navigation">
        {/* Brand Logo */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 text-lg md:text-xl font-extrabold tracking-tight text-white focus:outline-none"
        >
          <span className="dark-media flex h-7 w-7 items-center justify-center rounded-md bg-[#E50914] text-xs font-black tracking-widest text-white shadow-md shadow-[#E50914]/40 transition-transform duration-300 group-hover:scale-105">
            4
          </span>
          <span className="tracking-tight">
            <span className="text-[#E50914] font-black">FOUNDERS</span> UNIVERSE
          </span>
        </Link>

        {/* Desktop Navigation Links with Liquid Active Indicator (#21) */}
        <div className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map(({ to, label }) => {
            if (to.includes('#')) {
              const hash = to.split('#')[1];
              const isHashActive =
                location.pathname === '/' && location.hash === `#${hash}`;
              return (
                <Link
                  key={label}
                  to={to}
                  onClick={() => handleHashClick(hash)}
                  className={`relative py-1 text-[13px] font-semibold transition-colors duration-200 ${
                    isHashActive ? 'text-white font-bold' : 'text-[#B3B3B3] hover:text-white'
                  }`}
                >
                  {label}
                  {isHashActive && (
                    <motion.span
                      layoutId="nav-liquid-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#E50914] shadow-[0_0_10px_rgba(229,9,20,0.6)]"
                    />
                  )}
                </Link>
              );
            }
            const isPathActive =
              to === '/'
                ? location.pathname === '/' && !location.hash
                : location.pathname === to || location.pathname.startsWith(`${to}/`);
            return (
              <NavLink
                key={label}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-[13px] font-semibold transition-colors duration-200 ${
                    isActive && !location.hash
                      ? 'text-white font-bold'
                      : 'text-[#B3B3B3] hover:text-white'
                  }`
                }
              >
                {label}
                {isPathActive && (
                  <motion.span
                    layoutId="nav-liquid-indicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#E50914] shadow-[0_0_10px_rgba(229,9,20,0.6)]"
                  />
                )}
              </NavLink>
            );
          })}
        </div>

        {/* Action Controls: Theme Toggle, Search & Inquiry CTA */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={(e) => toggleTheme({ clientX: e.clientX, clientY: e.clientY })}
            aria-pressed={isLight}
            aria-label={
              isLight
                ? 'Switch to cinematic dark mode'
                : 'Switch to high-contrast light mode'
            }
            title={
              isLight
                ? 'Switch to Dark Mode'
                : 'Switch to High-Contrast Light Mode'
            }
            className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-bold text-[#B3B3B3] backdrop-blur-md transition-all hover:border-white/25 hover:bg-white/10 hover:text-white light:border-slate-300 light:bg-slate-100 light:text-slate-900 light:hover:border-slate-500 light:hover:bg-slate-200"
          >
            {isLight ? (
              <Moon size={14} className="text-[#C20812]" />
            ) : (
              <Sun size={14} className="text-[#E50914]" />
            )}
            <span>{isLight ? 'Dark' : 'Light'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            className="flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-[#B3B3B3] backdrop-blur-md transition-all hover:border-white/25 hover:bg-white/10 hover:text-white light:border-slate-300 light:bg-slate-100 light:text-slate-800"
            title="Search founders and ventures (⌘K)"
          >
            <Search size={14} className="text-[#E50914]" />
            <span>Search</span>
            <kbd className="rounded border border-white/15 bg-black/40 px-1.5 py-0.5 text-[10px] font-mono text-white/60 light:border-slate-300 light:bg-white light:text-slate-700">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onOpenInquiry}
            className="btn btn-red !py-2 !px-4 !text-xs !rounded-lg"
          >
            <Sparkles size={13} />
            <span>Get in Touch</span>
          </button>
        </div>

        {/* Mobile Action & Menu Hamburger */}
        <div className="flex items-center gap-1.5 lg:hidden">
          <button
            type="button"
            onClick={(e) => toggleTheme({ clientX: e.clientX, clientY: e.clientY })}
            aria-pressed={isLight}
            aria-label={
              isLight
                ? 'Switch to cinematic dark mode'
                : 'Switch to high-contrast light mode'
            }
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-lg border border-white/10 bg-white/5 text-white/90 hover:bg-white/10 light:border-slate-300 light:bg-slate-100 light:text-slate-900"
          >
            {isLight ? (
              <Moon size={18} className="text-[#C20812]" />
            ) : (
              <Sun size={18} className="text-[#E50914]" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Open search dialog"
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-lg text-white/80 hover:bg-white/10"
          >
            <Search size={19} />
          </button>

          <button
            type="button"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={onToggleMenu}
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-lg text-white hover:bg-white/10 focus:outline-none"
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence onExitComplete={onMenuExitComplete}>
        {isMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-20 z-40 flex flex-col border-b border-white/10 bg-[#090909]/95 px-6 pb-10 pt-4 backdrop-blur-2xl lg:hidden shadow-2xl"
          >
            <div className="flex flex-col space-y-2">
              {NAV_LINKS.map(({ to, label }, idx) => {
                const isHash = to.includes('#');
                return (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    {isHash ? (
                      <Link
                        to={to}
                        onClick={(e) => {
                          if (!isMenuOpen) {
                            e.preventDefault();
                            return;
                          }
                          handleHashClick(to.split('#')[1]);
                        }}
                        className="block rounded-lg px-4 py-3 text-lg font-bold text-[#B3B3B3] hover:bg-white/5 hover:text-white"
                      >
                        {label}
                      </Link>
                    ) : (
                      <NavLink
                        to={to}
                        end={to === '/'}
                        onClick={(e) => {
                          if (!isMenuOpen) {
                            e.preventDefault();
                            return;
                          }
                          onCloseMenu();
                        }}
                        className={({ isActive }) =>
                          `block rounded-lg px-4 py-3 text-lg font-bold transition-colors ${
                            isActive
                              ? 'bg-white/10 text-[#E50914]'
                              : 'text-[#B3B3B3] hover:bg-white/5 hover:text-white'
                          }`
                        }
                      >
                        {label}
                      </NavLink>
                    )}
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-6 space-y-3 border-t border-white/10 pt-6">
              <button
                type="button"
                onClick={(e) => {
                  if (!isMenuOpen) return;
                  toggleTheme({ clientX: e.clientX, clientY: e.clientY });
                }}
                aria-pressed={isLight}
                className="btn btn-outline w-full justify-center text-sm"
              >
                {isLight ? <Moon size={16} /> : <Sun size={16} />}
                <span>
                  {isLight
                    ? 'Switch to Cinematic Dark Mode'
                    : 'Switch to High-Contrast Light Mode'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (!isMenuOpen) return;
                  onCloseMenu();
                  onOpenInquiry?.();
                }}
                className="btn btn-red w-full justify-center text-sm"
              >
                <Sparkles size={16} />
                <span>Contact Universe Leadership</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
