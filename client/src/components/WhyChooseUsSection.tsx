import React from 'react';
import { Layers, FileCheck, Users, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const WhyChooseUsSection: React.FC = () => {
  const features = [
    {
      icon: Layers,
      title: 'Structured Learning',
      description:
        'Modular course curriculum starting from fundamental market architecture to advanced technical price action and derivative mechanics.',
    },
    {
      icon: FileCheck,
      title: 'Educational Resources',
      description:
        'Comprehensive starter handbooks, visual chart pattern guides, risk management checklists, and trade journaling templates.',
    },
    {
      icon: Users,
      title: 'Expert Interaction',
      description:
        'Direct consultation sessions to clarify concepts, answer specific queries, and assess individual discipline bottlenecks.',
    },
    {
      icon: ShieldCheck,
      title: 'Transparent Communication',
      description:
        'Zero false promises, zero get-rich-quick schemes. We present market realities, SEBI risk data, and mathematical probability frameworks honestly.',
    },
  ];

  return (
    <section id="why-us" className="py-24 bg-[#0B1220] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-card border border-brand-border text-brand-gold text-xs font-semibold uppercase tracking-wider mb-3">
            <span>Our Foundation</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Why Learn With Us
          </h2>
          <p className="mt-4 text-base text-slate-300">
            Built on transparency, analytical rigor, and risk-first discipline.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="p-7 rounded-2xl bg-gradient-to-b from-[#14233D] to-[#0E1A2E] border border-brand-border hover:border-brand-gold/60 transition-all duration-300 hover:-translate-y-1 shadow-lg group"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-gold/10 border border-brand-gold/30 flex items-center justify-center text-brand-gold mb-5 group-hover:scale-105 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-brand-gold transition-colors">
                  {feat.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Educational Commitment Box */}
        <div className="mt-12 p-6 rounded-2xl bg-[#14233D]/60 border border-brand-border/60 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <h4 className="text-base font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span>Committed to Ethical Financial Education</span>
            </h4>
            <p className="text-xs sm:text-sm text-slate-400">
              We never solicit trading capital or provide advisory tips. Our sole focus is elevating your market competence.
            </p>
          </div>
          <a
            href="#talk-expert-card"
            className="px-5 py-2.5 rounded-xl bg-brand-gold hover:bg-brand-goldLight text-slate-950 font-bold text-xs shrink-0 transition-colors"
          >
            Connect With Educator
          </a>
        </div>

      </div>
    </section>
  );
};
