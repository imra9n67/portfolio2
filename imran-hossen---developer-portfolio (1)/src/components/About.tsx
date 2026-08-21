import React from 'react';
import { ArrowRight, Terminal, Award, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const About: React.FC = () => {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="py-24 sm:py-32 relative bg-[#1B232C]">
      <div className="max-w-[900px] mx-auto px-6 sm:px-8 text-center">
        
        {/* Section Heading */}
        <div className="mb-10 sm:mb-12">
          <h2 className="font-serif-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight inline-block">
            About <span className="text-[#F5A000]">Me</span>
          </h2>
          <div className="w-12 h-1 bg-[#F5A000] mx-auto mt-3 rounded-full" />
        </div>

        {/* Bio Paragraph Card with Subtle Background */}
        <div className="bg-[#202020] border border-[#2E3B4B]/50 rounded-2xl p-8 sm:p-12 shadow-[0_8px_30px_rgba(0,0,0,0.3)] mb-10">
          <p className="text-base sm:text-lg md:text-xl text-[#B8BEC5] leading-relaxed font-normal mb-8">
            {PERSONAL_INFO.bioFull}
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[#2E3B4B]/60">
            {PERSONAL_INFO.stats.map((stat, i) => (
              <div key={i} className="text-center p-3 rounded-xl bg-[#1B232C]/60">
                <div className="font-serif-heading text-2xl sm:text-3xl font-bold text-[#F5A000]">
                  {stat.value}
                </div>
                <div className="text-xs text-[#B8BEC5] font-medium mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Get in Touch Button */}
        <div>
          <button
            id="about-get-in-touch-btn"
            type="button"
            onClick={scrollToContact}
            className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-lg bg-[#F5A000] text-[#1B232C] font-semibold text-base hover:bg-[#E09200] hover:shadow-[0_6px_20px_rgba(245,160,0,0.35)] transition-all duration-200 transform hover:-translate-y-1 active:translate-y-0 cursor-pointer"
          >
            <span>Get in Touch</span>
            <ArrowRight size={18} />
          </button>
        </div>

      </div>
    </section>
  );
};
