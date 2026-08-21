import React from 'react';
import {
  Code,
  FileCode,
  CodeXml,
  GitBranch,
  Network,
} from 'lucide-react';
import { PRIMARY_SKILLS } from '../data/portfolioData';

const getSkillIcon = (iconName: string) => {
  switch (iconName) {
    case 'html':
      return <Code className="w-8 h-8 text-[#F5A000]" />;
    case 'css':
      return <FileCode className="w-8 h-8 text-[#F5A000]" />;
    case 'javascript':
      return <CodeXml className="w-8 h-8 text-[#F5A000]" />;
    case 'git':
      return <GitBranch className="w-8 h-8 text-[#F5A000]" />;
    case 'network':
      return <Network className="w-8 h-8 text-[#F5A000]" />;
    default:
      return <Code className="w-8 h-8 text-[#F5A000]" />;
  }
};

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 sm:py-32 relative bg-[#1B232C]">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16 sm:mb-20">
          <h2 className="font-serif-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight inline-block">
            My <span className="text-[#F5A000]">Skills</span>
          </h2>
          <div className="w-12 h-1 bg-[#F5A000] mx-auto mt-3 rounded-full" />
          <p className="mt-4 text-sm sm:text-base text-[#B8BEC5] max-w-lg mx-auto">
            Core technical competencies in web development, version control, and computer networking.
          </p>
        </div>

        {/* Responsive Skill Cards Grid (5 cards: 1 mobile, 2 tablet, 3-5 desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {PRIMARY_SKILLS.map((skill) => (
            <div
              key={skill.id}
              id={`skill-card-${skill.id}`}
              className="group bg-[#202020] hover:bg-[#242424] p-6 sm:p-7 rounded-xl border border-[#2E3B4B]/50 hover:border-[#F5A000]/60 transition-all duration-300 transform hover:-translate-y-2 shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:shadow-[0_10px_25px_rgba(245,160,0,0.12)] flex flex-col justify-between"
            >
              <div>
                {/* Large Orange Icon with subtle glowing container */}
                <div className="w-14 h-14 rounded-lg bg-[#2E3B4B]/40 group-hover:bg-[#F5A000]/10 flex items-center justify-center mb-5 border border-[#2E3B4B]/60 group-hover:border-[#F5A000]/30 transition-colors">
                  {getSkillIcon(skill.iconName)}
                </div>

                {/* Skill Name */}
                <h3 className="font-serif-heading text-xl font-bold text-white mb-2.5 group-hover:text-[#F5A000] transition-colors">
                  {skill.name}
                </h3>

                {/* Description */}
                <p className="text-sm text-[#B8BEC5] leading-relaxed">
                  {skill.description}
                </p>
              </div>

              {/* Subtle proficiency meter */}
              {skill.proficiency && (
                <div className="mt-6 pt-4 border-t border-[#2E3B4B]/40">
                  <div className="flex justify-between items-center text-xs mb-1.5">
                    <span className="text-[#B8BEC5]">Proficiency</span>
                    <span className="text-[#F5A000] font-semibold">{skill.proficiency}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#1B232C] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#F5A000] to-[#FFB732] rounded-full transition-all duration-500"
                      style={{ width: `${skill.proficiency}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

