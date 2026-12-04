import React from 'react';
import { Instagram } from 'lucide-react';
import { COPY, INSTAGRAM_HANDLE, INSTAGRAM_URL, Locale } from '../data/content';
import { MoonPhaseMark } from './GothicOrnaments';

interface FooterProps {
  locale: Locale;
}

export const Footer: React.FC<FooterProps> = ({ locale }) => {
  const t = COPY[locale].footer;

  return (
    <footer className="border-t border-[#24242C] bg-[#050506] py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 text-center sm:flex-row sm:px-8 sm:text-left">
        <div className="flex flex-col items-center gap-2 sm:items-start">
          <div className="flex items-center gap-3">
            <MoonPhaseMark className="h-3.5 w-auto text-[#A3A3AC]" />
            <span className="font-display text-2xl font-semibold text-[#EAE6E1]">
              Naty Art <span className="text-[#C81E28]">&amp;</span> Tattoo
            </span>
          </div>
          <p className="text-xs tracking-wider text-[#72727C]">
            {t.city} · {t.rights}
          </p>
        </div>

        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#272730] bg-[#0D0D10] px-5 py-2 text-sm text-[#EAE6E1] transition-colors hover:border-[#C81E28]"
        >
          <Instagram className="h-4 w-4 text-[#C81E28]" />
          <span>{INSTAGRAM_HANDLE}</span>
        </a>
      </div>
    </footer>
  );
};
