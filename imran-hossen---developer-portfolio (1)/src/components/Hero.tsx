import React, { useState } from 'react';
import { ArrowDown, Sparkles, FileText, Github, Linkedin, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ResumeModal } from './ResumeModal';

export const Hero: React.FC = () => {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[90vh] pt-32 pb-20 md:py-36 flex items-center overflow-hidden"
    >
      {/* Background Top-Right Geometric Orange Accent Block (from screenshot) */}
      <div 
        className="absolute top-0 right-0 w-[240px] sm:w-[320px] md:w-[420px] lg:w-[480px] h-[340px] sm:h-[420px] md:h-[500px] lg:h-[560px] bg-[#F5A000] rounded-bl-[120px] sm:rounded-bl-[160px] md:rounded-bl-[220px] -z-10 pointer-events-none opacity-95 transition-all"
        aria-hidden="true"
      />

      <div className="w-full max-w-[1200px] mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Introduction & CTAs */}
          <div className="lg:col-span-7 z-10 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#242424]/90 border border-[#F5A000]/30 text-xs font-medium text-[#F5A000] mb-6 backdrop-blur-sm shadow-sm">
              <Sparkles size={14} className="animate-pulse text-[#F5A000]" />
              <span>Available for new projects</span>
            </div>

            <div className="space-y-2 mb-4">
              <h1 className="font-serif-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1]">
                {PERSONAL_INFO.tagline}
              </h1>
              <h2 className="font-serif-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#F5A000] leading-[1.1] drop-shadow-[0_2px_12px_rgba(245,160,0,0.25)]">
                {PERSONAL_INFO.name}
              </h2>
            </div>

            {/* Professional Title */}
            <p className="text-sm sm:text-base md:text-lg font-medium text-[#FFFFFF] tracking-wide mb-6">
              {PERSONAL_INFO.title}
            </p>

            {/* Short Bio */}
            <p className="text-sm sm:text-base text-[#B8BEC5] leading-relaxed max-w-xl mb-9">
              {PERSONAL_INFO.bioShort}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-5 mb-7">
              <button
                id="hero-view-projects-btn"
                type="button"
                onClick={() => scrollToSection('projects')}
                className="px-6 sm:px-7 py-3 rounded-lg bg-[#F5A000] text-[#1B232C] font-semibold text-sm sm:text-base hover:bg-[#E09200] hover:shadow-[0_6px_20px_rgba(245,160,0,0.35)] transition-all duration-200 transform hover:-translate-y-1 active:translate-y-0 cursor-pointer"
              >
                View My Projects
              </button>

              <button
                id="hero-resume-btn"
                type="button"
                onClick={() => setIsResumeOpen(true)}
                className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 rounded-lg bg-[#F5A000] text-[#1B232C] font-semibold text-sm sm:text-base hover:bg-[#E09200] hover:shadow-[0_6px_20px_rgba(245,160,0,0.35)] transition-all duration-200 transform hover:-translate-y-1 active:translate-y-0 cursor-pointer"
              >
                <FileText size={18} />
                <span>Resume</span>
              </button>
            </div>

            {/* Social Links Row Below Buttons (GitHub & LinkedIn) */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#B8BEC5] mr-1">
                Find Me:
              </span>
              
              {/* GitHub Link */}
              <a
                href={PERSONAL_INFO.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-social-github"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#202020] border border-[#2E3B4B] text-white hover:text-[#F5A000] hover:border-[#F5A000] hover:bg-[#282828] transition-all duration-200 text-xs sm:text-sm font-medium shadow-sm group cursor-pointer"
                aria-label="GitHub Profile"
              >
                <Github size={16} className="text-[#F5A000] group-hover:scale-110 transition-transform" />
                <span>GitHub</span>
                <ExternalLink size={12} className="text-[#B8BEC5] group-hover:text-[#F5A000] transition-colors" />
              </a>

              {/* LinkedIn Link */}
              <a
                href={PERSONAL_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-social-linkedin"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#202020] border border-[#2E3B4B] text-white hover:text-[#0A66C2] hover:border-[#0A66C2] hover:bg-[#282828] transition-all duration-200 text-xs sm:text-sm font-medium shadow-sm group cursor-pointer"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={16} className="text-[#0A66C2] group-hover:scale-110 transition-transform" />
                <span>LinkedIn</span>
                <ExternalLink size={12} className="text-[#B8BEC5] group-hover:text-[#0A66C2] transition-colors" />
              </a>
            </div>
          </div>

          {/* Right Column: Circular Profile Image Composition with Dotted Patterns */}
          <div className="lg:col-span-5 flex items-center justify-center lg:justify-end relative">
            <div className="relative w-[280px] sm:w-[340px] md:w-[400px] lg:w-[440px] aspect-square flex items-center justify-center">
              
              {/* Dotted Radial Pattern SVG (matching screenshot orbital dots) */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none -rotate-12 transform scale-110"
                viewBox="0 0 500 500"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                {/* Outer concentric dotted arcs */}
                <circle
                  cx="250"
                  cy="250"
                  r="230"
                  stroke="#1B232C"
                  strokeWidth="6"
                  strokeDasharray="2 18"
                  strokeLinecap="round"
                  opacity="0.8"
                />
                <circle
                  cx="250"
                  cy="250"
                  r="215"
                  stroke="#1B232C"
                  strokeWidth="5"
                  strokeDasharray="2 16"
                  strokeLinecap="round"
                  opacity="0.85"
                />
                <circle
                  cx="250"
                  cy="250"
                  r="200"
                  stroke="#1B232C"
                  strokeWidth="5"
                  strokeDasharray="2 14"
                  strokeLinecap="round"
                  opacity="0.9"
                />
                
                {/* Secondary accent dots near bottom right corner of circle */}
                <g opacity="0.85">
                  <circle cx="390" cy="370" r="3.5" fill="#1B232C" />
                  <circle cx="410" cy="370" r="3.5" fill="#1B232C" />
                  <circle cx="430" cy="370" r="3.5" fill="#1B232C" />
                  <circle cx="390" cy="390" r="3.5" fill="#1B232C" />
                  <circle cx="410" cy="390" r="3.5" fill="#1B232C" />
                  <circle cx="430" cy="390" r="3.5" fill="#1B232C" />
                  <circle cx="370" cy="390" r="3.5" fill="#1B232C" />
                  <circle cx="370" cy="410" r="3.5" fill="#1B232C" />
                  <circle cx="390" cy="410" r="3.5" fill="#1B232C" />
                  <circle cx="410" cy="410" r="3.5" fill="#1B232C" />
                  <circle cx="430" cy="410" r="3.5" fill="#1B232C" />
                  <circle cx="370" cy="430" r="3.5" fill="#1B232C" />
                  <circle cx="390" cy="430" r="3.5" fill="#1B232C" />
                  <circle cx="410" cy="430" r="3.5" fill="#1B232C" />
                  <circle cx="430" cy="430" r="3.5" fill="#1B232C" />
                </g>
              </svg>

              {/* Main Outer Dark Ring Frame with Golden Glow */}
              <div className="relative w-[240px] sm:w-[300px] md:w-[360px] lg:w-[390px] aspect-square rounded-full p-2.5 sm:p-3 bg-[#1B232C] shadow-[0_12px_40px_rgba(0,0,0,0.5),0_0_25px_rgba(245,160,0,0.25)] border-2 border-[#1B232C] z-10 transition-transform duration-500 hover:scale-[1.02]">
                
                {/* Golden Orange Inner Ring */}
                <div className="w-full h-full rounded-full p-1.5 bg-gradient-to-tr from-[#E09200] via-[#F5A000] to-[#FFB732] shadow-inner overflow-hidden flex items-center justify-center">
                  
                  {/* Portrait Image */}
                  <img
                    src={PERSONAL_INFO.avatar}
                    alt={PERSONAL_INFO.name}
                    className="w-full h-full object-cover rounded-full bg-[#202020]"
                    referrerPolicy="no-referrer"
                    loading="eager"
                  />
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Subtle bottom scroll indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-60 hover:opacity-100 transition-opacity">
        <button
          type="button"
          onClick={() => scrollToSection('projects')}
          className="text-xs text-[#B8BEC5] hover:text-[#F5A000] flex flex-col items-center gap-1 focus:outline-none"
          aria-label="Scroll to projects"
        >
          <span className="font-code text-[11px] tracking-wider uppercase">Scroll Down</span>
          <ArrowDown size={14} className="animate-bounce text-[#F5A000]" />
        </button>
      </div>
      {/* Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </section>
  );
};
