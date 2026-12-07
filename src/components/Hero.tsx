import React, { useState } from 'react';
import { ArrowRight, Download, Mail, Layers } from 'lucide-react';
import { HERO_DATA, RESUME_DATA } from '../data/portfolioData';

interface HeroProps {
  resumeAvailable: boolean;
}

export const Hero: React.FC<HeroProps> = ({ resumeAvailable }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="bg-white border-b border-[#E0E0E0]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Typographic Hierarchy */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="space-y-3 mb-6">
              <p className="text-sm sm:text-base font-semibold tracking-tight text-black">
                {HERO_DATA.name}
              </p>
              <p className="text-sm sm:text-base font-medium text-[#666666]">
                {HERO_DATA.designation}
              </p>
            </div>

            <h1
              id="hero-heading"
              className="text-[36px] sm:text-[46px] lg:text-[56px] font-extrabold leading-[1.08] tracking-tight text-black mb-6"
            >
              {HERO_DATA.headline}
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#404040] max-w-[65ch] mb-8">
              {HERO_DATA.introduction}
            </p>

            {/* Unboxed Key Competency Highlights */}
            <div className="mb-10 pt-6 border-t border-[#E0E0E0]">
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-sm font-medium text-black">
                {HERO_DATA.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 bg-black shrink-0"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Hierarchy: Dominant Primary CTA + Secondary & Tertiary Actions */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-black rounded-[8px] hover:bg-[#333333] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              {resumeAvailable ? (
                <a
                  href={RESUME_DATA.pdfPath}
                  download={RESUME_DATA.pdfFileName}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-black bg-white border border-black rounded-[8px] hover:bg-[#F5F5F5] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download My Resume</span>
                </a>
              ) : (
                <a
                  href="#resume"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-black bg-white border border-black rounded-[8px] hover:bg-[#F5F5F5] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download My Resume</span>
                </a>
              )}

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#404040] hover:text-black underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Connect With Me</span>
              </a>
            </div>
          </div>

          {/* Right Column: Clean Abstract Technology / Workflow Visual */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[300px] sm:min-h-[360px] lg:min-h-0 rounded-[12px] border border-[#E0E0E0] bg-[#FAFAFA] overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.04)] flex flex-col">
              {!imageError ? (
                <img
                  src={HERO_DATA.illustrationSrc}
                  alt={HERO_DATA.illustrationAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover grayscale"
                />
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-[#F5F5F5]">
                  <Layers className="w-10 h-10 text-black mb-4" aria-hidden="true" />
                  <p className="text-sm font-semibold text-black">
                    Product Strategy &amp; Delivery Architecture
                  </p>
                  <p className="text-xs text-[#666666] mt-1 max-w-xs">
                    Bridging operational precision, Agile execution, and Generative AI workflows.
                  </p>
                </div>
              )}
              <div className="px-5 py-3.5 bg-white border-t border-[#E0E0E0] flex items-center justify-between gap-4 text-xs text-[#666666]">
                <span className="font-medium text-black">Workflow &amp; Product Architecture</span>
                <span className="tabular-nums">Delivery · Strategy · AI</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
