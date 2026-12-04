import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { COPY, Locale } from '../data/content';

interface ProcessFaqSectionProps {
  locale: Locale;
}

export const ProcessFaqSection: React.FC<ProcessFaqSectionProps> = ({ locale }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const t = COPY[locale].process;

  return (
    <section id="process" className="relative bg-[#050506] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Process Sequence */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#C81E28] uppercase">
            {t.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-[#EAE6E1] sm:text-5xl">
            {t.title}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.steps.map((step) => (
            <div
              key={step.num}
              className="iron-frame flex flex-col justify-between rounded-sm bg-[#0D0D10] p-6"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#24242C] pb-4">
                  <span className="font-display text-3xl italic text-[#C81E28]">
                    {step.num}
                  </span>
                  <span className="h-1.5 w-1.5 rotate-45 bg-[#A3A3AC]/50" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold text-[#EAE6E1]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A3A3AC]">{step.text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div className="mt-20 grid grid-cols-1 gap-10 border-t border-[#24242C] pt-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="font-display text-3xl font-semibold text-[#EAE6E1] sm:text-4xl">
              {t.faqTitle}
            </h3>
          </div>

          <div className="divide-y divide-[#24242C] border-y border-[#24242C] lg:col-span-8">
            {t.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-4 py-5 text-left text-base font-medium text-[#EAE6E1] transition-colors hover:text-[#C81E28] sm:text-lg"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#C81E28] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-6 pr-8 text-sm leading-relaxed text-[#A3A3AC] sm:text-base">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
