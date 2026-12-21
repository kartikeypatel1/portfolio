import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX } from 'react-icons/fi';

export default function CertificateModal({ isOpen, onClose, certificate }) {
  if (!certificate) return null;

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
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-4xl bg-brand-surface border border-brand-border rounded-3xl shadow-2xl z-10 flex flex-col overflow-hidden max-h-[90vh]"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-brand-border/50 bg-brand-bg">
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-brand-text">{certificate.title}</h2>
                <p className="text-brand-muted text-sm">{certificate.issuer} - {certificate.date}</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-brand-muted hover:text-brand-text bg-brand-surface rounded-full transition-colors"
                aria-label="Close"
              >
                <FiX className="text-xl" />
              </button>
            </div>

            {/* Image/PDF Container */}
            <div className="flex-1 overflow-hidden bg-brand-bg/50 flex items-center justify-center p-6 min-h-[400px]">
              {certificate.image ? (
                certificate.image.toLowerCase().endsWith('.pdf') ? (
                  <iframe 
                    src={certificate.image} 
                    title={certificate.title}
                    className="w-full h-[60vh] rounded-xl shadow-lg border border-brand-border/30"
                  />
                ) : (
                  <img 
                    src={certificate.image} 
                    alt={certificate.title} 
                    decoding="async"
                    className="max-w-full max-h-[60vh] object-contain rounded-xl shadow-lg border border-brand-border/30"
                  />
                )
              ) : (
                <div className="flex flex-col items-center justify-center text-brand-muted">
                  <span className="text-4xl mb-4">📄</span>
                  <p>Certificate file not found or not provided.</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
