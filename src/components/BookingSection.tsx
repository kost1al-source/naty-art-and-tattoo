import React, { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Instagram } from 'lucide-react';
import { COPY, IMAGES, INSTAGRAM_HANDLE, INSTAGRAM_URL, Locale } from '../data/content';
import { FiligreeCorner, MoonPhaseMark } from './GothicOrnaments';

export type BookingType = 'model' | 'custom' | 'brows' | 'emblem';

export interface BookingPrefill {
  type: BookingType;
  sketch: string;
  size: string;
  colorNote?: string;
  nonce: number;
}

interface BookingSectionProps {
  locale: Locale;
  prefill: BookingPrefill | null;
}

export const BookingSection: React.FC<BookingSectionProps> = ({ locale, prefill }) => {
  const t = COPY[locale].booking;

  const [requestType, setRequestType] = useState<BookingType>('model');
  const [sketch, setSketch] = useState('');
  const [size, setSize] = useState<string>(t.sizeOptions[2]);
  const [zone, setZone] = useState('');
  const [comment, setComment] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setSize((prev) => {
      if (locale === 'ru') return prev.replace('cm', 'см').replace('1.5', '1,5');
      if (locale === 'cs') return prev.replace('см', 'cm').replace('1.5', '1,5');
      return prev.replace('см', 'cm').replace('1,5', '1.5');
    });
  }, [locale]);

  useEffect(() => {
    if (!prefill) return;
    setRequestType(prefill.type);
    if (prefill.sketch) setSketch(prefill.sketch);
    if (prefill.size) setSize(prefill.size);
    if (prefill.colorNote) setComment(prefill.colorNote);
  }, [prefill]);

  const typeLabelMap: Record<BookingType, string> = {
    model: t.typeModel,
    custom: t.typeCustom,
    brows: t.typeBrows,
    emblem: t.typeEmblem,
  };

  const formattedMessage = [
    `Naty Art & Tattoo — ${typeLabelMap[requestType]}`,
    sketch.trim() ? `• ${t.sketchLabel}: ${sketch.trim()}` : null,
    requestType !== 'brows' && size.trim() ? `• ${t.sizeLabel}: ${size.trim()}` : null,
    zone.trim() ? `• ${t.zoneLabel}: ${zone.trim()}` : null,
    comment.trim() ? `• ${t.commentLabel}: ${comment.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 3500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await copyMessage();
    window.open(INSTAGRAM_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="booking" className="relative overflow-hidden bg-[#0D0D10] py-20 sm:py-28">
      {/* Subtle crimson smoke atmosphere */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-55" aria-hidden="true">
        <img
          src={IMAGES.smokeBg}
          alt=""
          className="h-full w-auto object-contain object-left-bottom mix-blend-screen"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050506] via-[#0D0D10]/65 to-[#0D0D10]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="iron-frame relative overflow-hidden rounded-sm bg-[#050506]/95 p-6 backdrop-blur-sm sm:p-10 lg:p-14">
          <FiligreeCorner position="tl" className="absolute left-3 top-3" />
          <FiligreeCorner position="tr" className="absolute right-3 top-3" />
          <FiligreeCorner position="bl" className="absolute bottom-3 left-3" />
          <FiligreeCorner position="br" className="absolute bottom-3 right-3" />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Intro & Direct Instagram CTA */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-[#C81E28] uppercase">
                  <MoonPhaseMark className="h-3.5 w-auto text-[#EAE6E1]" />
                  <span>{t.eyebrow}</span>
                </div>
                <h2 className="mt-4 font-gothic-sc text-4xl font-semibold text-[#EAE6E1] sm:text-5xl">
                  {t.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#A3A3AC]">
                  {t.subtitle}
                </p>
              </div>

              <div className="mt-8 border-t border-[#24242C] pt-6">
                <p className="text-xs text-[#72727C]">{t.directLinkHint}</p>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex min-h-[44px] items-center gap-2 font-display text-2xl italic text-[#EAE6E1] transition-colors hover:text-[#C81E28]"
                >
                  <Instagram className="h-5 w-5 text-[#C81E28]" />
                  <span>{INSTAGRAM_HANDLE}</span>
                  <ExternalLink className="h-4 w-4 text-[#72727C]" />
                </a>
              </div>
            </div>

            {/* Right Interactive Brief Builder */}
            <form onSubmit={handleSubmit} className="space-y-5 lg:col-span-7">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#A3A3AC] uppercase">
                  {t.typeLabel}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {(['model', 'custom', 'brows', 'emblem'] as const).map((typeKey) => {
                    const active = requestType === typeKey;
                    return (
                      <button
                        key={typeKey}
                        type="button"
                        onClick={() => setRequestType(typeKey)}
                        className={`min-h-[44px] cursor-pointer rounded-sm border px-4 py-2 text-sm font-medium transition-all ${
                          active
                            ? 'border-[#C81E28] bg-[#9E131B] text-[#EAE6E1]'
                            : 'border-[#272730] bg-[#0D0D10] text-[#A3A3AC] hover:border-[#A3A3AC]/40 hover:text-[#EAE6E1]'
                        }`}
                      >
                        {typeLabelMap[typeKey]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {requestType !== 'brows' && (
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#A3A3AC] uppercase">
                    {t.sizeLabel}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {t.sizeOptions.map((opt) => {
                      const active = size === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setSize(opt)}
                          className={`min-h-[38px] cursor-pointer rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors ${
                            active
                              ? 'border-[#C81E28] bg-[#9E131B]/30 text-[#EAE6E1]'
                              : 'border-[#272730] bg-[#0D0D10] text-[#A3A3AC] hover:text-[#EAE6E1]'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-sketch"
                    className="block text-xs font-semibold tracking-wider text-[#A3A3AC] uppercase"
                  >
                    {t.sketchLabel}
                  </label>
                  <input
                    id="booking-sketch"
                    type="text"
                    value={sketch}
                    onChange={(e) => setSketch(e.target.value)}
                    placeholder={t.sketchPlaceholder}
                    className="mt-2 min-h-[46px] w-full rounded-sm border border-[#272730] bg-[#0D0D10] px-3.5 py-2.5 text-sm text-[#EAE6E1] placeholder-[#72727C] focus:border-[#C81E28] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-zone"
                    className="block text-xs font-semibold tracking-wider text-[#A3A3AC] uppercase"
                  >
                    {t.zoneLabel}
                  </label>
                  <input
                    id="booking-zone"
                    type="text"
                    value={zone}
                    onChange={(e) => setZone(e.target.value)}
                    placeholder={t.zonePlaceholder}
                    className="mt-2 min-h-[46px] w-full rounded-sm border border-[#272730] bg-[#0D0D10] px-3.5 py-2.5 text-sm text-[#EAE6E1] placeholder-[#72727C] focus:border-[#C81E28] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-comment"
                  className="block text-xs font-semibold tracking-wider text-[#A3A3AC] uppercase"
                >
                  {t.commentLabel}
                </label>
                <input
                  id="booking-comment"
                  type="text"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder={t.commentPlaceholder}
                  className="mt-2 min-h-[46px] w-full rounded-sm border border-[#272730] bg-[#0D0D10] px-3.5 py-2.5 text-sm text-[#EAE6E1] placeholder-[#72727C] focus:border-[#C81E28] focus:outline-none"
                />
              </div>

              {/* Message Preview */}
              <div className="rounded-sm border border-[#24242C] bg-[#0D0D10] p-4">
                <p className="text-[11px] font-semibold tracking-wider text-[#72727C] uppercase">
                  {t.previewTitle}
                </p>
                <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#EAE6E1]/90">
                  {formattedMessage}
                </pre>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2.5 rounded-sm bg-[#9E131B] px-6 py-3 text-sm font-semibold text-[#EAE6E1] shadow-[0_0_28px_rgba(158,19,27,0.35)] transition-all hover:bg-[#C81E28]"
                >
                  <Instagram className="h-4 w-4" />
                  <span>{t.submitBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={copyMessage}
                  className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-sm border border-[#272730] bg-[#0D0D10] px-5 py-3 text-sm font-medium text-[#EAE6E1] transition-colors hover:border-[#A3A3AC]/50"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-[#C81E28]" />
                  ) : (
                    <Copy className="h-4 w-4 text-[#A3A3AC]" />
                  )}
                  <span>{t.copyBtn}</span>
                </button>
              </div>

              {copied && (
                <p
                  role="status"
                  className="rounded-sm border border-[#C81E28]/50 bg-[#9E131B]/15 px-4 py-2.5 text-sm text-[#EAE6E1]"
                >
                  {t.copiedToast}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
