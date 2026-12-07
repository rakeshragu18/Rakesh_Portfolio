import React from 'react';
import { Briefcase, MapPin, Calendar } from 'lucide-react';
import { EXPERIENCE_ROLES } from '../data/portfolioData';

export const Experience: React.FC = () => {
  const primaryRoles = EXPERIENCE_ROLES.filter((role) => !role.isCompact);
  const earlierRoles = EXPERIENCE_ROLES.filter((role) => role.isCompact);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="bg-white border-b border-[#E0E0E0]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="max-w-2xl mb-12 lg:mb-16">
          <p className="text-xs font-medium tracking-wide text-[#666666] mb-3">
            Career History
          </p>
          <h2
            id="experience-heading"
            className="text-[30px] sm:text-[36px] lg:text-[42px] font-bold leading-[1.15] tracking-tight text-black"
          >
            Professional Experience
          </h2>
          <p className="text-base sm:text-[17px] text-[#666666] mt-4 leading-relaxed">
            Progression across audio production, multilingual quality assurance, and shift project coordination.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-8 border-l border-[#E0E0E0] space-y-8">
          {primaryRoles.map((role, index) => (
            <article
              key={role.id}
              className="relative bg-white border border-[#E0E0E0] rounded-[12px] p-6 sm:p-8 shadow-[0_1px_8px_rgba(0,0,0,0.03)] transition-colors duration-150 hover:border-[#404040]"
            >
              {/* Timeline Marker */}
              <span
                aria-hidden="true"
                className={`absolute -left-[31px] sm:-left-[39px] top-8 w-3 h-3 rounded-full border-2 border-black ${
                  index === 0 ? 'bg-black' : 'bg-white'
                }`}
              />

              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-5 pb-5 border-b border-[#E0E0E0]">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-black tracking-tight">
                    {role.title}
                  </h3>
                  <p className="text-base font-medium text-[#404040] mt-1 flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-black shrink-0" aria-hidden="true" />
                    <span>{role.company}</span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#666666] md:text-right">
                  <span className="inline-flex items-center gap-1.5 tabular-nums font-medium text-black">
                    <Calendar className="w-3.5 h-3.5 text-[#404040]" aria-hidden="true" />
                    <span>{role.period}</span>
                  </span>
                  <span aria-hidden="true" className="hidden sm:inline text-[#E0E0E0]">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#404040]" aria-hidden="true" />
                    <span>{role.location}</span>
                  </span>
                </div>
              </div>

              {role.responsibilities && (
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5 text-[15px] sm:text-base text-[#404040] leading-relaxed">
                  {role.responsibilities.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 bg-black mt-2.5 shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}

          {/* Earlier Roles Compact Timeline */}
          <div className="relative pt-2">
            <span
              aria-hidden="true"
              className="absolute -left-[31px] sm:-left-[39px] top-6 w-3 h-3 rounded-full border-2 border-[#666666] bg-[#FAFAFA]"
            />

            <div className="bg-[#FAFAFA] border border-[#E0E0E0] rounded-[12px] p-6 sm:p-8">
              <h3 className="text-lg font-bold text-black mb-5">
                Earlier Audio Production Roles
              </h3>

              <div className="divide-y divide-[#E0E0E0]">
                {earlierRoles.map((role) => (
                  <div
                    key={role.id}
                    className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2"
                  >
                    <div>
                      <h4 className="text-base font-semibold text-black">
                        {role.title}
                      </h4>
                      <p className="text-sm text-[#404040] mt-0.5">
                        {role.company}
                        {role.compactSummary ? ` — ${role.compactSummary}` : ''}
                      </p>
                    </div>

                    <div className="text-xs sm:text-sm text-[#666666] flex items-center gap-2 shrink-0 tabular-nums">
                      <span>{role.period}</span>
                      <span aria-hidden="true">·</span>
                      <span>{role.location}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
