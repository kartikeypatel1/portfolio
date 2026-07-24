import React from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { motion } from 'framer-motion';

export default function BentoCard({ 
  children, 
  className = '', 
  onClick, 
  hasArrow = false,
  colSpan = 1,
  rowSpan = 1
}) {
  const colClass = colSpan === 2 ? 'md:col-span-2' : colSpan === 3 ? 'md:col-span-3' : colSpan === 4 ? 'md:col-span-4' : 'col-span-1';
  const rowClass = rowSpan === 2 ? 'row-span-2' : 'row-span-1';

  return (
    <div 
      className={`relative group bg-brand-surface border border-brand-border rounded-3xl p-8 transition-colors duration-200 hover:bg-brand-surface-hover hover:border-brand-text/20 overflow-hidden ${colClass} ${rowClass} ${className} ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
    >
      {children}
      
      {hasArrow && (
        <div className="absolute bottom-8 right-8 w-12 h-12 rounded-full border border-brand-border flex items-center justify-center text-brand-muted transition-all duration-200 group-hover:text-brand-text group-hover:border-brand-text group-hover:rotate-45">
          <FiArrowUpRight className="text-2xl" />
        </div>
      )}
    </div>
  );
}
