import React from 'react';
import { motion } from 'framer-motion';
import { useMotionProfile } from '../../context/MotionProfileContext';

interface KineticTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  delay?: number;
  highlightWords?: string[];
  highlightClassName?: string;
  immediate?: boolean;
}

/**
 * Accessible kinetic word-reveal typography (#13).
 * Exposes the full phrase once via aria-label while animating masked decorative
 * word spans. Falls back immediately to plain text in lite and reduced modes.
 */
export default function KineticText({
  text,
  as = 'h2',
  className = '',
  delay = 0,
  highlightWords = [],
  highlightClassName = 'text-[#E50914] light:text-[#DC2626]',
  immediate = false,
}: KineticTextProps) {
  const { tokens } = useMotionProfile();
  const Tag = as;

  const words = text.split(/\s+/).filter(Boolean);
  const normalizedHighlights = new Set(
    highlightWords.map((w) => w.toLowerCase().replace(/[^a-z0-9]/g, ''))
  );

  if (!tokens.enableKineticText) {
    return (
      <Tag className={className}>
        {words.map((word, idx) => {
          const clean = word.toLowerCase().replace(/[^a-z0-9]/g, '');
          const isHighlight = normalizedHighlights.has(clean);
          return (
            <React.Fragment key={`${word}-${idx}`}>
              {isHighlight ? (
                <span className={highlightClassName}>{word}</span>
              ) : (
                word
              )}
              {idx < words.length - 1 ? ' ' : ''}
            </React.Fragment>
          );
        })}
      </Tag>
    );
  }

  return (
    <Tag aria-label={text} className={className}>
      {words.map((word, idx) => {
        const clean = word.toLowerCase().replace(/[^a-z0-9]/g, '');
        const isHighlight = normalizedHighlights.has(clean);
        return (
          <span
            key={`${word}-${idx}`}
            aria-hidden="true"
            className="inline-block overflow-hidden pb-[0.06em] align-baseline"
          >
            <motion.span
              initial={{ y: '108%', opacity: 0 }}
              animate={immediate ? { y: '0%', opacity: 1 } : undefined}
              whileInView={immediate ? undefined : { y: '0%', opacity: 1 }}
              viewport={immediate ? undefined : { once: true, margin: '-30px' }}
              transition={{
                duration: tokens.durationBase,
                delay: delay + idx * Math.min(0.06, tokens.stagger),
                ease: tokens.ease,
              }}
              className={`inline-block ${isHighlight ? highlightClassName : ''}`}
            >
              {word}
            </motion.span>
            {idx < words.length - 1 ? '\u00A0' : ''}
          </span>
        );
      })}
    </Tag>
  );
}
