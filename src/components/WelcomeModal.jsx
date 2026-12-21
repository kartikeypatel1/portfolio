import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FiX, FiMail, FiGithub, FiLinkedin } from 'react-icons/fi';
import profileImg from '../assets/profile.webp';
import profileHoverImg from '../assets/profile-hover.webp';

export default function WelcomeModal() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if the user has already seen the modal in this session
    const hasSeenWelcome = sessionStorage.getItem('welcomeShown');

    if (!hasSeenWelcome) {
      // Small delay to let the page load before popping up
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem('welcomeShown', 'true');
  };

  const handleHireMe = () => {
    handleClose();
    navigate('/contact');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-md bg-brand-surface border border-brand-border rounded-3xl p-8 shadow-2xl z-10 flex flex-col items-center text-center overflow-hidden"
          >
            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 p-2 text-brand-muted hover:text-brand-text bg-brand-bg rounded-full transition-colors"
              aria-label="Close"
            >
              <FiX className="text-xl" />
            </button>

            {/* Profile Image Avatar */}
            <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-brand-border to-brand-surface-hover mb-6 border-4 border-brand-bg shadow-inner overflow-hidden group/pic">
              <img src={profileImg} alt="Kartikey Patel" decoding="async" className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500" />
              <img src={profileHoverImg} alt="Kartikey Patel Colored" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover/pic:opacity-100 transition-opacity duration-500" />
            </div>

            {/* Greeting */}
            <h2 className="text-3xl font-bold text-brand-text mb-2">Hi, I'm Kartikey.</h2>
            <p className="text-brand-muted text-sm mb-8 leading-relaxed px-4">
              I'm a Data Analyst & Full-Stack Developer building BI dashboards with SQL, Python, & Power BI alongside AI-powered web apps. Welcome!
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col w-full gap-4">
              <button
                onClick={handleHireMe}
                className="w-full bg-brand-text text-brand-bg hover:bg-brand-muted font-bold py-4 px-6 rounded-2xl transition-colors flex items-center justify-center gap-2"
              >
                <FiMail className="text-lg" />
                Hire Me
              </button>

              <div className="flex gap-4">
                <a
                  href="https://github.com/kartikeypatel1"
                  target="_self"
                  rel="noreferrer"
                  onClick={handleClose}
                  className="flex-1 bg-brand-bg border border-brand-border hover:border-brand-accent text-brand-text font-medium py-3 px-4 rounded-2xl transition-colors flex items-center justify-center gap-2"
                >
                  <FiGithub />
                  GitHub
                </a>
                <a
                  href="https://linkedin.com/in/kartikey-n-patel"
                  target="_self"
                  rel="noreferrer"
                  onClick={handleClose}
                  className="flex-1 bg-brand-bg border border-brand-border hover:border-brand-accent text-brand-text font-medium py-3 px-4 rounded-2xl transition-colors flex items-center justify-center gap-2"
                >
                  <FiLinkedin />
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
