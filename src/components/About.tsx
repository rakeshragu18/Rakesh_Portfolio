import React from 'react';
import { ABOUT_DATA } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#FAFAFA] border-b border-[#E0E0E0]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Section Label & Heading */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#666666] mb-3">
              About Me
            </p>
            <h2
              id="about-heading"
              className="text-[30px] sm:text-[36px] lg:text-[42px] font-bold leading-[1.15] tracking-tight text-black mb-8"
            >
              {ABOUT_DATA.heading}
            </h2>

            {/* Philosophy Callout — Clean all-around hairline border */}
            <figure className="bg-white border border-[#E0E0E0] rounded-[12px] p-6 sm:p-7 shadow-[0_1px_8px_rgba(0,0,0,0.03)]">
              <figcaption className="text-xs font-medium text-[#666666] mb-3">
                Professional Philosophy
              </figcaption>
              <blockquote className="text-lg sm:text-xl font-semibold leading-snug text-black">
                &ldquo;{ABOUT_DATA.philosophy}&rdquo;
              </blockquote>
            </figure>
          </div>

          {/* Narrative Copy */}
          <div className="lg:col-span-7 space-y-5 text-base sm:text-[17px] leading-[1.7] text-[#404040]">
            {ABOUT_DATA.paragraphs.map((paragraph, index) => (
              <p key={index} className="max-w-[68ch]">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
