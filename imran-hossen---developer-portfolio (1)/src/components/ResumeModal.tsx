import React from 'react';
import { X, Download, Printer, Mail, Phone, MapPin, Github, ExternalLink, CheckCircle2, FileText } from 'lucide-react';
import { PERSONAL_INFO, PRIMARY_SKILLS, PROJECTS } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] bg-[#202020] border border-[#2E3B4B] rounded-2xl shadow-2xl flex flex-col overflow-hidden text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#2E3B4B] bg-[#1B232C]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#F5A000]/10 flex items-center justify-center text-[#F5A000]">
              <FileText size={18} />
            </div>
            <div>
              <h3 id="resume-modal-title" className="font-serif-heading font-bold text-lg text-white">
                {PERSONAL_INFO.name} — Curriculum Vitae
              </h3>
              <p className="text-xs text-[#B8BEC5]">Professional Web Developer Resume</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#30445A] hover:bg-[#3d5672] text-xs font-semibold text-white transition-colors cursor-pointer"
              title="Print or Save as PDF"
            >
              <Printer size={14} />
              <span className="hidden sm:inline">Print / PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-[#B8BEC5] hover:text-white hover:bg-[#30445A] transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Resume Content */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-10 space-y-8 bg-[#1f242b]">
          
          {/* Resume Header */}
          <div className="border-b border-[#2E3B4B] pb-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="font-serif-heading text-3xl sm:text-4xl font-bold text-white tracking-tight">
                {PERSONAL_INFO.name}
              </h1>
              <p className="text-[#F5A000] font-semibold text-lg sm:text-xl mt-1">
                {PERSONAL_INFO.title}
              </p>
              <p className="text-sm text-[#B8BEC5] mt-2 max-w-xl">
                {PERSONAL_INFO.bioShort}
              </p>
            </div>

            <div className="space-y-1.5 text-xs text-[#B8BEC5] shrink-0 border-l border-[#2E3B4B] pl-4 md:pl-6">
              <p className="flex items-center gap-2 text-white">
                <Mail size={14} className="text-[#F5A000]" /> {PERSONAL_INFO.email}
              </p>
              <p className="flex items-center gap-2 text-white">
                <Phone size={14} className="text-[#F5A000]" /> {PERSONAL_INFO.phone}
              </p>
              <p className="flex items-center gap-2 text-white">
                <MapPin size={14} className="text-[#F5A000]" /> {PERSONAL_INFO.address}
              </p>
              <p className="flex items-center gap-2 text-white">
                <Github size={14} className="text-[#F5A000]" /> {PERSONAL_INFO.socials.github}
              </p>
            </div>
          </div>

          {/* Technical Skills Section */}
          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold text-[#F5A000] mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F5A000]" /> Technical Proficiencies
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {PRIMARY_SKILLS.map((skill) => (
                <div key={skill.id} className="p-3 rounded-lg bg-[#242c37] border border-[#2E3B4B]">
                  <p className="font-semibold text-white text-sm">{skill.name}</p>
                  <p className="text-xs text-[#B8BEC5] mt-1">{skill.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Projects Section */}
          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold text-[#F5A000] mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F5A000]" /> Key Projects & Web Applications
            </h4>
            <div className="space-y-4">
              {PROJECTS.map((proj) => (
                <div key={proj.id} className="p-4 rounded-xl bg-[#242c37] border border-[#2E3B4B]">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h5 className="font-bold text-white text-base">{proj.title}</h5>
                    <div className="flex flex-wrap gap-1.5">
                      {proj.tags.map((t) => (
                        <span key={t} className="px-2 py-0.5 rounded text-[10px] bg-[#1B232C] text-[#F5A000] border border-[#F5A000]/20">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-[#B8BEC5] leading-relaxed mb-3">
                    {proj.description}
                  </p>
                  {proj.features && proj.features.length > 0 && (
                    <ul className="text-xs text-[#B8BEC5] space-y-1 pl-4 list-disc marker:text-[#F5A000]">
                      {proj.features.slice(0, 2).map((feat, idx) => (
                        <li key={idx}>{feat}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Core Competencies / Summary */}
          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold text-[#F5A000] mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F5A000]" /> Professional Highlights
            </h4>
            <div className="p-4 rounded-xl bg-[#242c37] border border-[#2E3B4B] text-xs text-[#B8BEC5] leading-relaxed space-y-2">
              <p>• Strong foundation in frontend technologies (HTML5, CSS3, ES6+ JavaScript) and responsive mobile-first architecture.</p>
              <p>• Proficient in Git & GitHub version control, collaboration, commit workflows, and pull request reviews.</p>
              <p>• CCNA networking knowledge: understanding of TCP/IP, OSI model, IP routing, subnetting, switching, and security fundamentals.</p>
              <p>• Dedicated to clean code, fast loading performance, and intuitive user experiences.</p>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-[#2E3B4B] bg-[#1B232C] flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-[#B8BEC5]">
            Looking for a developer? Reach out at <span className="text-[#F5A000] font-medium">{PERSONAL_INFO.email}</span>
          </p>
          <div className="flex items-center gap-3">
            <a
              href={`mailto:${PERSONAL_INFO.email}?subject=Job Opportunity for ${PERSONAL_INFO.name}`}
              className="px-4 py-2 rounded-lg bg-[#F5A000] text-[#1B232C] text-xs font-bold hover:bg-[#E09200] transition-colors"
            >
              Hire Me
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
