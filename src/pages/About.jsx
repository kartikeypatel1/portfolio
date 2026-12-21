import React, { useState } from 'react';
import { motion } from 'framer-motion';
import BentoCard from '../components/bento/BentoCard';
import CTACard from '../components/bento/CTACard';
import SocialCard from '../components/bento/SocialCard';
import CertificateModal from '../components/CertificateModal';
import profileImg from '../assets/profile.webp';
import profileHoverImg from '../assets/profile-hover.webp';

export default function About() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-4"
    >
      <div className="flex items-center justify-center gap-4 mb-12">
        <span className="text-2xl text-brand-muted opacity-50">❋</span>
        <h2 className="text-4xl md:text-5xl font-bold text-brand-text uppercase tracking-wide">Self-Summary</h2>
        <span className="text-2xl text-brand-muted opacity-50">❋</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Profile Info */}
        <BentoCard colSpan={3} className="flex flex-col md:flex-row gap-8 items-center">
          <div className="w-full md:w-1/3 aspect-square bg-brand-border rounded-3xl overflow-hidden flex-shrink-0 relative group/pic">
            <img
              src={profileImg}
              alt="Kartikey Patel"
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
            />
            <img
              src={profileHoverImg}
              alt="Kartikey Patel Colored"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover/pic:opacity-100 transition-opacity duration-500"
            />
          </div>
          <div className="w-full md:w-2/3">
            <span className="text-xs font-bold tracking-widest text-brand-accent uppercase mb-2 block">Data Analyst & Full-Stack Developer</span>
            <h1 className="text-4xl md:text-5xl font-bold text-brand-text mb-4">Kartikey Patel</h1>
            <p className="text-brand-muted text-lg leading-relaxed">
              B.Tech Information Technology student (2027) with practical experience in SQL, Python, Excel, and Power BI, alongside full-stack MERN development. Skilled in data cleaning, transformation, exploratory data analysis, KPI reporting, and business intelligence—building financial and e-commerce dashboards as well as AI-powered web applications.
            </p>
          </div>
        </BentoCard>

        {/* Experience */}
        <BentoCard className="col-span-1 lg:col-span-1">
          <h3 className="text-xl font-bold text-brand-text mb-6">Experience</h3>
          <div className="space-y-6">
            <div>
              <p className="text-brand-muted text-sm font-semibold mb-1">07 2025 – 08 2025</p>
              <h4 className="text-brand-text font-bold">Web Development Intern</h4>
              <p className="text-brand-muted text-sm">IBM MOOC</p>
            </div>
            <div>
              <p className="text-brand-muted text-sm font-semibold mb-1">12 2023 – 10 2025</p>
              <h4 className="text-brand-text font-bold">Camp Instructor</h4>
              <p className="text-brand-muted text-sm">Light De Literacy</p>
            </div>
          </div>
        </BentoCard>

        {/* Education */}
        <BentoCard className="col-span-1 lg:col-span-2">
          <h3 className="text-xl font-bold text-brand-text mb-6">Education</h3>
          <div className="space-y-4">
            <div>
              <p className="text-brand-muted text-sm font-semibold mb-1">Oct 2023 – Jul 2027</p>
              <h4 className="text-brand-text font-bold">B.Tech in Information Technology</h4>
              <p className="text-brand-muted text-sm">ABES Engineering College, Ghaziabad (CGPA: 8.36/10)</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <p className="text-brand-muted text-sm font-semibold mb-1">Apr 2021 – Mar 2022</p>
                <h4 className="text-brand-text font-bold text-sm">Senior Secondary — Class XII (75.6%)</h4>
                <p className="text-brand-muted text-xs">Dr. Zakir Husain Inter College, Gursahaiganj</p>
              </div>
              <div>
                <p className="text-brand-muted text-sm font-semibold mb-1">2019 – 2020</p>
                <h4 className="text-brand-text font-bold text-sm">High School — Class X (82.16%)</h4>
                <p className="text-brand-muted text-xs">Dr. Zakir Husain Inter College, Gursahaiganj</p>
              </div>
            </div>
          </div>
        </BentoCard>

        {/* Certifications */}
        <BentoCard colSpan={3}>
          <h3 className="text-xl font-bold text-brand-text mb-6">Certifications & Achievements</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Microsoft Power BI',
                issuer: 'Satish Dhawale',
                date: '2026',
                image: null
              },
              {
                title: 'ABTalks 60-Day Claude AI Mastery Challenge',
                issuer: 'Completion Certificate',
                date: '2026',
                image: null
              },
              {
                title: 'Competitive Programming',
                issuer: '3-Star CodeChef • 450+ LeetCode • 50+ Codeforces',
                date: '2026',
                image: null
              },
              {
                title: 'Python for Data Science',
                issuer: 'NPTEL',
                date: '2024',
                image: '/certificates/python for data science.webp'
              },
              {
                title: 'Enterprise Design Thinking Practitioner',
                issuer: 'IBM',
                date: '2025',
                image: '/certificates/Enterprise design thinking.webp'
              },
              {
                title: 'Cloud Architect Badge',
                issuer: 'AWS',
                date: '2025',
                image: '/certificates/cloud architech badge.webp'
              },
              {
                title: 'Generative AI Professional',
                issuer: 'Oracle Cloud Infrastructure',
                date: '2024',
                image: '/certificates/oracle gen ai.webp'
              },
              {
                title: 'Complete Python',
                issuer: 'HCL Guvi',
                date: '2024',
                image: '/certificates/python certificate by guvi.webp'
              },
              {
                title: 'Web Development',
                issuer: 'IBM',
                date: '2024',
                image: '/certificates/web development.webp'
              },
              {
                title: 'HTML',
                issuer: 'Certification',
                date: '2024',
                image: '/certificates/HTML.webp'
              },
              {
                title: 'Hack2skill',
                issuer: 'Hackathon / Event',
                date: '2024',
                image: '/certificates/Hack2skill-Certificate.webp'
              },
              {
                title: 'Introduction to Data Science',
                issuer: 'Course',
                date: '2024',
                image: '/certificates/introduction to data science.webp'
              }
            ].map((cert, idx) => (
              <div key={idx} className="bg-brand-bg border border-brand-border rounded-2xl p-6 transition-colors duration-200 hover:border-brand-accent group flex flex-col justify-between">
                <div>
                  <h4 className="text-brand-text font-bold text-lg mb-1 group-hover:text-brand-accent transition-colors">{cert.title}</h4>
                  <p className="text-brand-muted text-sm mb-4">{cert.issuer}</p>
                </div>
                {cert.image ? (
                  <button
                    onClick={() => setSelectedCertificate(cert)}
                    className="text-brand-accent text-sm font-medium hover:underline inline-flex items-center gap-1 w-fit"
                  >
                    View Credential <span className="text-xs">↗</span>
                  </button>
                ) : (
                  <span className="text-xs font-semibold tracking-wider text-brand-muted uppercase">Verified Milestone</span>
                )}
              </div>
            ))}
          </div>
        </BentoCard>

        {/* Skills */}
        <BentoCard colSpan={3}>
          <h3 className="text-xl font-bold text-brand-text mb-6">Skills</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <h4 className="text-xs font-bold tracking-widest text-brand-muted uppercase mb-3">Programming & Databases</h4>
              <div className="flex flex-wrap gap-2">
                {['SQL', 'Python', 'C++', 'JavaScript', 'C', 'PostgreSQL', 'MongoDB'].map((skill, idx) => (
                  <span key={idx} className="bg-brand-bg border border-brand-border px-3 py-1.5 rounded-full text-brand-text font-medium text-xs hover:border-brand-accent transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold tracking-widest text-brand-muted uppercase mb-3">Data Analysis & BI</h4>
              <div className="flex flex-wrap gap-2">
                {['Power BI', 'Power Query', 'DAX', 'Pandas', 'NumPy', 'Matplotlib', 'Microsoft Excel', 'EDA', 'Data Cleaning', 'KPI Tracking', 'Data Modeling'].map((skill, idx) => (
                  <span key={idx} className="bg-brand-bg border border-brand-border px-3 py-1.5 rounded-full text-brand-text font-medium text-xs hover:border-brand-accent transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold tracking-widest text-brand-muted uppercase mb-3">Web & Developer Tools</h4>
              <div className="flex flex-wrap gap-2">
                {['ReactJS', 'Redux', 'NodeJS', 'ExpressJS', 'TailwindCSS', 'HTML', 'Git', 'GitHub', 'VS Code', 'Postman'].map((skill, idx) => (
                  <span key={idx} className="bg-brand-bg border border-brand-border px-3 py-1.5 rounded-full text-brand-text font-medium text-xs hover:border-brand-accent transition-colors cursor-default">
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
        <div className="col-span-1 lg:col-span-2">
          <CTACard />
        </div>
      </div>

      <CertificateModal
        isOpen={!!selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
        certificate={selectedCertificate}
      />
    </motion.div>
  );
}
