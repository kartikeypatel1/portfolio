import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="max-w-7xl mx-auto px-4 lg:px-0 py-12 flex flex-col items-center justify-center space-y-6">
      {/* Logo */}
      <Link to="/" className="flex flex-col font-bold text-2xl uppercase leading-tight tracking-wide text-brand-text text-center hover:text-brand-accent transition-colors">
        <span>Kartikey</span>
        <span>Patel</span>
      </Link>

      {/* Links */}
      <div className="flex items-center space-x-6 text-sm font-medium text-brand-muted uppercase tracking-wider">
        <Link to="/" className="hover:text-brand-text transition-colors">Home</Link>
        <Link to="/about" className="hover:text-brand-text transition-colors">About</Link>
        <Link to="/works" className="hover:text-brand-text transition-colors">Works</Link>
        <Link to="/contact" className="hover:text-brand-text transition-colors">Contact</Link>
      </div>

      {/* Copyright */}
      <p className="text-sm text-brand-muted">
        © All rights reserved by <a href="https://github.com/kartikeypatel1" target="_self" rel="noreferrer" className="text-brand-accent hover:underline">Kartikey Patel</a>
      </p>
    </footer>
  );
}
