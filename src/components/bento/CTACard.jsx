import React from 'react';
import { useNavigate } from 'react-router-dom';
import BentoCard from './BentoCard';
import { FiStar } from 'react-icons/fi';

export default function CTACard() {
  const navigate = useNavigate();
  return (
    <BentoCard colSpan={2} hasArrow className="flex flex-col justify-between relative overflow-hidden" onClick={() => navigate('/contact')}>
      {/* Decorative large background star */}
      <div className="absolute top-0 right-0 text-brand-muted opacity-5 transform translate-x-1/4 -translate-y-1/4 pointer-events-none">
         <FiStar className="text-[200px]" />
      </div>
      
      <div className="mb-10 relative z-10">
        <FiStar className="text-4xl text-brand-text" />
      </div>
      <div className="relative z-10">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-text leading-tight md:leading-[1.1]">
          Let's <br /> work <span className="text-brand-accent">together.</span>
        </h2>
      </div>
    </BentoCard>
  );
}
