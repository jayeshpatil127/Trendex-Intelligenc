import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Do you provide stock tips or buy/sell recommendations?',
      a: 'No. We are strictly a market education platform. We do not issue trading calls, stock tips, or portfolio management services. Our focus is teaching you how to analyze markets and manage risk independently.',
    },
    {
      q: 'Do I need a finance background to get started?',
      a: 'No prior finance degree is required. Our guides and sessions start from foundational concepts—such as market structure, order types, and basic valuation—before moving into advanced topics.',
    },
    {
      q: 'Why does Futures & Options carry a high-risk warning?',
      a: 'Derivatives use leverage, which magnifies both gains and losses. As highlighted by SEBI studies, the majority of individual F&O traders incur net losses. We emphasize position sizing and capital protection before studying derivatives.',
    },
    {
      q: 'What is included in the Free Trading Guide?',
      a: 'It is a concise starter handbook covering core price-action concepts, common chart structures, a pre-entry risk checklist, and essential market terminology. You can request it via the modal or open the Google Form.',
    },
    {
      q: 'How does the Expert Consultation work?',
      a: 'Once you submit the Talk to an Expert form or message us on WhatsApp, an educator contacts you to understand your goals, answer questions, and point you to the right study track.',
    },
  ];

  const toggleAccordion = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-20 bg-[#050507] border-t border-[#1A1A22]">
      <div className="site-container">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold mb-2">
              FAQ
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Common Questions
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300">
              Straightforward answers on how our educational programs work.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={idx}
                  className="rounded-xl bg-[#0D0D11] border border-[#22222B] overflow-hidden transition-colors hover:border-brand-gold/40"
                >
                  <button
                    onClick={() => toggleAccordion(idx)}
                    className="w-full flex items-center justify-between p-5 text-left text-white font-semibold text-sm sm:text-base focus:outline-none"
                  >
                    <span className="pr-4">{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-brand-gold shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : 'text-slate-400'
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-[#22222B] pt-4">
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
