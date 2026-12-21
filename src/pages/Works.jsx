import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import { projects as allProjects } from '../data/projects';
import ProjectModal from '../components/ProjectModal';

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

      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {allProjects.map((project, idx) => (
          <div
            key={idx}
            onClick={() => setSelectedProject(project)}
            className="group cursor-pointer break-inside-avoid bg-brand-surface border border-brand-border rounded-[32px] p-4 transition-all duration-300 hover:bg-brand-surface-hover hover:border-brand-text/30 flex flex-col mb-6"
          >
            <div className="mb-5 bg-brand-border rounded-[24px] flex items-center justify-center overflow-hidden">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className={`aspect-video w-full bg-gradient-to-br ${project.accent || 'from-brand-accent/20 to-transparent'} bg-brand-bg p-6 flex flex-col justify-between`}>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full bg-brand-surface border border-brand-border text-brand-muted">
                      {project.category}
                    </span>
                    <FiGithub className="text-brand-muted group-hover:text-brand-accent transition-colors text-lg" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-brand-text group-hover:text-brand-accent transition-colors">{project.title}</p>
                    <p className="text-xs text-brand-muted mt-1 line-clamp-2">{project.techStack?.join(' • ')}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between px-2 pb-2">
              <div className="flex flex-col pr-4">
                <span className="text-[10px] font-bold tracking-widest text-brand-muted uppercase mb-1 block">
                  {project.category}
                </span>
                <h3 className="text-lg font-semibold text-brand-text">
                  {project.title}
                </h3>
              </div>

              <div className="w-10 h-10 rounded-full border border-brand-border flex items-center justify-center text-brand-muted transition-all duration-300 group-hover:text-brand-text group-hover:border-brand-text shrink-0">
                <FiArrowUpRight className="text-lg transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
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
