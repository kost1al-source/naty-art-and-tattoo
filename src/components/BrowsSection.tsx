import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Expand, X } from 'lucide-react';
import { COPY, IMAGES, Locale } from '../data/content';
import { FiligreeCorner, GothicDivider, MoonPhaseMark } from './GothicOrnaments';

interface BrowsSectionProps {
  locale: Locale;
  onBookBrows: () => void;
}

export const BrowsSection: React.FC<BrowsSectionProps> = ({ locale, onBookBrows }) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const t = COPY[locale].brows;

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  return (
    <section id="brows" className="relative overflow-hidden bg-[#0D0D10] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <GothicDivider className="mb-14" />

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Narrative & Steps */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-[#C81E28] uppercase">
              <MoonPhaseMark className="h-3.5 w-auto text-[#EAE6E1]" />
              <span>{t.eyebrow}</span>
            </div>

            <h2 className="mt-3 font-gothic-sc text-4xl font-semibold text-[#EAE6E1] sm:text-5xl">
              {t.title}
            </h2>
            <p className="mt-4 font-display text-2xl italic text-[#EAE6E1]/90">{t.lead}</p>
            <p className="mt-4 text-base leading-relaxed text-[#A3A3AC]">{t.description}</p>

            <div className="mt-8 border-t border-[#24242C] pt-6">
              <p className="text-xs font-semibold tracking-wider text-[#72727C] uppercase">
                {t.stepsTitle}
              </p>
              <ul className="mt-4 space-y-3 text-sm text-[#EAE6E1]">
                {t.steps.map((step) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C81E28]" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={onBookBrows}
              className="mt-8 inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-sm bg-[#9E131B] px-7 py-3 text-sm font-semibold text-[#EAE6E1] shadow-[0_0_24px_rgba(158,19,27,0.35)] transition-colors hover:bg-[#C81E28]"
            >
              <span>{t.cta}</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          {/* Right Framed Brows Showcase */}
          <div className="lg:col-span-6">
            <div className="iron-frame iron-frame-hover group relative overflow-hidden rounded-sm bg-[#050506] p-3">
              <FiligreeCorner position="tl" className="absolute left-2 top-2 z-20" />
              <FiligreeCorner position="tr" className="absolute right-2 top-2 z-20" />
              <FiligreeCorner position="bl" className="absolute bottom-2 left-2 z-20" />
              <FiligreeCorner position="br" className="absolute bottom-2 right-2 z-20" />

              <div className="relative overflow-hidden rounded-sm bg-[#050506]">
                <img
                  src={IMAGES.browsWork}
                  alt={t.galleryTitle}
                  loading="lazy"
                  className="aspect-[16/11] w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050506]/85 via-transparent to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                  <span className="rounded-sm border border-[#2A2A33] bg-[#050506]/90 px-3 py-1.5 text-xs font-medium text-[#EAE6E1]">
                    {t.galleryTitle}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-sm border border-[#C81E28]/60 bg-[#9E131B]/90 px-3.5 py-1.5 text-xs font-medium text-[#EAE6E1] hover:bg-[#C81E28]"
                  >
                    <Expand className="h-3.5 w-3.5" />
                    <span>{t.zoom}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.galleryTitle}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050506]/92 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="iron-frame relative w-full max-w-3xl overflow-hidden rounded-sm bg-[#0D0D10] p-4"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close modal"
              className="absolute right-3 top-3 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm border border-[#2A2A33] bg-[#050506]/90 text-[#EAE6E1] hover:border-[#C81E28] hover:bg-[#9E131B]"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={IMAGES.browsWork}
              alt={t.galleryTitle}
              className="max-h-[75vh] w-full object-contain"
            />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#24242C] pt-4">
              <p className="font-display text-2xl text-[#EAE6E1]">{t.galleryTitle}</p>
              <button
                type="button"
                onClick={() => {
                  setLightboxOpen(false);
                  onBookBrows();
                }}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-sm bg-[#9E131B] px-5 text-sm font-semibold text-[#EAE6E1] hover:bg-[#C81E28]"
              >
                <span>{t.cta}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
