import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Expand, X } from 'lucide-react';
import {
  COPY,
  Locale,
  PORTFOLIO_ITEMS,
  PortfolioCategory,
  PortfolioItem,
} from '../data/content';
import { FiligreeCorner, GothicDivider } from './GothicOrnaments';

interface PortfolioSectionProps {
  locale: Locale;
  externalFilter: { category: PortfolioCategory; nonce: number } | null;
  onSelectPiece: (item: PortfolioItem) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  locale,
  externalFilter,
  onSelectPiece,
}) => {
  const [activeFilter, setActiveFilter] = useState<PortfolioCategory>('all');
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);

  useEffect(() => {
    if (externalFilter) {
      setActiveFilter(externalFilter.category);
    }
  }, [externalFilter]);

  const t = COPY[locale].portfolio;

  const filteredItems =
    activeFilter === 'all'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  const filterKeys: PortfolioCategory[] = ['all', 'surreal', 'mini', 'emblems'];

  return (
    <section id="portfolio" className="relative bg-[#0D0D10] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <GothicDivider className="mb-14" />

        {/* Section Header + Filters */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#C81E28] uppercase">
              {t.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-tight text-[#EAE6E1] sm:text-5xl">
              {t.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A3A3AC]">
              {t.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.eyebrow}
            className="flex flex-wrap gap-2"
          >
            {filterKeys.map((key) => {
              const active = activeFilter === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(key)}
                  className={`min-h-[44px] cursor-pointer rounded-sm border px-4 py-2 text-sm font-medium transition-all ${
                    active
                      ? 'border-[#C81E28] bg-[#9E131B] text-[#EAE6E1] shadow-[0_0_20px_rgba(158,19,27,0.3)]'
                      : 'border-[#272730] bg-[#15151A] text-[#A3A3AC] hover:border-[#A3A3AC]/40 hover:text-[#EAE6E1]'
                  }`}
                >
                  {t.filters[key]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio Grid (3 items fit in clean 3-column layout when All is selected, or centered when filtered) */}
        <div
          className={`mt-12 grid grid-cols-1 gap-8 ${
            filteredItems.length === 1
              ? 'mx-auto max-w-2xl'
              : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="iron-frame iron-frame-hover group relative flex flex-col overflow-hidden rounded-sm bg-[#050506]"
            >
              <FiligreeCorner position="tl" className="absolute left-2 top-2 z-20" />
              <FiligreeCorner position="tr" className="absolute right-2 top-2 z-20" />

              {/* Artwork Poster Image (aspect 1:1.05 keeps original posters intact without clipping heads/text) */}
              <div className="relative aspect-[1/1.05] overflow-hidden bg-[#0A0A0D]">
                <img
                  src={item.image}
                  alt={item.title[locale]}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050506] via-transparent to-[#050506]/25" />

                {/* Top Price & Status Badges */}
                <div className="absolute left-4 right-4 top-4 z-10 flex items-center justify-between gap-2">
                  <span className="rounded-sm border border-[#2A2A33] bg-[#050506]/85 px-3 py-1 text-xs font-medium text-[#A3A3AC] backdrop-blur-sm">
                    {item.tag[locale]}
                  </span>
                  <span className="rounded-sm border border-[#C81E28]/60 bg-[#9E131B]/95 px-3 py-1 text-xs font-semibold tracking-wide text-[#EAE6E1] shadow-md">
                    {item.priceBadge[locale]}
                  </span>
                </div>

                {/* Zoom Action */}
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  aria-label={`${t.zoom}: ${item.title[locale]}`}
                  className="absolute bottom-4 right-4 z-10 flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-sm border border-[#2A2A33] bg-[#050506]/85 px-3.5 py-2 text-xs font-medium text-[#EAE6E1] backdrop-blur-sm transition-colors hover:border-[#C81E28] hover:bg-[#9E131B]"
                >
                  <Expand className="h-3.5 w-3.5" />
                  <span>{t.zoom}</span>
                </button>
              </div>

              {/* Editorial Card Copy */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs font-medium tracking-wider text-[#C81E28]">
                    {item.subtitle[locale]}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#EAE6E1]">
                    {item.title[locale]}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A3A3AC]">
                    {item.description[locale]}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#1D1D24] pt-4 text-sm text-[#EAE6E1]/90">
                    {item.details[locale].map((detail) => (
                      <li key={detail} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C81E28]" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-[#1D1D24] pt-5">
                  <span className="font-display text-xl italic text-[#EAE6E1]">
                    {item.priceBadge[locale]}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectPiece(item)}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-sm border border-[#C81E28]/60 bg-[#9E131B]/15 px-5 py-2 text-sm font-medium text-[#EAE6E1] transition-all hover:bg-[#9E131B]"
                  >
                    <span>{t.wantSketch}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title[locale]}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050506]/92 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="iron-frame relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-sm bg-[#0D0D10]"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close modal"
              className="absolute right-3 top-3 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm border border-[#2A2A33] bg-[#050506]/90 text-[#EAE6E1] transition-colors hover:border-[#C81E28] hover:bg-[#9E131B]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="bg-[#050506] md:col-span-7">
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.title[locale]}
                  className="max-h-[75vh] w-full object-contain"
                />
              </div>

              <div className="flex flex-col justify-between p-6 md:col-span-5 md:p-8">
                <div>
                  <span className="inline-block rounded-sm border border-[#C81E28]/50 bg-[#9E131B]/20 px-3 py-1 text-xs font-semibold text-[#EAE6E1]">
                    {lightboxItem.priceBadge[locale]}
                  </span>
                  <h3 className="mt-4 font-display text-3xl font-semibold text-[#EAE6E1]">
                    {lightboxItem.title[locale]}
                  </h3>
                  <p className="mt-2 text-xs tracking-wider text-[#C81E28]">
                    {lightboxItem.subtitle[locale]}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#A3A3AC]">
                    {lightboxItem.description[locale]}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-[#24242C] pt-4 text-sm text-[#EAE6E1]">
                    {lightboxItem.details[locale].map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C81E28]" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const selected = lightboxItem;
                    setLightboxItem(null);
                    onSelectPiece(selected);
                  }}
                  className="mt-8 flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#9E131B] px-5 text-sm font-semibold text-[#EAE6E1] transition-colors hover:bg-[#C81E28]"
                >
                  <span>{t.wantSketch}</span>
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
