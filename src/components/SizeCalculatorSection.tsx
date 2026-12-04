import React, { useState } from 'react';
import { ArrowRight, Eye, Ruler } from 'lucide-react';
import { COPY, Locale, SIZE_TIERS } from '../data/content';
import { ButterflyScalePreview, FiligreeCorner, MoonPhaseMark } from './GothicOrnaments';

type CalculatorMode = 'chart' | 'dragon' | 'custom';

interface SizeCalculatorSectionProps {
  locale: Locale;
  onBookSize: (payload: {
    type: 'model' | 'custom' | 'emblem';
    sketch: string;
    size: string;
    colorNote?: string;
  }) => void;
}

export const SizeCalculatorSection: React.FC<SizeCalculatorSectionProps> = ({
  locale,
  onBookSize,
}) => {
  const [mode, setMode] = useState<CalculatorMode>('chart');
  const [selectedTierId, setSelectedTierId] = useState<string>('s4');
  const [dragonColorId, setDragonColorId] = useState<string>('crimson');
  const [showPoster, setShowPoster] = useState(false);

  const t = COPY[locale].calculator;
  const activeTier = SIZE_TIERS.find((tier) => tier.id === selectedTierId) ?? SIZE_TIERS[2];
  const activeDragonColor =
    t.dragonColors.find((c) => c.id === dragonColorId) ?? t.dragonColors[0];

  const displayedPrice =
    mode === 'dragon'
      ? t.dragonPrice
      : mode === 'custom'
        ? t.customPrice
        : activeTier.priceText[locale];

  const displayedNote =
    mode === 'dragon'
      ? t.dragonNote
      : mode === 'custom'
        ? t.customNote
        : activeTier.note[locale];

  const handleCarryToBooking = () => {
    if (mode === 'dragon') {
      onBookSize({
        type: 'model',
        sketch:
          locale === 'ru'
            ? `Мини-тату «Дракончик» (1 200 Kč)`
            : locale === 'cs'
              ? `Mini-tetování „Dráček“ (1 200 Kč)`
              : `Color Mini-Dragon (1,200 Kč)`,
        size: locale === 'ru' ? '4 см' : '4 cm',
        colorNote: activeDragonColor.label,
      });
      return;
    }

    if (mode === 'custom') {
      onBookSize({
        type: 'emblem',
        sketch:
          locale === 'ru'
            ? 'Эмблема клуба / Индивидуальный проект (договорная)'
            : locale === 'cs'
              ? 'Klubový erb / Větší návrh (dohodou)'
              : 'Club crest / Larger custom piece (by quote)',
        size: locale === 'ru' ? '7+ см' : '7+ cm',
      });
      return;
    }

    onBookSize({
      type: 'custom',
      sketch: `${t.modeChart} — ${activeTier.priceText[locale]}`,
      size: activeTier.label[locale],
    });
  };

  return (
    <section id="pricing" className="relative overflow-hidden bg-[#050506] py-20 sm:py-28">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[560px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full crimson-aura blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#C81E28] uppercase">
            {t.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-[#EAE6E1] sm:text-5xl">
            {t.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A3A3AC]">{t.subtitle}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Interactive Controls */}
          <div className="iron-frame flex flex-col justify-between rounded-sm bg-[#0D0D10] p-6 sm:p-8 lg:col-span-7">
            <div>
              {/* Mode Tabs */}
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#A3A3AC] uppercase">
                  {t.modeLabel}
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {(
                    [
                      { key: 'chart', label: t.modeChart },
                      { key: 'dragon', label: t.modeDragon },
                      { key: 'custom', label: t.modeCustom },
                    ] as const
                  ).map((item) => {
                    const active = mode === item.key;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => {
                          setMode(item.key);
                          if (item.key === 'custom') setSelectedTierId('scustom');
                        }}
                        className={`min-h-[48px] cursor-pointer rounded-sm border px-3.5 py-2.5 text-left text-xs font-medium leading-snug transition-all sm:text-sm ${
                          active
                            ? 'border-[#C81E28] bg-[#9E131B]/25 text-[#EAE6E1]'
                            : 'border-[#272730] bg-[#15151A] text-[#A3A3AC] hover:border-[#A3A3AC]/40 hover:text-[#EAE6E1]'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Conditional Sub-controls: Size Ladder OR Dragon Hue Selector */}
              {mode === 'dragon' ? (
                <div className="mt-8">
                  <p className="text-xs font-semibold tracking-wider text-[#A3A3AC] uppercase">
                    {t.dragonColorLabel}
                  </p>
                  <div className="mt-3 grid grid-cols-3 gap-2.5">
                    {t.dragonColors.map((color) => {
                      const active = dragonColorId === color.id;
                      return (
                        <button
                          key={color.id}
                          type="button"
                          onClick={() => setDragonColorId(color.id)}
                          className={`flex min-h-[52px] cursor-pointer items-center gap-2.5 rounded-sm border px-3.5 py-2 text-sm font-medium transition-all ${
                            active
                              ? 'border-[#C81E28] bg-[#1D1D24] text-[#EAE6E1]'
                              : 'border-[#272730] bg-[#15151A] text-[#A3A3AC] hover:text-[#EAE6E1]'
                          }`}
                        >
                          <span
                            className="h-3.5 w-3.5 shrink-0 rounded-full border border-white/25"
                            style={{ backgroundColor: color.hex }}
                          />
                          <span>{color.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="mt-8">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold tracking-wider text-[#A3A3AC] uppercase">
                      {t.sizeLabel}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#A3A3AC]">
                      <Ruler className="h-3.5 w-3.5 text-[#C81E28]" />
                      {activeTier.label[locale]}
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {SIZE_TIERS.map((tier) => {
                      const selected = tier.id === activeTier.id;
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => {
                            setSelectedTierId(tier.id);
                            if (tier.id === 'scustom') setMode('custom');
                            else if (mode === 'custom') setMode('chart');
                          }}
                          className={`flex min-h-[64px] cursor-pointer flex-col items-start justify-center rounded-sm border px-3.5 py-2 transition-all ${
                            selected
                              ? 'border-[#C81E28] bg-[#9E131B] text-[#EAE6E1] shadow-[0_0_24px_rgba(158,19,27,0.35)]'
                              : 'border-[#272730] bg-[#15151A] text-[#A3A3AC] hover:border-[#A3A3AC]/40 hover:text-[#EAE6E1]'
                          }`}
                        >
                          <div className="flex w-full items-center justify-between gap-2">
                            <span className="font-display text-xl font-semibold leading-none">
                              {tier.label[locale]}
                            </span>
                            {tier.isExactAnchor && (
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  selected ? 'bg-[#EAE6E1]' : 'bg-[#C81E28]'
                                }`}
                                title={t.anchorBadge}
                              />
                            )}
                          </div>
                          <span
                            className={`mt-1.5 text-xs ${
                              selected ? 'text-[#EAE6E1]/95' : 'text-[#8E8E98]'
                            }`}
                          >
                            {tier.priceText[locale]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Result Summary Bar */}
            <div className="mt-8 border-t border-[#24242C] pt-6">
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-medium tracking-wider text-[#A3A3AC] uppercase">
                    {t.resultLabel}
                  </p>
                  <p className="mt-1 font-display text-4xl font-semibold text-[#EAE6E1] sm:text-5xl">
                    {displayedPrice}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCarryToBooking}
                  className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#9E131B] px-6 py-3 text-sm font-semibold text-[#EAE6E1] transition-colors hover:bg-[#C81E28]"
                >
                  <span>{t.ctaSize}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#A3A3AC]">{displayedNote}</p>
            </div>
          </div>

          {/* Right Live Proportion Visualizer / Original Poster Toggle */}
          <div className="iron-frame relative flex flex-col justify-between overflow-hidden rounded-sm bg-[#0D0D10] p-6 sm:p-8 lg:col-span-5">
            <FiligreeCorner position="tl" className="absolute left-2 top-2" />
            <FiligreeCorner position="br" className="absolute bottom-2 right-2" />

            <div className="relative z-10 flex items-center justify-between gap-2">
              <MoonPhaseMark className="h-3.5 w-auto text-[#A3A3AC]" />
              <button
                type="button"
                onClick={() => setShowPoster((prev) => !prev)}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-sm border border-[#272730] bg-[#15151A] px-3 py-1.5 text-xs font-medium text-[#EAE6E1] transition-colors hover:border-[#C81E28]"
              >
                <Eye className="h-3.5 w-3.5 text-[#C81E28]" />
                <span>{showPoster ? t.posterToggleHide : t.posterToggleShow}</span>
              </button>
            </div>

            {showPoster ? (
              <div className="mt-5 flex flex-1 items-center justify-center overflow-hidden rounded-sm bg-[#050506]">
                <img
                  src={`${import.meta.env.BASE_URL}images/size-guide.jpg`}
                  alt="Оригинальная таблица размеров татуировок Naty Art & Tattoo"
                  className="max-h-[420px] w-full object-contain"
                />
              </div>
            ) : (
              <div className="relative my-6 flex flex-1 flex-col items-center justify-center rounded-sm border border-[#1E1E26] bg-[#050506] px-4 py-10">
                <div
                  className="pointer-events-none absolute inset-y-4 left-5 flex flex-col justify-between border-l border-[#272730] pl-2 text-[10px] text-[#72727C]"
                  aria-hidden="true"
                >
                  <span>6 cm</span>
                  <span>4 cm</span>
                  <span>1.5 cm</span>
                </div>

                {/* Stylized forearm contour */}
                <div className="relative flex h-64 w-36 items-center justify-center rounded-[56px_56px_42px_42px] border border-[#2A2A33]/70 bg-gradient-to-b from-[#171413] via-[#121010] to-[#0A0909] shadow-inner">
                  <ButterflyScalePreview
                    scale={mode === 'dragon' ? 0.72 : activeTier.scaleFactor}
                    accentHex={mode === 'dragon' ? activeDragonColor.hex : undefined}
                  />
                </div>

                <div className="mt-6 flex items-center gap-3 text-xs tracking-widest text-[#A3A3AC] uppercase">
                  <span>
                    {mode === 'dragon' ? activeDragonColor.label : activeTier.label[locale]}
                  </span>
                  <span className="text-[#C81E28]">•</span>
                  <span className="text-[#EAE6E1]">{displayedPrice}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
