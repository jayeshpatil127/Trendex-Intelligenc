import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Do you provide live stock market tips or buy/sell recommendations?',
      a: 'No. We are strictly a financial education and mentorship platform. We do not provide buy/sell tips, investment advisory, or portfolio management services. Our goal is to teach you how to analyze charts, understand financial statements, and formulate your own disciplined strategies.',
    },
    {
      q: 'Do I need prior finance background to begin learning?',
      a: 'Not at all. Our courses are structured from the ground up, starting from foundational concepts such as how stock exchanges function, order types, and basic candlestick terminology, progressing systematically into advanced concepts.',
    },
    {
      q: 'Why is there a high-risk warning on Futures & Options (F&O)?',
      a: 'Derivative trading involves leverage, which amplifies both potential profits and potential capital losses. In line with official SEBI research, nearly 90% of individual retail traders in equity derivatives incur net trading losses. We believe in complete transparency and ensure every student understands capital preservation and position sizing before considering derivatives.',
    },
    {
      q: 'What is included in the Free Trading Guide?',
      a: 'The Free Trading Guide is a concise digital starter booklet covering core technical chart patterns, standard support/resistance rules, a pre-trade risk checklist, and key market terminologies. You can request it directly on this website or access the linked Google Form.',
    },
    {
      q: 'How does the Expert Consultation process work?',
      a: 'When you submit the Talk to an Expert form or contact us via WhatsApp, our team will coordinate a dedicated educational session to understand your current market learning stage, answer your queries, and recommend the most suitable study track.',
    },
    {
      q: 'Can I access the course material and consultations online?',
      a: 'Yes, all our educational resources, syllabus guides, and consultation sessions are accessible digitally across India via online meetings and WhatsApp support.',
    },
  ];

  const toggleAccordion = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-20 bg-[#0E1729] relative border-t border-brand-border/60">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-card border border-brand-border text-brand-gold text-xs font-semibold uppercase tracking-wider mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-brand-gold" />
            <span>Common Inquiries</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            Clear answers about our educational programs, risk disclosures, and learning process.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="rounded-xl bg-brand-card/80 border border-brand-border overflow-hidden transition-colors hover:border-brand-gold/40"
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full flex items-center justify-between p-5 text-left text-white font-semibold text-sm sm:text-base transition-colors focus:outline-none"
                >
                  <span className="pr-4">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-brand-gold shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-brand-gold' : 'text-slate-400'
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-brand-border/40 pt-4 animate-in fade-in duration-200">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
