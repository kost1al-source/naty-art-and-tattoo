import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Expand, X } from 'lucide-react';
import {
  COPY,
  FINISHED_TATTOOS,
  FinishedWorkItem,
  Locale,
} from '../data/content';
import { FiligreeCorner, GothicDivider } from './GothicOrnaments';

interface FinishedTattoosSectionProps {
  locale: Locale;
  onSelectStyle: (work: FinishedWorkItem) => void;
}

export const FinishedTattoosSection: React.FC<FinishedTattoosSectionProps> = ({
  locale,
  onSelectStyle,
}) => {
  const [lightboxWork, setLightboxWork] = useState<FinishedWorkItem | null>(null);
  const t = COPY[locale].finishedGallery;

  useEffect(() => {
    if (!lightboxWork) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxWork(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxWork]);

  return (
    <section id="finished-gallery" className="relative bg-[#050506] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <GothicDivider className="mb-14" />

        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#C81E28] uppercase">
            {t.eyebrow}
          </p>
          <h2 className="mt-3 font-gothic-sc text-4xl font-semibold text-[#EAE6E1] sm:text-5xl">
            {t.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A3A3AC]">{t.subtitle}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {FINISHED_TATTOOS.map((work) => (
            <article
              key={work.id}
              className="iron-frame iron-frame-hover group relative flex flex-col overflow-hidden rounded-sm bg-[#0D0D10]"
            >
              <FiligreeCorner position="tl" className="absolute left-2 top-2 z-20" />
              <FiligreeCorner position="tr" className="absolute right-2 top-2 z-20" />

              <div className="relative aspect-[3/4] overflow-hidden bg-[#050506]">
                <img
                  src={work.image}
                  alt={work.title[locale]}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0D10] via-transparent to-[#050506]/30" />

                <div className="absolute left-4 top-4 z-10">
                  <span className="rounded-sm border border-[#C81E28]/50 bg-[#050506]/85 px-3 py-1 text-xs font-medium text-[#EAE6E1] backdrop-blur-sm">
                    {work.styleTag[locale]}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxWork(work)}
                  aria-label={`${t.zoom}: ${work.title[locale]}`}
                  className="absolute bottom-4 right-4 z-10 flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-sm border border-[#2A2A33] bg-[#050506]/85 px-3.5 py-2 text-xs font-medium text-[#EAE6E1] backdrop-blur-sm transition-colors hover:border-[#C81E28] hover:bg-[#9E131B]"
                >
                  <Expand className="h-3.5 w-3.5" />
                  <span>{t.zoom}</span>
                </button>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#EAE6E1]">
                    {work.title[locale]}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A3A3AC]">
                    {work.caption[locale]}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectStyle(work)}
                  className="mt-6 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-sm border border-[#C81E28]/60 bg-[#9E131B]/15 px-4 py-2 text-sm font-medium text-[#EAE6E1] transition-colors hover:bg-[#9E131B]"
                >
                  <span>{t.wantSimilar}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxWork && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxWork.title[locale]}
          onClick={() => setLightboxWork(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050506]/92 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="iron-frame relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-sm bg-[#0D0D10]"
          >
            <button
              type="button"
              onClick={() => setLightboxWork(null)}
              aria-label="Close modal"
              className="absolute right-3 top-3 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm border border-[#2A2A33] bg-[#050506]/90 text-[#EAE6E1] hover:border-[#C81E28] hover:bg-[#9E131B]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="bg-[#050506] md:col-span-7">
                <img
                  src={lightboxWork.image}
                  alt={lightboxWork.title[locale]}
                  className="max-h-[75vh] w-full object-contain"
                />
              </div>
              <div className="flex flex-col justify-between p-6 md:col-span-5 md:p-8">
                <div>
                  <span className="inline-block rounded-sm border border-[#C81E28]/50 bg-[#9E131B]/20 px-3 py-1 text-xs font-semibold text-[#EAE6E1]">
                    {lightboxWork.styleTag[locale]}
                  </span>
                  <h3 className="mt-4 font-display text-3xl font-semibold text-[#EAE6E1]">
                    {lightboxWork.title[locale]}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A3A3AC]">
                    {lightboxWork.caption[locale]}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const selected = lightboxWork;
                    setLightboxWork(null);
                    onSelectStyle(selected);
                  }}
                  className="mt-8 flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#9E131B] px-5 text-sm font-semibold text-[#EAE6E1] hover:bg-[#C81E28]"
                >
                  <span>{t.wantSimilar}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
