import React from 'react';

export default function BrandHeader({ subtitle }) {
  return (
    <header className="w-full bg-brand-navy-dark border-b border-brand-slate py-4 px-6 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex flex-col items-center md:items-start">
        <div className="font-heading font-extrabold text-2xl tracking-wider text-brand-warm-white">
          AI <span className="text-brand-teal drop-shadow-[0_0_8px_rgba(0,212,200,0.4)]">OPS</span> EXPERT
        </div>
        {subtitle && (
          <p className="text-xs md:text-sm text-gray-400 mt-1 font-light tracking-wide text-center md:text-left">
            {subtitle}
          </p>
        )}
      </div>
      <div className="flex items-center gap-3">
        <span className="h-2 w-2 rounded-full bg-brand-teal animate-ping"></span>
        <span className="text-xs uppercase tracking-widest text-brand-teal font-medium">Portfolio Showcase</span>
        <a
          href="https://aiopsexpert.com"
          target="_blank"
          rel="noopener noreferrer"
          className="ml-2 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-navy bg-brand-teal rounded-md hover:bg-brand-teal-hover transition-colors shadow-md hover:shadow-brand-teal/20"
        >
          Contact Expert
        </a>
      </div>
    </header>
  );
}
