import React from 'react';
import BentoCard from './BentoCard';
import { FiDownloadCloud } from 'react-icons/fi';
import resumePdf from '../../assets/kartikeypatel-GS.pdf';

export default function CVCard() {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = resumePdf;
    link.download = 'KartikeyPatel_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <BentoCard hasArrow className="flex flex-col justify-between" onClick={handleDownload}>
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
