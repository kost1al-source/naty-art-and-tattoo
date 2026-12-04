import React from 'react';
import { COPY, Locale } from '../data/content';
import { FiligreeCorner, GothicDivider, MoonPhaseMark } from './GothicOrnaments';

interface AboutSectionProps {
  locale: Locale;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ locale }) => {
  const t = COPY[locale].artist;

  return (
    <section id="artist" className="relative bg-[#0D0D10] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <GothicDivider className="mb-14" />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Editorial Artist Narrative + Studio Standards Card */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#C81E28] uppercase">
              {t.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-[#EAE6E1] sm:text-5xl">
              {t.title}
            </h2>
            <p className="mt-5 font-display text-2xl italic leading-snug text-[#EAE6E1]/90">
              {t.lead}
            </p>
            <p className="mt-5 text-base leading-relaxed text-[#A3A3AC]">{t.body}</p>

            {/* Studio Standards Card */}
            <div className="iron-frame relative mt-8 overflow-hidden rounded-sm bg-[#050506] p-6">
              <FiligreeCorner position="bl" className="absolute bottom-2 left-2" />
              <FiligreeCorner position="tr" className="absolute right-2 top-2" />

              <div className="flex items-center gap-3 border-b border-[#24242C] pb-4">
                <MoonPhaseMark className="h-3.5 w-auto text-[#A3A3AC]" />
                <span className="text-xs font-semibold tracking-wider text-[#EAE6E1] uppercase">
                  {t.studioCardTitle}
                </span>
              </div>

              <dl className="mt-4 space-y-3.5 text-sm">
                {t.studioFacts.map((fact) => (
                  <div key={fact.label} className="flex flex-col gap-0.5">
                    <dt className="text-xs font-medium text-[#72727C] uppercase">
                      {fact.label}
                    </dt>
                    <dd className="text-[#EAE6E1]">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* 4 Craft Pillars (clean editorial grid with hairline dividers) */}
          <div className="lg:col-span-7 lg:pl-8">
            <div className="grid grid-cols-1 border-t border-[#24242C] sm:grid-cols-2">
              {t.pillars.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className={`border-b border-[#24242C] py-8 ${
                    idx % 2 === 0 ? 'sm:border-r sm:pr-8' : 'sm:pl-8'
                  }`}
                >
                  <span className="font-display text-3xl italic text-[#C81E28]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-[#EAE6E1]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A3A3AC]">
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
