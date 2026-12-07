import React from 'react';
import { Award, Sparkles, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS_AND_EDUCATION, CredentialItem } from '../data/portfolioData';

function CredentialIcon({ name }: { name: CredentialItem['iconName'] }) {
  const iconClass = 'w-5 h-5 text-black';
  switch (name) {
    case 'award':
      return <Award className={iconClass} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case 'graduation':
      return <GraduationCap className={iconClass} aria-hidden="true" />;
  }
}

export const Certifications: React.FC = () => {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="bg-[#FAFAFA] border-b border-[#E0E0E0]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="max-w-2xl mb-12 lg:mb-16">
          <p className="text-xs font-medium tracking-wide text-[#666666] mb-3">
            Credentials &amp; Academic Foundation
          </p>
          <h2
            id="certifications-heading"
            className="text-[30px] sm:text-[36px] lg:text-[42px] font-bold leading-[1.15] tracking-tight text-black"
          >
            Certifications &amp; Education
          </h2>
          <p className="text-base sm:text-[17px] text-[#666666] mt-4 leading-relaxed">
            Formal Agile certification, AI product management training, and engineering foundation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {CERTIFICATIONS_AND_EDUCATION.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-[#E0E0E0] rounded-[12px] p-6 sm:p-7 shadow-[0_1px_8px_rgba(0,0,0,0.03)] hover:border-black transition-colors duration-150 flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-[8px] bg-[#F5F5F5] border border-[#E0E0E0] flex items-center justify-center mb-6">
                  <CredentialIcon name={item.iconName} />
                </div>

                <h3 className="text-xl font-bold text-black tracking-tight mb-2">
                  {item.title}
                </h3>

                <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-[#404040] mb-4">
                  <span>{item.issuer}</span>
                  {item.date && (
                    <>
                      <span aria-hidden="true" className="text-[#666666]">·</span>
                      <span className="tabular-nums text-[#666666]">{item.date}</span>
                    </>
                  )}
                </div>
              </div>

              {item.detail && (
                <p className="text-sm text-[#666666] leading-relaxed pt-4 border-t border-[#E0E0E0]">
                  {item.detail}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
