import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import storyStudioImg from '../assets/storyStudio.png';
import calculatorImg from '../assets/calculator.png';
import razorpayImg from '../assets/razorpay.png';
import portfolioGridImg from '../assets/portfoliogrid.png';
import gitpetImg from '../assets/gitpet.png';
import ProjectModal from '../components/ProjectModal';

const allProjects = [
  {
    title: 'GitPet',
    category: 'VS Code Extension',
    description: 'A virtual pet extension for VS Code that lives in your sidebar and grows as you code and make Git commits.',
    image: gitpetImg,
    techStack: ['TypeScript', 'VS Code API', 'CSS'],
    codeLink: 'https://github.com/kartikeypatel1/gitpet',
    liveDemoLink: 'https://github.com/kartikeypatel1/gitpet'
  },
  {
    title: 'StoryStudio',
    category: 'AI Web App',
    description: 'AI-powered storytelling platform, multi-scene narrative generation with AI illustrations. React, Node.js, MongoDB, Express, Tailwind CSS. Feb 2026.',
    image: storyStudioImg,
    techStack: ['React', 'Node.js', 'MongoDB', 'Express', 'Tailwind CSS'],
    codeLink: '#',
    liveDemoLink: '#'
  },
  {
    title: 'CalcPro',
    category: 'Web App',
    description: 'Interactive multi-operation calculator web app with clean UI. React, Tailwind. Mar 2026.',
    image: calculatorImg,
    techStack: ['React', 'Tailwind CSS', 'JavaScript'],
    codeLink: '#',
    liveDemoLink: '#'
  },
  {
    title: 'RazorPay Clone',
    category: 'Landing Page',
    description: 'Responsive landing page clone replicating Razorpay\'s UI, reusable Tailwind components. HTML, Tailwind CSS. Jul 2025.',
    image: razorpayImg,
    techStack: ['HTML', 'Tailwind CSS'],
    codeLink: '#',
    liveDemoLink: '#'
  },
  {
    title: 'Portfolio Grid',
    category: 'Web Design',
    description: 'Dark-themed bento-grid developer portfolio built with React, Vite, and Tailwind CSS.',
    image: portfolioGridImg,
    techStack: ['React', 'Vite', 'Tailwind CSS'],
    codeLink: 'https://github.com/kartikeypatel1/portfolio',
    liveDemoLink: 'https://kartikeypatell.netlify.app/'
  }
];

export default function Works() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-4"
    >
      <div className="flex items-center justify-center gap-4 mb-12">
        <span className="text-2xl text-brand-muted opacity-50">❋</span>
        <h2 className="text-4xl md:text-5xl font-bold text-brand-text uppercase tracking-wide">All Projects</h2>
        <span className="text-2xl text-brand-muted opacity-50">❋</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {allProjects.map((project, idx) => (
          <div key={idx} onClick={() => setSelectedProject(project)} className="group cursor-pointer bg-brand-surface border border-brand-border rounded-3xl p-6 transition-colors duration-200 hover:bg-brand-surface-hover hover:border-brand-text/20 overflow-hidden flex flex-col justify-between min-h-[350px]">
            <div className="mb-6 h-48 bg-brand-border rounded-xl flex items-center justify-center overflow-hidden">
              {project.image ? (
                <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
              ) : (
                <span className="text-brand-muted text-xs">{project.title} Preview</span>
              )}
            </div>
            
            <div className="relative">
              <span className="text-[11px] font-bold tracking-widest text-brand-muted uppercase mb-2 block">{project.category}</span>
              <h3 className="text-xl font-semibold text-brand-text mb-2">{project.title}</h3>
              <p className="text-brand-muted text-sm line-clamp-2">{project.description}</p>
              
              <div className="absolute top-0 right-0 w-8 h-8 rounded-full border border-brand-border flex items-center justify-center text-brand-muted transition-all duration-200 group-hover:text-brand-text group-hover:border-brand-text group-hover:rotate-45">
                <FiArrowUpRight className="text-sm" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <ProjectModal 
        isOpen={!!selectedProject} 
        onClose={() => setSelectedProject(null)} 
        project={selectedProject} 
      />
    </motion.div>
  );
}
