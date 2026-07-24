import React from 'react';
import BentoCard from './BentoCard';

export default function StatsCard() {
  return (
    <BentoCard colSpan={2} className="flex items-center justify-between">
      <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
        <span className="text-3xl md:text-4xl font-bold text-brand-text mb-2">270+</span>
        <span className="text-[10px] md:text-xs font-semibold text-brand-muted uppercase tracking-wider">LeetCode Problems</span>
      </div>
      
      <div className="w-px h-24 bg-brand-border" />
      
      <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
        <span className="text-3xl md:text-4xl font-bold text-brand-text mb-2">05</span>
        <span className="text-[10px] md:text-xs font-semibold text-brand-muted uppercase tracking-wider">Featured Projects</span>
      </div>
      
      <div className="w-px h-24 bg-brand-border" />
      
      <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
        <span className="text-3xl md:text-4xl font-bold text-brand-text mb-2">8.36</span>
        <span className="text-[10px] md:text-xs font-semibold text-brand-muted uppercase tracking-wider">CGPA</span>
      </div>
       <div className="w-px h-24 bg-brand-border" />
      
      <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
        <span className="text-3xl md:text-4xl font-bold text-brand-text mb-2">3 Star</span>
        <span className="text-[10px] md:text-xs font-semibold text-brand-muted uppercase tracking-wider">CodeChef</span>
      </div>
    </BentoCard>
  );
}
