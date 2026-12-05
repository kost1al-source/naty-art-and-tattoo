import React from 'react';
import { COPY, IMAGES, Locale } from '../data/content';
import { FiligreeCorner, GothicDivider, MoonPhaseMark } from './GothicOrnaments';

interface AboutSectionProps {
  locale: Locale;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ locale }) => {
  const t = COPY[locale].artist;

  return (
    <section id="artist" className="relative overflow-hidden bg-[#0D0D10] py-20 sm:py-28">
      {/* Subtle crimson smoke texture */}
      <div className="pointer-events-none absolute inset-0 opacity-30" aria-hidden="true">
        <img
          src={IMAGES.smokeBg}
          alt=""
          className="h-full w-full object-cover object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D10] via-[#0D0D10]/85 to-[#0D0D10]/60" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <GothicDivider className="mb-14" />

        {/* Row 1: Real Artist Portrait (Gothic Arch) + Authentic Bio */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="iron-frame gothic-arch relative mx-auto max-w-md overflow-hidden bg-[#050506] p-2">
              <div className="gothic-arch relative aspect-[4/5] overflow-hidden">
                <img
                  src={IMAGES.artistPortrait}
                  alt="Натали (Naty Art & Tattoo) — тату-мастер из Либерца"
                  className="h-full w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050506]/75 via-transparent to-transparent" />
              </div>
              <FiligreeCorner position="bl" className="absolute bottom-3 left-3 z-10" />
              <FiligreeCorner position="br" className="absolute bottom-3 right-3 z-10" />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-[#C81E28] uppercase">
              <MoonPhaseMark className="h-3.5 w-auto text-[#EAE6E1]" />
              <span>{t.eyebrow}</span>
            </div>

            <h2 className="mt-3 font-gothic-sc text-4xl font-semibold leading-tight text-[#EAE6E1] sm:text-5xl">
              {t.title}
            </h2>

            <blockquote className="mt-6 border-l-2 border-[#C81E28] pl-5 font-display text-2xl italic leading-snug text-[#EAE6E1]/95 sm:text-[1.65rem]">
              {t.quote}
            </blockquote>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#B8B4AE]">
              {t.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            {/* Favorite Styles Pills */}
            <div className="mt-8">
              <p className="text-xs font-semibold tracking-wider text-[#72727C] uppercase">
                {t.stylesLabel}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {t.styles.map((style) => (
                  <span
                    key={style}
                    className="rounded-sm border border-[#2A2A33] bg-[#050506]/85 px-3.5 py-1.5 text-xs font-medium text-[#EAE6E1]"
                  >
                    {style}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Studio Room ("Мой кабинет") + Studio Standards */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[#24242C] pt-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="iron-frame relative overflow-hidden rounded-sm bg-[#050506]">
              <FiligreeCorner position="tl" className="absolute left-2 top-2 z-10" />
              <FiligreeCorner position="tr" className="absolute right-2 top-2 z-10" />
              <FiligreeCorner position="bl" className="absolute bottom-2 left-2 z-10" />
              <FiligreeCorner position="br" className="absolute bottom-2 right-2 z-10" />
              <img
                src={IMAGES.studioKabinet}
                alt={t.kabinetTitle}
                loading="lazy"
                className="aspect-[16/8.2] w-full object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050506]/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
                <div>
                  <h3 className="font-gothic-sc text-2xl font-semibold text-[#EAE6E1]">
                    {t.kabinetTitle}
                  </h3>
                  <p className="mt-1 max-w-xl text-xs text-[#D0CCC6] sm:text-sm">
                    {t.kabinetSubtitle}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <dl className="divide-y divide-[#24242C] border-y border-[#24242C]">
              {t.studioFacts.map((fact) => (
                <div key={fact.label} className="py-4">
                  <dt className="text-xs font-semibold tracking-wider text-[#C81E28] uppercase">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[#EAE6E1]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};
