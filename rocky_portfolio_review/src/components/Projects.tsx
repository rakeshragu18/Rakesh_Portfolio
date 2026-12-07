import React from 'react';
import { Layers } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

export const Projects: React.FC = () => {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="bg-white border-b border-[#E0E0E0]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="max-w-2xl mb-12 lg:mb-16">
          <p className="text-xs font-medium tracking-wide text-[#666666] mb-3">
            Selected Work
          </p>
          <h2
            id="projects-heading"
            className="text-[30px] sm:text-[36px] lg:text-[42px] font-bold leading-[1.15] tracking-tight text-black"
          >
            Featured Projects
          </h2>
          <p className="text-base sm:text-[17px] text-[#666666] mt-4 leading-relaxed">
            Product strategy capstones, Generative AI architecture explorations, and operational delivery initiatives.
          </p>
        </div>

        {/* 3 Project Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group bg-white border border-[#E0E0E0] rounded-[12px] p-6 sm:p-7 shadow-[0_1px_8px_rgba(0,0,0,0.03)] hover:border-black hover:shadow-[0_6px_20px_rgba(0,0,0,0.06)] transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                {/* Clean unboxed metadata header */}
                <div className="flex items-center gap-2 text-xs text-[#666666] mb-3">
                  <span className="font-semibold text-black tabular-nums">
                    {project.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{project.category}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-black tracking-tight mb-1">
                  {project.name}
                </h3>
                <p className="text-sm font-medium text-[#404040] mb-4">
                  {project.title}
                </p>

                {/* Minimalist Monochrome Summary Strip */}
                <div className="mb-5 rounded-[8px] border border-[#E0E0E0] bg-[#FAFAFA] p-4 flex items-center gap-3">
                  <Layers className="w-5 h-5 text-black shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-black truncate">
                      {project.tagline ? `"${project.tagline}"` : project.title}
                    </p>
                    <p className="text-[11px] text-[#666666] truncate">
                      {project.status}
                    </p>
                  </div>
                </div>

                <p className="text-sm sm:text-[15px] text-[#404040] leading-relaxed mb-5">
                  {project.shortDescription}
                </p>

                <div className="space-y-3 text-sm text-[#404040] pt-4 border-t border-[#E0E0E0]">
                  <div>
                    <span className="font-semibold text-black">Problem: </span>
                    <span>{project.problemStatement}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-black">Solution: </span>
                    <span>{project.solution}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-black">My Contribution: </span>
                    <ul className="mt-2 space-y-1.5 text-sm text-[#404040]">
                      {project.contributions.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 bg-black mt-2 shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="pt-5 mt-6 border-t border-[#E0E0E0] space-y-2 text-xs text-[#666666]">
                <div>
                  <span className="font-semibold text-black">
                    {project.frameworks ? 'Frameworks & Technologies: ' : 'Technologies: '}
                  </span>
                  <span>{project.technologies.join(' · ')}</span>
                </div>
                {project.brandColors && (
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1">
                    <span className="font-semibold text-black">Palette:</span>
                    {project.brandColors.map((color) => (
                      <span key={color.hex} className="inline-flex items-center gap-1.5">
                        <span
                          aria-hidden="true"
                          className="w-3 h-3 rounded-[2px] border border-[#E0E0E0] inline-block"
                          style={{ backgroundColor: color.hex }}
                        />
                        <span className="tabular-nums">{color.hex}</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
