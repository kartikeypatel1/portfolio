import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiGithub, FiExternalLink } from 'react-icons/fi';

export default function ProjectModal({ isOpen, onClose, project }) {
  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-2xl bg-brand-surface border border-brand-border rounded-3xl p-6 md:p-8 shadow-2xl z-10 flex flex-col overflow-hidden max-h-[90vh] overflow-y-auto"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-brand-muted hover:text-brand-text bg-brand-bg rounded-full transition-colors z-20"
              aria-label="Close"
            >
              <FiX className="text-xl" />
            </button>

            {/* Image Banner */}
            <div className="w-full h-48 sm:h-64 bg-brand-border rounded-2xl mb-6 flex items-center justify-center overflow-hidden">
              {project.image ? (
                <img src={project.image} alt={project.title} decoding="async" className="w-full h-full object-cover" />
              ) : (
                <div className={`w-full h-full bg-gradient-to-br ${project.accent || 'from-brand-accent/20 to-transparent'} bg-brand-bg p-6 flex flex-col justify-between`}>
                  <span className="text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-brand-surface border border-brand-border text-brand-muted w-fit">
                    {project.category}
                  </span>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-brand-text">{project.title}</span>
                    <FiGithub className="text-2xl text-brand-accent" />
                  </div>
                </div>
              )}
            </div>

            {/* Content */}
            <div className="flex-1">
              <span className="text-xs font-bold tracking-widest text-brand-muted uppercase mb-2 block">{project.category}</span>
              <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-4">{project.title}</h2>
              
              <p className="text-brand-muted text-sm md:text-base mb-6 leading-relaxed">
                {project.description}
              </p>

              {/* Tech Stack */}
              {project.techStack && (
                <div className="mb-8">
                  <h3 className="text-sm font-semibold text-brand-text mb-3 uppercase tracking-wider">Tech Stack</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, idx) => (
                      <span key={idx} className="bg-brand-bg border border-brand-border text-brand-muted px-3 py-1 text-xs rounded-full font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mt-auto pt-4 border-t border-brand-border/50">
                {project.codeLink && (
                  <a
                    href={project.codeLink}
                    target="_self"
                    rel="noreferrer"
                    className="flex-1 bg-brand-bg border border-brand-border hover:border-brand-accent hover:text-brand-accent text-brand-text font-medium py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2"
                  >
                    <FiGithub className="text-lg" />
                    Code
                  </a>
                )}
                {project.liveDemoLink && (
                  <a
                    href={project.liveDemoLink}
                    target="_self"
                    rel="noreferrer"
                    className="flex-1 bg-brand-text text-brand-bg hover:bg-brand-muted font-medium py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2"
                  >
                    <FiExternalLink className="text-lg" />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
