import React from 'react';
import { useNavigate } from 'react-router-dom';
import BentoCard from './BentoCard';
import { FiGithub } from 'react-icons/fi';

export default function HireMeCard() {
  const navigate = useNavigate();
  return (
    <BentoCard hasArrow className="flex flex-col justify-between" onClick={() => navigate('/contact')}>
      <div className="mb-10 w-24 h-24 flex items-center justify-center">
        <FiGithub className="text-6xl text-brand-text" />
      </div>
      <div>
        <span className="text-[11px] font-bold tracking-widest text-brand-muted uppercase mb-1 block">Hire Me</span>
        <h3 className="text-xl font-semibold text-brand-text">Contact</h3>
      </div>
    </BentoCard>
  );
}
