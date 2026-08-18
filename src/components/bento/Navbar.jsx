import React, { useState } from 'react';
import { FiMenu, FiX, FiSun, FiMoon } from 'react-icons/fi';
import { Link, NavLink } from 'react-router-dom';
import { useTheme } from '../ThemeProvider';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="flex items-center justify-between py-6 max-w-7xl mx-auto px-4 lg:px-0 text-brand-text">
      {/* Logo */}
      <div className="flex-1 flex justify-start">
        <Link to="/" className="flex flex-col font-bold text-xl uppercase leading-tight tracking-wide hover:text-brand-accent transition-colors">
          <span>Kartikey</span>
          <span>Patel</span>
        </Link>
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex flex-none justify-center items-center space-x-6 lg:space-x-8 text-sm font-medium text-brand-muted px-4">
        <NavLink to="/" className={({ isActive }) => `transition-colors ${isActive ? 'text-brand-text' : 'hover:text-brand-text'}`}>Home</NavLink>
        <NavLink to="/about" className={({ isActive }) => `transition-colors ${isActive ? 'text-brand-text' : 'hover:text-brand-text'}`}>About</NavLink>
        <NavLink to="/works" className={({ isActive }) => `transition-colors ${isActive ? 'text-brand-text' : 'hover:text-brand-text'}`}>Works</NavLink>
        <NavLink to="/services" className={({ isActive }) => `transition-colors ${isActive ? 'text-brand-text' : 'hover:text-brand-text'}`}>Services</NavLink>
        <NavLink to="/contact" className={({ isActive }) => `transition-colors ${isActive ? 'text-brand-text' : 'hover:text-brand-text'}`}>Contact</NavLink>
      </div>

      {/* Desktop Button */}
      <div className="hidden md:flex flex-1 justify-end items-center space-x-4">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full bg-brand-surface hover:bg-brand-surface-hover text-brand-text transition-colors border border-brand-border"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <FiSun className="text-xl" /> : <FiMoon className="text-xl" />}
        </button>
        <Link to="/contact" className="bg-brand-surface hover:bg-brand-surface-hover border border-brand-border text-brand-text px-6 py-2 rounded-full font-medium transition-colors inline-block whitespace-nowrap">
          Let's talk
        </Link>
      </div>

      {/* Mobile Hamburger & Theme Toggle */}
      <div className="md:hidden flex items-center space-x-4">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full bg-brand-surface text-brand-text border border-brand-border"
        >
          {theme === 'dark' ? <FiSun /> : <FiMoon />}
        </button>
        <button 
          className="text-2xl text-brand-text"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-20 left-0 right-0 bg-brand-bg border-b border-brand-border p-4 flex flex-col space-y-4 md:hidden z-50">
          <NavLink to="/" onClick={() => setIsOpen(false)} className={({ isActive }) => `transition-colors ${isActive ? 'text-brand-accent' : 'text-brand-text hover:text-brand-accent'}`}>Home</NavLink>
          <NavLink to="/about" onClick={() => setIsOpen(false)} className={({ isActive }) => `transition-colors ${isActive ? 'text-brand-accent' : 'text-brand-text hover:text-brand-accent'}`}>About</NavLink>
          <NavLink to="/works" onClick={() => setIsOpen(false)} className={({ isActive }) => `transition-colors ${isActive ? 'text-brand-accent' : 'text-brand-text hover:text-brand-accent'}`}>Works</NavLink>
          <NavLink to="/services" onClick={() => setIsOpen(false)} className={({ isActive }) => `transition-colors ${isActive ? 'text-brand-accent' : 'text-brand-text hover:text-brand-accent'}`}>Services</NavLink>
          <NavLink to="/contact" onClick={() => setIsOpen(false)} className={({ isActive }) => `transition-colors ${isActive ? 'text-brand-accent' : 'text-brand-text hover:text-brand-accent'}`}>Contact</NavLink>
          <Link to="/contact" onClick={() => setIsOpen(false)} className="bg-brand-surface border border-brand-border text-brand-text px-6 py-2 rounded-full font-medium mt-4 text-center">
            Let's talk
          </Link>
        </div>
      )}
    </nav>
  );
}
