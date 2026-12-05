import React, { useEffect, useState } from 'react';
import { Instagram, Menu, X } from 'lucide-react';
import { COPY, INSTAGRAM_URL, Locale } from '../data/content';
import { MoonPhaseMark } from './GothicOrnaments';

interface HeaderProps {
  locale: Locale;
  setLocale: (loc: Locale) => void;
  onNavigate: (id: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ locale, setLocale, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = COPY[locale].nav;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'artist', label: t.artist },
    { id: 'finished-gallery', label: t.gallery },
    { id: 'brows', label: t.brows },
    { id: 'portfolio', label: t.works },
    { id: 'pricing', label: t.pricing },
  ];

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#272730] bg-[#050506]/92 backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-[#050506]/95 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Brand with Gothic Blackletter */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('top');
          }}
          className="group flex items-center gap-3 text-[#EAE6E1] focus-visible:outline-none"
        >
          <MoonPhaseMark className="h-4 w-auto text-[#A3A3AC] transition-colors group-hover:text-[#EAE6E1]" />
          <span className="font-blackletter text-2xl tracking-wide sm:text-[1.7rem]">
            Naty Art <span className="text-[#C81E28]">&amp;</span> Tattoo
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 xl:flex">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleLinkClick(link.id)}
              className="cursor-pointer py-2 text-sm font-medium tracking-wide text-[#A3A3AC] transition-colors hover:text-[#EAE6E1]"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 xl:flex">
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center rounded-sm border border-[#272730] bg-[#0D0D10] p-0.5"
          >
            {(['ru', 'cs', 'en'] as Locale[]).map((loc) => (
              <button
                key={loc}
                type="button"
                onClick={() => setLocale(loc)}
                className={`min-h-[34px] min-w-[36px] cursor-pointer px-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  locale === loc
                    ? 'bg-[#9E131B] text-[#EAE6E1]'
                    : 'text-[#A3A3AC] hover:text-[#EAE6E1]'
                }`}
              >
                {loc}
              </button>
            ))}
          </div>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram @naty_art_and_tattoo"
            className="flex h-11 w-11 items-center justify-center rounded-sm border border-[#272730] bg-[#0D0D10] text-[#A3A3AC] transition-colors hover:border-[#9E131B] hover:text-[#EAE6E1]"
          >
            <Instagram className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => handleLinkClick('booking')}
            className="min-h-[44px] cursor-pointer rounded-sm border border-[#C81E28]/60 bg-[#9E131B] px-5 text-sm font-medium tracking-wide text-[#EAE6E1] transition-all hover:bg-[#C81E28]"
          >
            {t.book}
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm border border-[#272730] bg-[#0D0D10] text-[#EAE6E1] xl:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-b border-[#272730] bg-[#050506]/98 px-5 pb-6 pt-3 backdrop-blur-lg xl:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className="min-h-[44px] cursor-pointer border-b border-[#18181F] text-left text-base font-medium text-[#EAE6E1] transition-colors hover:text-[#C81E28]"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="mt-5 flex items-center justify-between gap-3">
            <div className="flex items-center rounded-sm border border-[#272730] bg-[#0D0D10] p-0.5">
              {(['ru', 'cs', 'en'] as Locale[]).map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => setLocale(loc)}
                  className={`min-h-[38px] min-w-[42px] cursor-pointer px-2.5 text-xs font-semibold uppercase ${
                    locale === loc
                      ? 'bg-[#9E131B] text-[#EAE6E1]'
                      : 'text-[#A3A3AC]'
                  }`}
                >
                  {loc}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => handleLinkClick('booking')}
              className="min-h-[44px] flex-1 cursor-pointer rounded-sm bg-[#9E131B] px-5 text-sm font-medium text-[#EAE6E1] hover:bg-[#C81E28]"
            >
              {t.book}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
