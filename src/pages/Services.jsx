import React from 'react';
import { motion } from 'framer-motion';
import BentoCard from '../components/bento/BentoCard';
import { FiCode, FiServer, FiCpu, FiBarChart2 } from 'react-icons/fi';
import SocialCard from '../components/bento/SocialCard';
import CTACard from '../components/bento/CTACard';
import HireMeCard from '../components/bento/HireMeCard';

export default function Services() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-4"
    >
      <div className="flex items-center justify-center gap-4 mb-12">
        <span className="text-2xl text-brand-muted opacity-50">❋</span>
        <h2 className="text-4xl md:text-5xl font-bold text-brand-text uppercase tracking-wide">My Offerings</h2>
        <span className="text-2xl text-brand-muted opacity-50">❋</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Sidebar Menu Style */}
        <BentoCard className="col-span-1 flex flex-col justify-center space-y-12">
          <div className="flex items-center gap-6">
            <FiBarChart2 className="text-3xl text-brand-muted" />
            <span className="text-sm font-bold tracking-widest text-brand-text uppercase">Data Analytics & BI</span>
          </div>
          <div className="flex items-center gap-6">
            <FiServer className="text-3xl text-brand-muted" />
            <span className="text-sm font-bold tracking-widest text-brand-text uppercase">Backend & Databases</span>
          </div>
          <div className="flex items-center gap-6">
            <FiCode className="text-3xl text-brand-muted" />
            <span className="text-sm font-bold tracking-widest text-brand-text uppercase">Full-Stack Web</span>
          </div>
          <div className="flex items-center gap-6">
            <FiCpu className="text-3xl text-brand-muted" />
            <span className="text-sm font-bold tracking-widest text-brand-text uppercase">AI Integration</span>
          </div>
        </BentoCard>

        {/* Right Content Cards */}
        <div className="col-span-1 lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          <BentoCard>
            <h3 className="text-sm font-bold tracking-widest text-brand-text uppercase mb-4">Data Analytics & BI</h3>
            <p className="text-brand-muted text-sm leading-relaxed">
              Building interactive Power BI dashboards, DAX measures, Power Query transformations, and Excel/Python EDA workflows for actionable KPI reporting.
            </p>
          </BentoCard>
          <BentoCard>
            <h3 className="text-sm font-bold tracking-widest text-brand-text uppercase mb-4">Backend & Databases</h3>
            <p className="text-brand-muted text-sm leading-relaxed">
              Designing robust REST APIs and managing relational & NoSQL databases using Node.js, Express, PostgreSQL, and MongoDB.
            </p>
          </BentoCard>
          <BentoCard>
            <h3 className="text-sm font-bold tracking-widest text-brand-text uppercase mb-4">Full-Stack Web</h3>
            <p className="text-brand-muted text-sm leading-relaxed">
              End-to-end development integrating responsive React & Tailwind CSS frontends with scalable backends for seamless web applications.
            </p>
          </BentoCard>
          <BentoCard>
            <h3 className="text-sm font-bold tracking-widest text-brand-text uppercase mb-4">AI Integration</h3>
            <p className="text-brand-muted text-sm leading-relaxed">
              Incorporating LLMs and AI workflows into web apps (like StoryStudio and InterviewAI) to create smart, generative, and personalized user experiences.
            </p>
          </BentoCard>
        </div>

        {/* Technical Skills */}
        <BentoCard className="col-span-1 lg:col-span-3">
          <h3 className="text-xl font-bold tracking-widest text-brand-text uppercase mb-8">Technical Skills</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="text-sm font-bold tracking-widest text-brand-muted uppercase mb-4">Languages & Databases</h4>
              <div className="flex flex-wrap gap-2">
                {['SQL', 'Python', 'C++', 'JavaScript', 'C', 'PostgreSQL', 'MongoDB'].map(skill => (
                  <span key={skill} className="px-3 py-1 text-xs font-medium bg-brand-surface-hover border border-brand-border rounded-full text-brand-text">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-sm font-bold tracking-widest text-brand-muted uppercase mb-4">Data Analytics & BI</h4>
              <div className="flex flex-wrap gap-2">
                {['Power BI', 'Power Query', 'DAX', 'Pandas', 'NumPy', 'Matplotlib', 'Excel (Pivot, XLOOKUP)', 'EDA', 'KPI Tracking', 'Data Modeling'].map(skill => (
                  <span key={skill} className="px-3 py-1 text-xs font-medium bg-brand-surface-hover border border-brand-border rounded-full text-brand-text">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-sm font-bold tracking-widest text-brand-muted uppercase mb-4">Web & Developer Tools</h4>
              <div className="flex flex-wrap gap-2">
                {['ReactJS', 'Redux', 'NodeJS', 'ExpressJS', 'TailwindCSS', 'HTML', 'Git', 'GitHub', 'VS Code', 'Postman', 'Figma', 'Vercel', 'Netlify'].map(skill => (
                  <span key={skill} className="px-3 py-1 text-xs font-medium bg-brand-surface-hover border border-brand-border rounded-full text-brand-text">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </BentoCard>

        {/* Bottom Row */}
        <div className="col-span-1">
          <SocialCard />
        </div>
        <div className="col-span-1 lg:col-span-1">
          <CTACard />
        </div>
        <div className="col-span-1">
          <HireMeCard />
        </div>
      </div>
    </motion.div>
  );
}
