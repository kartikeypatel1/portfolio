import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiGithub } from 'react-icons/fi';
import { projects as allProjects } from '../data/projects';
import ProjectModal from '../components/ProjectModal';

function ProjectCard({ project, tall = false, onClick }) {
  return (
    <div
      onClick={onClick}
      className="group cursor-pointer bg-brand-surface border border-brand-border rounded-[28px] p-4 transition-all duration-300 hover:bg-brand-surface-hover hover:border-brand-text/30 flex flex-col"
    >
      <div
        className={`mb-4 bg-brand-border rounded-[20px] flex items-center justify-center overflow-hidden ${
          tall ? 'aspect-[4/4.2]' : 'aspect-[4/3]'
        }`}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className={`w-full h-full bg-gradient-to-br ${
              project.accent || 'from-brand-accent/20 to-transparent'
            } bg-brand-bg p-6 flex flex-col justify-between`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full bg-brand-surface border border-brand-border text-brand-muted">
                {project.category}
              </span>
              <FiGithub className="text-brand-muted group-hover:text-brand-accent transition-colors text-lg" />
            </div>
            <div>
              <p className="text-lg font-bold text-brand-text group-hover:text-brand-accent transition-colors">
                {project.title}
              </p>
              <p className="text-xs text-brand-muted mt-1 line-clamp-2">
                {project.techStack?.join(' • ')}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between px-2 pb-1">
        <div className="flex flex-col pr-4">
          <span className="text-[10px] font-bold tracking-widest text-brand-muted uppercase mb-1 block">
            {project.category}
          </span>
          <h3 className="text-lg font-semibold text-brand-text leading-snug">
            {project.title}
          </h3>
        </div>

        <div className="w-10 h-10 rounded-full border border-brand-border flex items-center justify-center text-brand-muted transition-all duration-300 group-hover:text-brand-text group-hover:border-brand-text shrink-0">
          <FiArrowRight className="text-base transition-transform duration-300 group-hover:translate-x-0.5" />
        </div>
      </div>
    </div>
  );
}

export default function Works() {
  const [selectedProject, setSelectedProject] = useState(null);

  const col1 = allProjects.filter((_, idx) => idx % 3 === 0);
  const col2 = allProjects.filter((_, idx) => idx % 3 === 1);
  const col3 = allProjects.filter((_, idx) => idx % 3 === 2);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="py-4"
    >
      {/* Mobile / Tablet Heading */}
      <div className="flex lg:hidden items-center justify-center gap-4 mb-10">
        <span className="text-2xl text-brand-muted opacity-50">❋</span>
        <h2 className="text-3xl sm:text-4xl font-bold text-brand-text uppercase tracking-wide">
          All Projects
        </h2>
        <span className="text-2xl text-brand-muted opacity-50">❋</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left Column — starts at top beside the heading */}
        <div className="flex flex-col gap-6">
          {col1.map((project, idx) => (
            <ProjectCard
              key={project.title}
              project={project}
              tall={idx % 2 === 1}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>

        {/* Right 2 Columns — Heading on top, 2 staggered columns below */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="hidden lg:flex items-center justify-center gap-4 py-4">
            <span className="text-3xl text-brand-muted opacity-50">❋</span>
            <h2 className="text-4xl xl:text-5xl font-bold text-brand-text uppercase tracking-wide">
              All Projects
            </h2>
            <span className="text-3xl text-brand-muted opacity-50">❋</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div className="flex flex-col gap-6">
              {col2.map((project, idx) => (
                <ProjectCard
                  key={project.title}
                  project={project}
                  tall={idx % 2 === 0}
                  onClick={() => setSelectedProject(project)}
                />
              ))}
            </div>

            <div className="flex flex-col gap-6">
              {col3.map((project, idx) => (
                <ProjectCard
                  key={project.title}
                  project={project}
                  tall={idx % 2 === 1}
                  onClick={() => setSelectedProject(project)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <ProjectModal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        project={selectedProject}
      />
    </motion.div>
  );
}
