import React from 'react';
import BentoCard from './BentoCard';
import { FiDownloadCloud } from 'react-icons/fi';

export default function CVCard() {
  return (
    <BentoCard hasArrow className="flex flex-col justify-between" onClick={() => window.open('#', '_self')}>
      <div className="mb-10 w-24 h-24 rounded-full bg-brand-accent/10 flex items-center justify-center">
        <FiDownloadCloud className="text-4xl text-brand-accent" />
      </div>
      <div>
        <span className="text-[11px] font-bold tracking-widest text-brand-muted uppercase mb-1 block">My CV</span>
        <h3 className="text-xl font-semibold text-brand-text">Download</h3>
      </div>
    </BentoCard>
  );
}
