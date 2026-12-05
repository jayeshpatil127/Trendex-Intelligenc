import React from 'react';
import { Layers, FileCheck, Users, ShieldCheck } from 'lucide-react';

export const WhyChooseUsSection: React.FC = () => {
  const features = [
    {
      icon: Layers,
      title: 'Structured Learning',
      description:
        'Topics progress logically from market basics to technical structure and risk management.',
    },
    {
      icon: FileCheck,
      title: 'Educational Resources',
      description:
        'Concise starter guides, pre-trade risk checklists, and practical reference material.',
    },
    {
      icon: Users,
      title: 'Expert Interaction',
      description:
        'Direct conversations with educators to clarify concepts and organize your study plan.',
    },
    {
      icon: ShieldCheck,
      title: 'Transparent Communication',
      description:
        'Clear explanations of market risk and probabilities without exaggerated return claims.',
    },
  ];

  return (
    <section id="why-us" className="py-20 bg-[#0B1220] border-t border-[#1A2B48]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold mb-2">
            Why Choose Us
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Built on Clarity and Transparency
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300">
            Designed for learners who value discipline, honest guidance, and solid fundamentals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#111E36] border border-[#1E3252] hover:border-brand-gold/40 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-brand-gold/10 border border-brand-gold/25 flex items-center justify-center text-brand-gold mb-5">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white mb-2">
                  {feat.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
