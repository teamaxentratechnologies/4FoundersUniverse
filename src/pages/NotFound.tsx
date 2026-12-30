import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Compass } from 'lucide-react';
import { CINEMATIC_EASE } from '../components/Reveal';

export default function NotFound() {
  return (
    <section className="grain relative flex min-h-[85vh] items-center justify-center px-6 py-24 text-center">
      {/* Background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E50914]/15 blur-[120px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: CINEMATIC_EASE }}
        className="relative z-10 max-w-lg"
      >
        <span className="serif text-8xl md:text-9xl font-light text-[#E50914] drop-shadow-[0_0_40px_rgba(229,9,20,0.5)]">
          404
        </span>

        <h1 className="mt-4 text-2xl md:text-3xl font-extrabold text-white">
          This coordinate does not exist in our universe.
        </h1>

        <p className="mt-3 text-sm text-[#B3B3B3] leading-relaxed">
          The page or asset you are searching for might have moved or is not cataloged in our ecosystem directory.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link to="/" className="btn btn-red">
            <Home size={16} />
            <span>Return to Universe Home</span>
          </Link>
          <Link to="/businesses" className="btn btn-ghost">
            <Compass size={16} />
            <span>Explore All Ventures</span>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
