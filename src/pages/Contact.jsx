import React, { useState } from 'react';
import { motion } from 'framer-motion';
import BentoCard from '../components/bento/BentoCard';
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiStar, FiInstagram, FiTwitter } from 'react-icons/fi';
import { SiLeetcode, SiCodechef, SiGeeksforgeeks } from 'react-icons/si';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "71f04aef-1d7c-46e5-8c50-2aee9c7528aa",
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      });
      const result = await response.json();
      if (result.success) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 3000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="grid grid-cols-1 lg:grid-cols-3 gap-8 py-8"
    >
      {/* Left Sidebar - Contact Info */}
      <div className="col-span-1 flex flex-col space-y-12 pr-4">
        <h3 className="text-sm font-bold tracking-widest text-brand-text uppercase mb-2">Contact Info</h3>
        
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 rounded-3xl bg-brand-surface border border-brand-border flex items-center justify-center flex-shrink-0">
            <FiMail className="text-2xl text-brand-text" />
          </div>
          <div>
            <span className="text-[10px] font-bold tracking-widest text-brand-muted uppercase block mb-1">Mail Us</span>
            <a href="mailto:kp0543985@gmail.com" className="text-sm text-brand-text hover:text-brand-accent transition-colors block">
              kp0543985@gmail.com
            </a>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="w-16 h-16 rounded-3xl bg-brand-surface border border-brand-border flex items-center justify-center flex-shrink-0">
            <FiPhone className="text-2xl text-brand-text" />
          </div>
          <div>
            <span className="text-[10px] font-bold tracking-widest text-brand-muted uppercase block mb-1">Contact Us</span>
            <p className="text-sm text-brand-text">+91 7398892403</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="w-16 h-16 rounded-3xl bg-brand-surface border border-brand-border flex items-center justify-center flex-shrink-0">
            <FiMapPin className="text-2xl text-brand-text" />
          </div>
          <div>
            <span className="text-[10px] font-bold tracking-widest text-brand-muted uppercase block mb-1">Location</span>
            <p className="text-sm text-brand-text">Ghaziabad, Uttar Pradesh, India</p>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold tracking-widest text-brand-text uppercase mb-6">Social Info</h3>
          <div className="flex flex-wrap gap-4">
            <a href="https://github.com/kartikeypatel1" target="_self" rel="noreferrer" aria-label="GitHub Profile" className="w-16 h-16 rounded-full border border-brand-border bg-brand-surface flex items-center justify-center hover:text-brand-accent hover:border-brand-accent transition-colors">
              <FiGithub className="text-xl" />
            </a>
            <a href="https://linkedin.com/in/kartikey-n-patel" target="_self" rel="noreferrer" aria-label="LinkedIn Profile" className="w-16 h-16 rounded-full border border-brand-border bg-brand-surface flex items-center justify-center hover:text-brand-accent hover:border-brand-accent transition-colors">
              <FiLinkedin className="text-xl" />
            </a>
            <a href="https://x.com/KartikeyPatel01" target="_self" rel="noreferrer" aria-label="Twitter/X Profile" className="w-16 h-16 rounded-full border border-brand-border bg-brand-surface flex items-center justify-center hover:text-brand-accent hover:border-brand-accent transition-colors">
              <FiTwitter className="text-xl" />
            </a>
            <a href="https://www.instagram.com/_.not_kartikeyy/" target="_self" rel="noreferrer" aria-label="Instagram Profile" className="w-16 h-16 rounded-full border border-brand-border bg-brand-surface flex items-center justify-center hover:text-brand-accent hover:border-brand-accent transition-colors">
              <FiInstagram className="text-xl" />
            </a>
            <a href="https://leetcode.com/u/kartikey_patel88/" target="_self" rel="noreferrer" aria-label="LeetCode Profile" className="w-16 h-16 rounded-full border border-brand-border bg-brand-surface flex items-center justify-center hover:text-brand-accent hover:border-brand-accent transition-colors">
              <SiLeetcode className="text-xl" />
            </a>
            <a href="https://www.codechef.com/users/kartikey_patel" target="_self" rel="noreferrer" aria-label="CodeChef Profile" className="w-16 h-16 rounded-full border border-brand-border bg-brand-surface flex items-center justify-center hover:text-brand-accent hover:border-brand-accent transition-colors">
              <SiCodechef className="text-xl" />
            </a>
            <a href="https://www.geeksforgeeks.org/profile/kartikeypatel01" target="_self" rel="noreferrer" aria-label="GeeksForGeeks Profile" className="w-16 h-16 rounded-full border border-brand-border bg-brand-surface flex items-center justify-center hover:text-brand-accent hover:border-brand-accent transition-colors">
              <SiGeeksforgeeks className="text-xl" />
            </a>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <BentoCard colSpan={2} className="relative overflow-visible">
        <div className="absolute top-8 right-8 text-brand-muted opacity-50 text-3xl">
          <FiStar />
        </div>
        
        <h2 className="text-4xl font-bold text-brand-text mb-12">
          Let's work <span className="text-brand-accent">together.</span>
        </h2>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="bg-brand-surface-hover border border-brand-border rounded-xl px-4 py-3">
            <input aria-label="Name" type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="Name *" required className="w-full bg-transparent text-brand-text focus:outline-none placeholder-brand-muted text-sm" />
          </div>
          <div className="bg-brand-surface-hover border border-brand-border rounded-xl px-4 py-3">
            <input aria-label="Email" type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} placeholder="Email *" required className="w-full bg-transparent text-brand-text focus:outline-none placeholder-brand-muted text-sm" />
          </div>
          <div className="bg-brand-surface-hover border border-brand-border rounded-xl px-4 py-3">
            <input aria-label="Subject" type="text" value={formData.subject} onChange={(e) => setFormData({...formData, subject: e.target.value})} placeholder="Your Subject *" required className="w-full bg-transparent text-brand-text focus:outline-none placeholder-brand-muted text-sm" />
          </div>
          <div className="bg-brand-surface-hover border border-brand-border rounded-xl px-4 py-3">
            <textarea aria-label="Message" value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} placeholder="Your Message *" required rows="5" className="w-full bg-transparent text-brand-text focus:outline-none placeholder-brand-muted text-sm resize-none" />
          </div>
          <button type="submit" disabled={isSubmitting} className="bg-brand-surface border border-brand-border text-brand-text px-8 py-3 rounded-xl font-medium hover:bg-brand-surface-hover transition-colors mt-4 disabled:opacity-50">
            {isSubmitting ? 'Sending...' : submitStatus === 'success' ? 'Message Sent!' : submitStatus === 'error' ? 'Failed to Send' : 'Send Message'}
          </button>
        </form>
      </BentoCard>
    </motion.div>
  );
}
