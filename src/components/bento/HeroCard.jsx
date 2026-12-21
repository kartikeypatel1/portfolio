import React from 'react';
import { useNavigate } from 'react-router-dom';
import BentoCard from './BentoCard';
import profileImg from '../../assets/profile.webp';
import profileHoverImg from '../../assets/profile-hover.webp';

export default function HeroCard() {
  const navigate = useNavigate();
  return (
    <BentoCard colSpan={2} rowSpan={2} hasArrow className="flex flex-col md:flex-row items-center gap-6" onClick={() => navigate('/about')}>
      <div className="w-full md:w-1/2 aspect-square bg-brand-border rounded-tl-3xl rounded-br-3xl overflow-hidden flex-shrink-0">
        {/* Profile Photo */}
        <div className="relative w-full h-full group/pic">
          <img
            src={profileImg}
            alt="Kartikey Patel"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500"
          />
          <img
            src={profileHoverImg}
            alt="Kartikey Patel Colored"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-0 group-hover/pic:opacity-100 transition-opacity duration-500"
          />
        </div>
      </div>

      <div className="w-full md:w-1/2 flex flex-col justify-center">
        <span className="text-[11px] font-bold tracking-widest text-brand-muted uppercase mb-2">Data Analyst & Web Developer</span>
        <h1 className="text-4xl md:text-5xl font-bold text-brand-text mb-4 leading-tight">
          Kartikey <br /> Patel
        </h1>
        <p className="text-brand-muted text-sm leading-relaxed">
          B.Tech IT student building data-driven BI dashboards with SQL, Python, & Power BI alongside AI-powered web apps.
        </p>
      </div>
    </BentoCard>
  );
}
