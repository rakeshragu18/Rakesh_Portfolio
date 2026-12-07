import React from 'react';
import { Briefcase, Compass, Cpu, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, SkillCategory } from '../data/portfolioData';

function CategoryIcon({ name }: { name: SkillCategory['iconName'] }) {
  const iconClass = 'w-5 h-5 text-black';
  switch (name) {
    case 'briefcase':
      return <Briefcase className={iconClass} aria-hidden="true" />;
    case 'compass':
      return <Compass className={iconClass} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={iconClass} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={iconClass} aria-hidden="true" />;
  }
}

export const Skills: React.FC = () => {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="bg-[#FAFAFA] border-b border-[#E0E0E0]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="max-w-2xl mb-12 lg:mb-16">
          <p className="text-xs font-medium tracking-wide text-[#666666] mb-3">
            Capabilities &amp; Toolset
          </p>
          <h2
            id="skills-heading"
            className="text-[30px] sm:text-[36px] lg:text-[42px] font-bold leading-[1.15] tracking-tight text-black"
          >
            Skills &amp; Expertise
          </h2>
          <p className="text-base sm:text-[17px] text-[#666666] mt-4 leading-relaxed">
            Core competencies spanning operational delivery, product strategy, Generative AI systems, and modern collaboration tools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SKILL_CATEGORIES.map((category) => (
            <article
              key={category.id}
              className="bg-white border border-[#E0E0E0] rounded-[12px] p-6 sm:p-8 shadow-[0_1px_8px_rgba(0,0,0,0.03)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start gap-4 pb-5 mb-6 border-b border-[#E0E0E0]">
                  <div className="w-10 h-10 rounded-[8px] bg-[#F5F5F5] border border-[#E0E0E0] flex items-center justify-center shrink-0">
                    <CategoryIcon name={category.iconName} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-black tracking-tight">
                      {category.title}
                    </h3>
                    <p className="text-sm text-[#666666] mt-1">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                {/* Clean structured grid — no percentage bars, no colourful pills */}
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center gap-2.5 text-[15px] text-[#404040] py-1 border-b border-[#F5F5F5]"
                    >
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 bg-black shrink-0"
                      />
                      <span className="font-medium text-black">{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
