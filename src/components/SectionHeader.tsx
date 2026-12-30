import React from 'react';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  sub?: string;
  id?: string;
  action?: React.ReactNode;
  centered?: boolean;
}

export default function SectionHeader({
  eyebrow,
  title,
  sub,
  id,
  action,
  centered = false,
}: SectionHeaderProps) {
  return (
    <header
      id={id}
      className={`mb-10 flex scroll-mt-28 flex-wrap items-end justify-between gap-5 md:mb-14 ${
        centered ? 'text-center flex-col items-center justify-center' : ''
      }`}
    >
      <div className={centered ? 'max-w-2xl mx-auto' : 'max-w-3xl'}>
        {eyebrow && (
          <p className="mb-3.5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.3em] text-[#E50914]">
            <span className="h-px w-8 bg-[#E50914]" />
            {eyebrow}
          </p>
        )}
        <h2 className="text-[clamp(2.2rem,4.5vw,3.75rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white">
          {title}
        </h2>
        {sub && <p className="mt-3.5 text-base md:text-lg leading-relaxed text-[#B3B3B3]">{sub}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </header>
  );
}
