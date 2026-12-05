import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  FinishedWorkItem,
  Locale,
  PortfolioCategory,
  PortfolioItem,
} from './data/content';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { FinishedTattoosSection } from './components/FinishedTattoosSection';
import { BrowsSection } from './components/BrowsSection';
import { PortfolioSection } from './components/PortfolioSection';
import { SizeCalculatorSection } from './components/SizeCalculatorSection';
import { ProcessFaqSection } from './components/ProcessFaqSection';
import { BookingPrefill, BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [locale, setLocale] = useState<Locale>('ru');
  const [prefill, setPrefill] = useState<BookingPrefill | null>(null);
  const [portfolioFilter, setPortfolioFilter] = useState<{
    category: PortfolioCategory;
    nonce: number;
  } | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.hero-artwork', {
        y: 30,
        opacity: 0,
        duration: 1.0,
        delay: 0.2,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    });

    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToId = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -64 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectPiece = (item: PortfolioItem) => {
    const type = item.category === 'emblems' ? 'emblem' : 'model';

    setPrefill({
      type,
      sketch: `${item.title[locale]} (${item.priceBadge[locale]})`,
      size: item.defaultSize[locale],
      nonce: Date.now(),
    });
    scrollToId('booking');
  };

  const handleSelectFinishedStyle = (work: FinishedWorkItem) => {
    setPrefill({
      type: 'custom',
      sketch: `${work.title[locale]} (${work.styleTag[locale]})`,
      size: locale === 'ru' ? '5 см' : '5 cm',
      nonce: Date.now(),
    });
    scrollToId('booking');
  };

  const handleBookBrows = () => {
    setPrefill({
      type: 'brows',
      sketch:
        locale === 'ru'
          ? 'Перманентный макияж бровей (пудровое напыление)'
          : locale === 'cs'
            ? 'Permanentní make-up obočí (pudrové stínování)'
            : 'Permanent Eyebrow Makeup (powder shading)',
      size: '',
      nonce: Date.now(),
    });
    scrollToId('booking');
  };

  const handleBookSize = (payload: {
    type: 'model' | 'custom' | 'emblem';
    sketch: string;
    size: string;
    colorNote?: string;
  }) => {
    setPrefill({
      ...payload,
      nonce: Date.now(),
    });
    scrollToId('booking');
  };

  const handleSelectFeatured = (category: string) => {
    const validCategory: PortfolioCategory =
      category === 'mini' || category === 'surreal' ? category : 'all';
    setPortfolioFilter({ category: validCategory, nonce: Date.now() });
    scrollToId('portfolio');
  };

  return (
    <div className="min-h-screen bg-[#050506] text-[#EAE6E1]">
      <Header locale={locale} setLocale={setLocale} onNavigate={scrollToId} />
      <main>
        <HeroSection
          locale={locale}
          onNavigate={scrollToId}
          onSelectFeatured={handleSelectFeatured}
        />
        <AboutSection locale={locale} />
        <FinishedTattoosSection
          locale={locale}
          onSelectStyle={handleSelectFinishedStyle}
        />
        <BrowsSection locale={locale} onBookBrows={handleBookBrows} />
        <PortfolioSection
          locale={locale}
          externalFilter={portfolioFilter}
          onSelectPiece={handleSelectPiece}
        />
        <SizeCalculatorSection locale={locale} onBookSize={handleBookSize} />
        <ProcessFaqSection locale={locale} />
        <BookingSection locale={locale} prefill={prefill} />
      </main>
      <Footer locale={locale} />
    </div>
  );
}

export default App;
