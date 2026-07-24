import React from 'react';
import { useNavigate } from 'react-router-dom';
import BentoCard from './BentoCard';
import { FiCode, FiServer, FiDatabase, FiCpu } from 'react-icons/fi';

export default function ServicesCard() {
  const navigate = useNavigate();
  return (
    <BentoCard colSpan={2} hasArrow className="flex flex-col justify-between" onClick={() => navigate('/services')}>
      <div className="flex gap-3 md:gap-6 items-center mb-10 w-full pr-10">
        <div className="flex-1 aspect-square bg-brand-bg border border-brand-border rounded-full flex items-center justify-center transition-colors hover:border-brand-accent">
          <FiCode className="text-xl md:text-3xl text-brand-text" />
        </div>
        <div className="flex-1 aspect-square bg-brand-bg border border-brand-border rounded-full flex items-center justify-center transition-colors hover:border-brand-accent">
          <FiServer className="text-xl md:text-3xl text-brand-text" />
        </div>
        <div className="flex-1 aspect-square bg-brand-bg border border-brand-border rounded-full flex items-center justify-center transition-colors hover:border-brand-accent">
          <FiDatabase className="text-xl md:text-3xl text-brand-text" />
        </div>
        <div className="flex-1 aspect-square bg-brand-bg border border-brand-border rounded-full flex items-center justify-center transition-colors hover:border-brand-accent">
          <FiCpu className="text-xl md:text-3xl text-brand-text" />
        </div>
      </div>
      <div>
        <span className="text-[11px] font-bold tracking-widest text-brand-muted uppercase mb-1 block">Specialization</span>
        <h3 className="text-xl font-semibold text-brand-text">Services Offering</h3>
      </div>
    </BentoCard>
  );
}
