import React, { useState } from 'react';
import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import { projects } from '../../data/projects';
import ProjectModal from '../ProjectModal';

export default function WorksSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className="mt-32 max-w-7xl mx-auto px-4 lg:px-0">
      <div className="flex items-center justify-center gap-4 mb-16">
        <span className="text-2xl text-brand-muted opacity-50">❋</span>
        <h2 className="text-4xl md:text-5xl font-bold text-brand-text uppercase tracking-wide">All Projects</h2>
        <span className="text-2xl text-brand-muted opacity-50">❋</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, idx) => (
          <div key={idx} onClick={() => setSelectedProject(project)} className="group cursor-pointer bg-brand-surface border border-brand-border rounded-3xl p-6 transition-colors duration-200 hover:bg-brand-surface-hover hover:border-brand-text/20 overflow-hidden flex flex-col justify-between min-h-[300px]">
            <div className="mb-6 h-40 bg-brand-border rounded-xl flex items-center justify-center overflow-hidden">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className={`w-full h-full bg-gradient-to-br ${project.accent || 'from-brand-accent/20 to-transparent'} bg-brand-bg p-4 flex flex-col justify-between`}>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-full bg-brand-surface border border-brand-border text-brand-muted">
                      {project.category}
                    </span>
                    <FiGithub className="text-brand-muted group-hover:text-brand-accent transition-colors" />
                  </div>
                  <p className="text-xs text-brand-muted line-clamp-2">{project.techStack?.join(' • ')}</p>
                </div>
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
    </section>
  );
}
