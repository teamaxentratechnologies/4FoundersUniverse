import React from 'react';

interface ExtProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href?: string;
  children: React.ReactNode;
  className?: string;
}

export default function Ext({ href, children, className = '', ...props }: ExtProps) {
  const isDead = !href || href === '#' || href.trim() === '';
  const isExternal = !isDead && /^https?:\/\//i.test(href);

  return (
    <a
      href={isDead ? '#' : href}
      onClick={isDead ? (e) => e.preventDefault() : undefined}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={className}
      {...props}
    >
      {children}
    </a>
  );
}
