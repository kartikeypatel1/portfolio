import React from 'react';
import { useNavigate } from 'react-router-dom';
import BentoCard from './BentoCard';
import storyStudioImg from '../../assets/storyStudio.webp';

export default function ShowcaseCard() {
  const navigate = useNavigate();
  return (
    <BentoCard hasArrow className="flex flex-col justify-between" onClick={() => navigate('/works')}>
      <div className="mb-6 h-28 bg-brand-border rounded-xl flex items-center justify-center overflow-hidden">
        <img src={storyStudioImg} alt="StoryStudio" loading="eager" decoding="async" className="w-full h-full object-cover" />
      </div>
      <div>
        <span className="text-[11px] font-bold tracking-widest text-brand-muted uppercase mb-1 block">Showcase</span>
        <h3 className="text-xl font-semibold text-brand-text">StoryStudio</h3>
      </div>
    </BentoCard>
  );
}
