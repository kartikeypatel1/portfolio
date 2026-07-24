import React from 'react';
import { motion } from 'framer-motion';

import HeroCard from '../components/bento/HeroCard';
import AvailabilityBadge from '../components/bento/AvailabilityBadge';
import HireMeCard from '../components/bento/HireMeCard';
import ShowcaseCard from '../components/bento/ShowcaseCard';
import CVCard from '../components/bento/CVCard';
import ServicesCard from '../components/bento/ServicesCard';
import SocialCard from '../components/bento/SocialCard';
import StatsCard from '../components/bento/StatsCard';
import CTACard from '../components/bento/CTACard';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

const MotionItem = ({ children }) => (
  <motion.div variants={itemVariants} className="h-full flex flex-col">
    {children}
  </motion.div>
);

export default function Home() {
  return (
    <>
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Row 1 & 2 (Left col 2x2) */}
        <div className="col-span-1 md:col-span-2 row-span-2 flex flex-col h-full">
          <MotionItem><HeroCard /></MotionItem>
        </div>

        {/* Availability Badge */}
        <div className="col-span-1 md:col-span-2 flex flex-col h-full">
            <MotionItem><AvailabilityBadge /></MotionItem>
        </div>

        {/* Hire Me & Showcase */}
        <div className="col-span-1 flex flex-col h-full">
            <MotionItem><HireMeCard /></MotionItem>
        </div>
        <div className="col-span-1 flex flex-col h-full">
            <MotionItem><ShowcaseCard /></MotionItem>
        </div>

        {/* Row 3 */}
        <div className="col-span-1 flex flex-col h-full">
            <MotionItem><CVCard /></MotionItem>
        </div>
        <div className="col-span-1 md:col-span-2 flex flex-col h-full">
            <MotionItem><ServicesCard /></MotionItem>
        </div>
        <div className="col-span-1 flex flex-col h-full">
            <MotionItem><SocialCard /></MotionItem>
        </div>

        {/* Row 4 */}
        <div className="col-span-1 md:col-span-2 flex flex-col h-full">
            <MotionItem><StatsCard /></MotionItem>
        </div>
        <div className="col-span-1 md:col-span-2 flex flex-col h-full">
            <MotionItem><CTACard /></MotionItem>
        </div>
      </motion.div>
      

    </>
  );
}
