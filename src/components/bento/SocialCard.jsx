import React from 'react';
import BentoCard from './BentoCard';
import { FiGithub, FiLinkedin, FiInstagram, FiTwitter } from 'react-icons/fi';
import { SiLeetcode, SiCodechef, SiGeeksforgeeks } from 'react-icons/si';

export default function SocialCard() {
  return (
    <BentoCard hasArrow className="flex flex-col justify-between">
      <div className="flex flex-wrap gap-3 items-center mb-10 mt-4">
        <a href="https://github.com/kartikeypatel1" target="_self" rel="noreferrer" className="w-12 h-12 rounded-full border border-brand-border bg-brand-bg flex items-center justify-center hover:text-brand-accent hover:border-brand-accent transition-colors z-10 flex-shrink-0">
          <FiGithub className="text-xl" />
        </a>
        <a href="https://linkedin.com/in/kartikey-n-patel" target="_self" rel="noreferrer" className="w-12 h-12 rounded-full border border-brand-border bg-brand-bg flex items-center justify-center hover:text-brand-accent hover:border-brand-accent transition-colors z-10 flex-shrink-0">
          <FiLinkedin className="text-xl" />
        </a>
        <a href="https://x.com/KartikeyPatel01" target="_self" rel="noreferrer" className="w-12 h-12 rounded-full border border-brand-border bg-brand-bg flex items-center justify-center hover:text-brand-accent hover:border-brand-accent transition-colors z-10 flex-shrink-0">
          <FiTwitter className="text-xl" />
        </a>
        <a href="https://www.instagram.com/_.not_kartikeyy/" target="_self" rel="noreferrer" className="w-12 h-12 rounded-full border border-brand-border bg-brand-bg flex items-center justify-center hover:text-brand-accent hover:border-brand-accent transition-colors z-10 flex-shrink-0">
          <FiInstagram className="text-xl" />
        </a>
        <a href="https://leetcode.com/u/kartikey_patel88/" target="_self" rel="noreferrer" className="w-12 h-12 rounded-full border border-brand-border bg-brand-bg flex items-center justify-center hover:text-brand-accent hover:border-brand-accent transition-colors z-10 flex-shrink-0">
          <SiLeetcode className="text-xl" />
        </a>
        <a href="https://www.codechef.com/users/kartikey_patel" target="_self" rel="noreferrer" className="w-12 h-12 rounded-full border border-brand-border bg-brand-bg flex items-center justify-center hover:text-brand-accent hover:border-brand-accent transition-colors z-10 flex-shrink-0">
          <SiCodechef className="text-xl" />
        </a>
        <a href="https://www.geeksforgeeks.org/profile/kartikeypatel01" target="_self" rel="noreferrer" className="w-12 h-12 rounded-full border border-brand-border bg-brand-bg flex items-center justify-center hover:text-brand-accent hover:border-brand-accent transition-colors z-10 flex-shrink-0">
          <SiGeeksforgeeks className="text-xl" />
        </a>
      </div>
      <div>
        <span className="text-[11px] font-bold tracking-widest text-brand-muted uppercase mb-1 block">Stay with me</span>
        <h3 className="text-xl font-semibold text-brand-text">Profiles</h3>
      </div>
    </BentoCard>
  );
}
