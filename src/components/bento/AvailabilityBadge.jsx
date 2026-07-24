import React from 'react';

export default function AvailabilityBadge() {
  return (
    <div className="col-span-1 md:col-span-2 overflow-hidden bg-brand-surface border border-brand-border rounded-full py-3 px-6 flex items-center mb-4">
      <div className="whitespace-nowrap animate-marquee flex items-center text-xs font-semibold text-brand-muted tracking-widest uppercase">
        <span className="mx-4">I am available for <span className="text-brand-text"> work</span></span>
        <span className="mx-4">•</span>
        <span className="mx-4">I am available for <span className="text-brand-text"> work</span></span>
        <span className="mx-4">•</span>
        <span className="mx-4">I am available for <span className="text-brand-text"> work</span></span>
        <span className="mx-4">•</span>
        <span className="mx-4">I am available for <span className="text-brand-text"> work</span></span>
        <span className="mx-4">•</span>
      </div>
    </div>
  );
}
