import React from 'react';
import { ArrowDownRight, MapPin, Sparkles } from 'lucide-react';
import { COPY, IMAGES, INSTAGRAM_HANDLE, Locale } from '../data/content';
import { FiligreeCorner, MoonPhaseMark } from './GothicOrnaments';

interface HeroSectionProps {
  locale: Locale;
  onNavigate: (id: string) => void;
  onSelectFeatured: (id: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  locale,
  onNavigate,
  onSelectFeatured,
}) => {
  const t = COPY[locale].hero;

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#000000] pb-16 pt-28 sm:pb-24 sm:pt-32"
    >
      {/* Real gothic backgrounds provided by the artist: crimson smoke left + horned silhouette right */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src={IMAGES.smokeBg}
          alt=""
          className="absolute left-0 top-0 h-full w-auto max-w-[65%] object-contain object-left-bottom opacity-65 mix-blend-screen"
        />
        <img
          src={IMAGES.heroSilhouetteBg}
          alt=""
          className="absolute right-0 top-0 h-full w-auto max-w-[60%] object-contain object-right opacity-75 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050506]/90 via-[#050506]/65 to-[#050506]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050506] via-transparent to-[#050506]/65" />
      </div>
      <div className="pointer-events-none absolute inset-0 gothic-grain" aria-hidden="true" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6">
          <div className="hero-reveal mb-5 inline-flex items-center gap-3 text-xs font-medium tracking-[0.22em] text-[#A3A3AC] uppercase">
            <MoonPhaseMark className="h-3.5 w-auto text-[#EAE6E1]" />
            <span>{t.eyebrow}</span>
          </div>

          <p className="hero-reveal mb-2 font-blackletter text-2xl text-[#C81E28] sm:text-3xl">
            Naty Art &amp; Tattoo
          </p>

          <h1 className="hero-reveal font-gothic-sc text-5xl font-semibold leading-[1.03] tracking-tight text-[#EAE6E1] sm:text-6xl xl:text-[4.25rem]">
            {t.titleStart}{' '}
            <span className="font-display block italic font-normal text-[#C81E28] normal-case">
              {t.titleAccent}
            </span>
          </h1>

          <p className="hero-reveal mt-6 max-w-xl text-base leading-relaxed text-[#D0CCC6] sm:text-lg">
            {t.subtitle}
          </p>

          <div className="hero-reveal mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('booking')}
              className="group inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-sm border border-[#C81E28]/70 bg-[#9E131B] px-7 py-3 text-sm font-semibold tracking-wide text-[#EAE6E1] shadow-[0_0_32px_rgba(158,19,27,0.45)] transition-all hover:bg-[#C81E28]"
            >
              <span>{t.ctaPrimary}</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('finished-gallery')}
              className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-sm border border-[#2A2A33] bg-[#0D0D10]/90 px-7 py-3 text-sm font-medium tracking-wide text-[#EAE6E1] backdrop-blur-sm transition-colors hover:border-[#A3A3AC]/50 hover:bg-[#15151A]"
            >
              <span>{t.ctaSecondary}</span>
            </button>
          </div>

          <div className="hero-reveal mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#24242C] pt-6 text-sm text-[#A3A3AC]">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#C81E28]" />
              <span>{t.metaLocation}</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#C81E28]" />
              <span>{t.metaPrice}</span>
            </div>
            <div className="flex items-center gap-2 text-[#EAE6E1]">
              <span className="h-2 w-2 rounded-full bg-[#C81E28] shadow-[0_0_8px_#C81E28]" />
              <span>{t.metaModels}</span>
            </div>
          </div>
        </div>

        {/* Right Gothic Artwork Showcase */}
        <div className="relative lg:col-span-6">
          <div className="hero-artwork relative mx-auto max-w-lg lg:max-w-none">
            <div className="relative ml-auto w-[86%] sm:w-[82%]">
              <button
                type="button"
                onClick={() => onSelectFeatured('mini')}
                aria-label={t.badgeTop}
                className="iron-frame iron-frame-hover group relative block w-full cursor-pointer overflow-hidden rounded-sm bg-[#0D0D10] text-left"
              >
                <div className="aspect-[1/1.08] overflow-hidden">
                  <img
                    src={`${import.meta.env.BASE_URL}images/flash-dragons.jpg`}
                    alt="Naty Art & Tattoo — цветные мини-тату дракончики"
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050506]/85 via-transparent to-[#050506]/25" />
                </div>
                <FiligreeCorner position="tr" className="absolute right-2 top-2" />
                <FiligreeCorner position="br" className="absolute bottom-2 right-2" />
                <div className="absolute bottom-4 right-4 rounded-sm border border-[#C81E28]/50 bg-[#050506]/85 px-3 py-1.5 text-xs font-medium text-[#EAE6E1] backdrop-blur-sm">
                  {t.badgeTop}
                </div>
              </button>
            </div>

            <div className="relative -mt-32 w-[60%] sm:-mt-40 sm:w-[56%]">
              <button
                type="button"
                onClick={() => onSelectFeatured('surreal')}
                aria-label={t.badgeBottom}
                className="iron-frame iron-frame-hover group relative block w-full cursor-pointer overflow-hidden rounded-sm bg-[#0D0D10] text-left shadow-[0_30px_80px_rgba(0,0,0,0.95)]"
              >
                <div className="aspect-[1/1.12] overflow-hidden">
                  <img
                    src={`${import.meta.env.BASE_URL}images/flash-surreal.jpg`}
                    alt="Naty Art & Tattoo — готические сюрреалистичные эскизы"
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050506]/90 via-transparent to-transparent" />
                </div>
                <FiligreeCorner position="tl" className="absolute left-2 top-2" />
                <FiligreeCorner position="bl" className="absolute bottom-2 left-2" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="rounded-sm border border-[#2A2A33] bg-[#050506]/90 px-2.5 py-1 text-xs font-medium text-[#EAE6E1]">
                    {t.badgeBottom}
                  </span>
                </div>
              </button>
            </div>

            <div className="mt-4 flex items-center justify-end gap-2 text-xs tracking-widest text-[#72727C]">
              <span>{INSTAGRAM_HANDLE}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
