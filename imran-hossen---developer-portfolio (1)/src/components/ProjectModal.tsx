import React, { useEffect } from 'react';
import { X, ExternalLink, Github, CheckCircle2, Layers } from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#202020] border border-[#2E3B4B] rounded-2xl shadow-2xl p-6 sm:p-8 text-white transition-all transform scale-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-lg bg-[#2E3B4B]/60 text-[#B8BEC5] hover:text-white hover:bg-[#F5A000] hover:text-[#1B232C] transition-all focus:outline-none focus:ring-2 focus:ring-[#F5A000]"
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        {/* Project Thumbnail with overlay badge */}
        <div className="relative rounded-xl overflow-hidden mb-6 border border-[#2E3B4B]/80 bg-[#1B232C] aspect-video">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Title & Tags */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-2 mb-3">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 text-xs font-medium bg-[#30445A]/70 text-[#F5A000] border border-[#F5A000]/20 rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>

          <h3 id="modal-project-title" className="font-serif-heading text-2xl sm:text-3xl font-bold text-white mb-2">
            {project.title}
          </h3>
          <p className="text-sm sm:text-base text-[#B8BEC5] leading-relaxed mb-6">
            {project.longDescription || project.description}
          </p>
        </div>

        {/* Key Features */}
        {project.features && project.features.length > 0 && (
          <div className="mb-6 bg-[#1B232C]/80 rounded-xl p-4 sm:p-5 border border-[#2E3B4B]/50">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
              <Layers size={16} className="text-[#F5A000]" /> Key Architectural Highlights
            </h4>
            <ul className="space-y-2">
              {project.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#B8BEC5]">
                  <CheckCircle2 size={16} className="text-[#F5A000] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Modal Action Buttons */}
        <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-[#2E3B4B]/60">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F5A000] text-[#1B232C] font-semibold text-sm hover:bg-[#E09200] transition-colors"
            >
              <ExternalLink size={16} /> Live Preview
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#30445A] text-white font-medium text-sm hover:bg-[#3d5672] border border-[#2E3B4B] transition-colors"
            >
              <Github size={16} /> Source Code
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            className="ml-auto px-4 py-2 text-sm text-[#B8BEC5] hover:text-white transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
