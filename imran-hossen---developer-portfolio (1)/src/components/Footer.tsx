import React from 'react';
import { Phone, Mail, Heart, Github, Linkedin, Instagram, ArrowUp } from 'lucide-react';
import { Logo } from './Logo';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1B232C] border-t border-[#2E3B4B]/50 py-12 sm:py-16 text-sm text-[#B8BEC5]">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        
        {/* Three-part responsive layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left">
          
          {/* Left: Personal Logo */}
          <div className="flex justify-center md:justify-start items-center">
            <Logo size={36} />
          </div>

          {/* Center: Contact Information & Socials */}
          <div className="flex flex-col items-center justify-center space-y-2.5">
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                className="inline-flex items-center gap-1.5 hover:text-[#F5A000] transition-colors"
              >
                <Phone size={14} className="text-[#F5A000]" />
                <span className="font-medium text-white">{PERSONAL_INFO.phone}</span>
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[#F5A000] transition-colors"
              >
                <Mail size={14} className="text-[#F5A000]" />
                <span className="font-medium text-white">{PERSONAL_INFO.email}</span>
              </a>
            </div>

            {/* Social Icons row */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href={PERSONAL_INFO.socials?.github || 'https://github.com/imranhossen'}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-[#242424] hover:bg-[#30445A] flex items-center justify-center text-[#B8BEC5] hover:text-[#F5A000] transition-colors"
                aria-label="GitHub Profile"
              >
                <Github size={16} />
              </a>
              <a
                href={PERSONAL_INFO.socials?.linkedin || 'https://linkedin.com/in/imranhossen'}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-[#242424] hover:bg-[#30445A] flex items-center justify-center text-[#B8BEC5] hover:text-[#0A66C2] transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={PERSONAL_INFO.socials?.instagram || 'https://instagram.com/imranhossen'}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-[#242424] hover:bg-[#30445A] flex items-center justify-center text-[#B8BEC5] hover:text-[#E4405F] transition-colors"
                aria-label="Instagram Profile"
              >
                <Instagram size={16} />
              </a>
            </div>
          </div>

          {/* Right: Credits & Copyright */}
          <div className="flex flex-col items-center md:items-end justify-center space-y-1">
            <p className="text-xs sm:text-sm text-white">
              Created By <span className="text-[#F5A000] font-medium">{PERSONAL_INFO.handle}</span>
            </p>
            <p className="text-xs text-[#B8BEC5]/80">
              All Rights Reserved © 2024
            </p>
          </div>

        </div>

        {/* Bottom subtle bar with back-to-top */}
        <div className="mt-10 pt-6 border-t border-[#2E3B4B]/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-[#B8BEC5]/70">
            Crafted with React, Tailwind CSS &amp; modern web standards.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-[#B8BEC5] hover:text-[#F5A000] transition-colors"
            aria-label="Back to top"
          >
            <span>Back to Top</span>
            <ArrowUp size={14} className="text-[#F5A000]" />
          </button>
        </div>

      </div>
    </footer>
  );
};
