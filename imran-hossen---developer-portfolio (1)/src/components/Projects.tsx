import React, { useState } from 'react';
import { ExternalLink, Eye, ArrowUpRight } from 'lucide-react';
import { Project } from '../types';
import { PROJECTS } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 sm:py-32 relative bg-[#1B232C]">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16 sm:mb-20">
          <h2 className="font-serif-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight inline-block">
            My <span className="text-[#F5A000]">Projects</span>
          </h2>
          <div className="w-12 h-1 bg-[#F5A000] mx-auto mt-3 rounded-full" />
          <p className="mt-4 text-sm sm:text-base text-[#B8BEC5] max-w-lg mx-auto">
            A selection of recent web development projects combining high-performance engineering with modern visual design.
          </p>
        </div>

        {/* Responsive Grid: 3 Desktop, 2 Tablet, 1 Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-8 items-stretch">
          {PROJECTS.map((project, index) => (
            <div
              key={project.id}
              id={`project-card-${project.id}`}
              className="group bg-[#202020] hover:bg-[#242424] rounded-xl overflow-hidden border border-[#2E3B4B]/50 hover:border-[#F5A000]/50 transition-all duration-300 transform hover:-translate-y-2 shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:shadow-[0_12px_30px_rgba(245,160,0,0.15)] flex flex-col"
            >
              {/* Project Image Container with Zoom Effect */}
              <div className="relative aspect-[16/10] overflow-hidden bg-[#151C24]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#202020] via-transparent to-transparent opacity-60" />
                
                {/* Quick overlay preview trigger */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer"
                  aria-label={`View details for ${project.title}`}
                >
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F5A000] text-[#1B232C] font-semibold text-xs shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform">
                    <Eye size={14} /> Quick View
                  </span>
                </button>
              </div>

              {/* Card Content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-medium px-2 py-0.5 rounded bg-[#30445A]/60 text-[#B8BEC5] border border-[#2E3B4B]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Title */}
                  <h3 className="font-serif-heading text-xl sm:text-2xl font-bold text-white mb-2.5 group-hover:text-[#F5A000] transition-colors">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-[#B8BEC5] leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                {/* Orange CTA Button */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="w-full py-2.5 px-4 rounded-lg bg-[#F5A000] text-[#1B232C] font-semibold text-sm hover:bg-[#E09200] hover:shadow-[0_4px_14px_rgba(245,160,0,0.3)] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
                  >
                    <span>View Project</span>
                    <ArrowUpRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Interactive Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
